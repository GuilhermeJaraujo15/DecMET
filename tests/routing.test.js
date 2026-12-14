import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import express from "express";
import { loadModule, root } from "./helpers/modules.js";
import { withServer } from "./helpers/server.js";

async function fixture() {
  let sql = 0, providers = 0;
  const { default: app } = await loadModule("api/index.js", { mocks: {
    "backend/src/db.js": {
      getDatabaseConnection: async () => ({ execute: async () => { sql++; return [[{ id: 1, icao: "SBGR", name: "Guarulhos" }]]; }, release() {} }),
      getPublicDatabaseError: () => ({ status: 503, error: "SERVICE_UNAVAILABLE", message: "Serviço temporariamente indisponível." }),
      logDatabaseError() {}
    },
    "backend/src/services/redemet.service.js": {
      RedemetApiError: class extends Error {},
      getLatestRedemetMetarByIcao: async () => { providers++; return { icao: "SBGR", rawMetar: "SBGR TEST" }; }
    },
    "backend/src/services/aviationWeather.service.js": {
      AviationWeatherError: class extends Error {},
      getLatestMetarByIcao: async () => { providers++; return { icao: "KJFK", rawMetar: "KJFK TEST" }; }
    }
  } });
  return { app, stats: () => ({ sql, providers }) };
}

function noStore(res) {
  for (const header of ["cache-control", "cdn-cache-control", "vercel-cdn-cache-control"]) assert.equal(res.headers.get(header), "no-store");
}

test("health, invalid namespaces, validation and CORS errors stay cheap and no-store over HTTP", async () => {
  const f = await fixture();
  await withServer(f.app, async base => {
    const health = await fetch(`${base}/api/health`);
    assert.equal(health.status, 200); assert.deepEqual(await health.json(), { status: "ok" }); assert.equal(health.headers.get("vercel-cdn-cache-control"), "public, s-maxage=15, must-revalidate");
    for (const route of ["/api/foo", "/api/random", "/api/.env", "/api/wp-admin", "/css/global.css"]) {
      const res = await fetch(`${base}${route}`); assert.equal(res.status, 404); noStore(res);
      assert.equal((await res.json()).error, "NOT_FOUND");
    }
    for (const query of ["q=SB&q=GR", "q[x]=SBGR", "q=", "q=SBGR&provider=NOAA", "q=SBGR&search=KJFK", `q=${"A".repeat(101)}`]) {
      const res = await fetch(`${base}/api/aeroportos/search?${query}`);
      assert.equal(res.status, 400); noStore(res);
    }
    const invalidIcao = await fetch(`${base}/api/metar/1234`);
    assert.equal(invalidIcao.status, 400); noStore(invalidIcao);
    for (const route of ["/api/health?x=1", "/api/metar/SBGR?provider=NOAA", "/api/metar/SBGR?icao=SBGR", "/api/aeroportos/1?q=SBGR"]) {
      const res = await fetch(`${base}${route}`); assert.equal(res.status, 400); noStore(res);
    }
    const denied = await fetch(`${base}/api/metar/SBGR`, { headers: { Origin: "https://invalid.example" } });
    assert.equal(denied.status, 403); noStore(denied);
    assert.equal((await denied.json()).error, "CORS_ORIGIN_DENIED");
    const malformed = await fetch(`${base}/api/health`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{" });
    assert.equal(malformed.status, 400); noStore(malformed);
    const options = await fetch(`${base}/api/metar/SBGR`, { method: "OPTIONS", headers: { Origin: base, "Access-Control-Request-Method": "GET" } });
    assert.equal(options.status, 204); noStore(options);
    assert.equal(options.headers.get("access-control-allow-origin"), base);
    assert.deepEqual(f.stats(), { sql: 0, providers: 0 });
  });
});

test("real Express responses preserve CORS Vary, ETag, HEAD semantics and cache TTLs", async () => {
  const f = await fixture();
  await withServer(f.app, async base => {
    for (const [route, ttl] of [
      ["/api/aeroportos?q=SBGR", 300], ["/api/aeroportos/search?q=SBGR", 300],
      ["/api/aeroportos/sugestoes?q=SB", 300], ["/api/aeroportos/icao/sbgr", 3600], ["/api/aeroportos/1", 3600],
      ["/api/metar/SBGR", 180]
    ]) {
      const res = await fetch(`${base}${route}`, { headers: { Origin: base } });
      assert.equal(res.status, 200); assert.equal((await res.json()).success, true);
      // Relógio real: 1 ms entre gravar e responder já arredonda o SWR do METAR de 120 para 119.
      const revalidation = route.startsWith("/api/metar/") ? "stale-while-revalidate=(?:119|120)" : "must-revalidate";
      assert.match(res.headers.get("vercel-cdn-cache-control"), new RegExp(`^public, s-maxage=${ttl}, ${revalidation}$`));
      assert.equal(res.headers.get("cache-control"), "public, max-age=0, must-revalidate");
      assert.match(res.headers.get("vary"), /Origin/);
      assert.equal(res.headers.get("access-control-allow-origin"), base);
      assert.ok(res.headers.get("etag")); assert.equal(res.headers.get("set-cookie"), null);
    }
    const head = await fetch(`${base}/api/aeroportos/1`, { method: "HEAD" });
    assert.equal(head.status, 200); assert.equal(await head.text(), "");
    assert.equal(head.headers.get("vercel-cdn-cache-control"), "public, s-maxage=3600, must-revalidate");
    const metarHead = await fetch(`${base}/api/metar/KJFK`, { method: "HEAD" });
    assert.equal(metarHead.status, 200); assert.equal(await metarHead.text(), "");
    assert.deepEqual(f.stats(), { sql: 6, providers: 2 }); // HEAD still uses GET handlers on misses.
  });
});

test("Vercel config sends only API paths to the Function and has no METAR self-redirect", async () => {
  const config = JSON.parse(await fs.readFile(path.join(root, "vercel.json"), "utf8"));
  assert.equal(config.outputDirectory, "public");
  assert.equal(config.functions["api/index.js"].maxDuration, 15);
  const apiRewrites = config.rewrites.filter(rule => rule.destination === "/api/index.js");
  assert.equal(apiRewrites.length, 2); // health + METAR; aeródromos são estáticos (/data/airports.json)
  // Caminhos inexistentes caem num 404.html autossuficiente (1 requisição), nunca na home.
  assert.deepEqual(config.rewrites.at(-1), { source: "/((?!api/).*)", destination: "/404.html" });
  const notFoundPage = await fs.readFile(path.join(root, "public/404.html"), "utf8");
  assert.doesNotMatch(notFoundPage, /<link[^>]+stylesheet|<script[^>]+src=/);
  assert.ok(config.rewrites.every(rule => !rule.source.includes(":")), "No named captures injected as query strings");
  const matches = pathname => apiRewrites.some(rule => {
    const pattern = rule.source.replace(/:\w+\(([^)]+)\)/g, "($1)");
    return new RegExp("^" + pattern + "$").test(pathname);
  });
  for (const p of ["/api/health", "/api/metar/SBGR", "/api/metar/scel"]) assert.ok(matches(p), p);
  for (const p of ["/api/health/", "/api/metar/SBGR/"]) assert.ok(matches(p), p);
  for (const p of ["/api/wp-admin", "/api/login", "/api/random", "/api/.env", "/api/aeroportos/login", "/api/metar/SBGR/x", "/api/metar/1234", "/", "/metar.html",
    "/api/aeroportos", "/api/aeroportos/search", "/api/aeroportos/sugestoes", "/api/aeroportos/icao/SBGR", "/api/aeroportos/123"]) assert.ok(!matches(p), p);
  assert.ok(!config.redirects.some(rule => rule.source.includes("estacao")), "Legacy Render station URLs must not redirect into full pages");
  const robots = await fs.readFile(path.join(root, "public/robots.txt"), "utf8");
  assert.ok(robots.includes("Disallow: /*/estacao/")); assert.ok(robots.includes("Disallow: /api/"));
  assert.ok(config.redirects.every(rule => rule.source !== rule.destination && !rule.destination.startsWith("/api/")));
  assert.ok(!config.redirects.some(rule => rule.source === "/metar.html"));
  assert.equal(config.redirects.find(rule => rule.source === "/pages/apiMet.html").destination, "/metar.html");
  const entry = await fs.readFile(path.join(root, "api/index.js"), "utf8");
  assert.doesNotMatch(entry, /server\.js|local-static|express\.static/);
});

test("Vercel config sends baseline security headers on every response", async () => {
  const config = JSON.parse(await fs.readFile(path.join(root, "vercel.json"), "utf8"));
  const global = config.headers.find(rule => rule.source === "/(.*)" && !rule.has);
  assert.ok(global, "Global header rule without host condition");
  const headers = Object.fromEntries(global.headers.map(h => [h.key.toLowerCase(), h.value]));
  assert.match(headers["strict-transport-security"], /max-age=\d{8,}/);
  assert.equal(headers["x-content-type-options"], "nosniff");
  assert.equal(headers["x-frame-options"], "DENY");
  assert.match(headers["content-security-policy"], /frame-ancestors 'none'/);
  // Somente diretivas que não restringem scripts: gtag e scripts inline continuam funcionando.
  assert.doesNotMatch(headers["content-security-policy"], /script-src|default-src|connect-src/);
  // A cópia do METAR usa a Clipboard API: ela não pode ser bloqueada.
  assert.doesNotMatch(headers["permissions-policy"], /clipboard/);
});

test("local static routes serve METAR with query intact and legacy URL redirects once", async () => {
  const { registerLocalStaticFrontend } = await loadModule("backend/src/local-static.js");
  const app = registerLocalStaticFrontend(express(), path.join(root, "public"));
  await withServer(app, async base => {
    for (const route of ["/", "/metar.html", "/metar.html?icao=SBGR", "/airports.html", "/css/global.css", "/js/aerodromo.js", "/assets/icons/DecMET.svg", "/robots.txt", "/sitemap.xml"]) {
      const res = await fetch(`${base}${route}`, { redirect: "manual" });
      assert.equal(res.status, 200, route); assert.equal(res.headers.get("location"), null);
      await res.arrayBuffer();
    }
    const legacy = await fetch(`${base}/pages/apiMet.html`, { redirect: "manual" });
    assert.equal(legacy.status, 301); assert.equal(legacy.headers.get("location"), "/metar.html");
    const destination = await fetch(new URL(legacy.headers.get("location"), base), { redirect: "manual" });
    assert.equal(destination.status, 200); assert.equal(destination.headers.get("location"), null);
  });
});
