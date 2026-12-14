import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import { loadModule, deferred, root } from "./helpers/modules.js";

const flush = () => new Promise(resolve => setImmediate(resolve));
const success = body => ({ ok: true, status: 200, json: async () => body });
const airport = { id: 1, display_icao: "SBGR", icao: "SBGR", name: "Guarulhos", type: "large_airport" };
const INDEX_URL = "/data/airports.json";
const airportIndex = {
  version: 1,
  types: ["large_airport", "medium_airport", "small_airport", "heliport", "seaplane_base", "balloonport", "closed_airport"],
  airports: [
    [1, "SBGR", "GRU", "Guarulhos International Airport", "São Paulo", "BR", 0, -23.43, -46.47, 2459, ""],
    [2, "SBST", "SSZ", "Base Aérea de Santos", "Guarujá", "BR", 1, -23.92, -46.29, 10, "Santos"],
    [3, "KJFK", "JFK", "John F Kennedy International Airport", "New York", "US", 0, 40.64, -73.78, 13, ""]
  ]
};
const indexResponse = () => success(airportIndex);
const plain = value => JSON.parse(JSON.stringify(value));

async function browser(page, fetchImpl, saved = {}) {
  const elements = new Map(), timers = new Map(), requests = [], storage = new Map(Object.entries(saved));
  let now = 0, timerId = 0;
  const wallStart = Date.now();
  function element(id) {
    const classes = new Set(), handlers = new Map();
    let html = "", elementId = id;
    const el = {
      handlers, value: "", textContent: "", dataset: {}, children: [], hidden: false, disabled: false,
      attributes: {},
      classList: { add: (...xs) => xs.forEach(x => classes.add(x)), remove: (...xs) => xs.forEach(x => classes.delete(x)), contains: x => classes.has(x), toggle: (x, force) => force ? classes.add(x) : classes.delete(x) },
      get className() { return [...classes].join(" "); },
      set className(value) { classes.clear(); value.split(/\s+/).forEach(x => classes.add(x)); },
      get id() { return elementId; }, set id(value) { elementId = value; elements.set(value, el); },
      get innerHTML() { return html; }, set innerHTML(value) { html = value; el.children = []; },
      addEventListener(type, fn) { handlers.set(type, fn); },
      setAttribute(name, value) { el.attributes[name] = value; },
      appendChild(child) { el.children.push(child); child.parentElement = el; return child; },
      append(...children) { children.forEach(child => el.appendChild(child)); },
      querySelector() { return null; },
      querySelectorAll(selector) { return selector === "[role='option']" ? el.children.filter(x => x.attributes.role === "option") : []; },
      contains(child) { return el === child || el.children.includes(child); },
      focus() {}, remove() {}, select() {},
      fire(type, props = {}) { return handlers.get(type)?.({ target: el, preventDefault() {}, ...props }); }
    };
    if (id) elements.set(id, el);
    return el;
  }
  const ids = page === "airports" ? ["airportSearchForm", "airportQuery", "resultsContainer", "statusMessage", "loadingState", "emptyState", "noResultsState", "errorState"]
    : page === "metar" ? ["metarQueryForm", "icaoInput", "metarSubmitButton", "errorMessage", "errorState .api-state-label", "rawMetarPlaceholder", "stationIdValue", "obsTimeValue", "sourceValue", "flightCategoryValue", "copyMetarButton", "emptyState", "loadingState", "errorState", "resultState"] : [];
  ids.forEach(id => element(id));
  if (page === "airports") elements.get("airportQuery").parentElement = element();
  const windowHandlers = new Map();
  const document = {
    readyState: "complete", title: "DecMET", body: element(),
    getElementById: id => elements.get(id) || null,
    querySelector: selector => selector.startsWith("#") ? elements.get(selector.slice(1)) || null : null,
    querySelectorAll: () => [], createElement: () => element(), addEventListener() {}
  };
  const entry = page === "airports" ? "public/js/aerodromo.js" : page === "metar" ? "public/js/apiMet.js" : "public/js/app.js";
  await loadModule(entry, {
    mocks: { "public/js/analytics.js": { enviarEventoGA() {} } },
    globals: {
      document, AbortController, structuredClone,
      Date: class extends Date { static now() { return wallStart + now; } },
      window: { location: { origin: "https://decmet.test" }, addEventListener: (type, fn) => windowHandlers.set(type, fn), DecMETI18n: { t: key => key } },
      localStorage: { getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value), removeItem: key => storage.delete(key) },
      setTimeout: (fn, delay) => { timers.set(++timerId, { fn, at: now + delay }); return timerId; },
      clearTimeout: id => timers.delete(id),
      fetch: (url, options = {}) => { requests.push({ url, options }); return fetchImpl?.(url, options) ?? (url === INDEX_URL ? indexResponse() : success({ success: true, suggestions: [], results: [] })); }
    }
  });
  return { elements, requests, timers,
    async type(value) { const input = elements.get(page === "metar" ? "icaoInput" : "airportQuery"); input.value = value; await input.fire("input"); },
    async tick(ms = 300) { now += ms; for (const [id, timer] of [...timers]) if (timer.at <= now) { timers.delete(id); timer.fn(); } await flush(); },
    language() { return windowHandlers.get("decmet:languagechange")?.(); },
    submit() { return elements.get(page === "metar" ? "metarQueryForm" : "airportSearchForm").fire("submit"); },
    enter() { return elements.get("airportQuery").fire("keydown", { key: "Enter" }); }
  };
}

test("home, METAR and airports initialize without API requests", async () => {
  for (const page of ["home", "metar", "airports"]) {
    const b = await browser(page); await b.tick(3600000); b.language();
    assert.equal(b.requests.length, 0);
  }
});

test("METAR typing SBGR makes no request, submit makes exactly one", async () => {
  const b = await browser("metar", () => success({ success: true, provider: "REDEMET", data: { icao: "SBGR", rawMetar: "SBGR 121200Z CAVOK", reportTime: "2026-09-12T12:00:00Z" } }));
  for (const value of ["S", "SB", "SBG", "SBGR"]) await b.type(value);
  assert.equal(b.requests.length, 0);
  await b.submit();
  assert.equal(b.requests.length, 1); assert.equal(b.requests[0].url, "/api/metar/SBGR");
  b.language(); await b.tick(3600000); assert.equal(b.requests.length, 1);
});

test("autocomplete skips S and loads the static index once for fast Santos", async () => {
  const b = await browser("airports");
  await b.type("S"); await b.tick(); assert.equal(b.requests.length, 0);
  for (const value of ["S", "Sa", "San", "Sant", "Santo", "Santos"]) await b.type(value);
  await b.tick(149); assert.equal(b.requests.length, 0);
  await b.tick(1); assert.equal(b.requests.length, 1);
  assert.equal(b.requests[0].url, INDEX_URL);
  assert.ok(b.requests.every(x => !x.url.startsWith("/api/")));
  const list = b.elements.get("airportSuggestionsList");
  assert.equal(list.children[0].dataset.searchValue, "SBST");
});

test("slow autocomplete never sends more than one request (the static index)", async () => {
  const b = await browser("airports");
  for (const value of ["S", "Sa", "San", "Sant", "Santo", "Santos"]) { await b.type(value); await b.tick(); }
  await b.type("12"); await b.tick(); await b.type("a".repeat(101)); await b.tick();
  for (const value of ["KJ", "KJF", "KJFK", "Guarulhos"]) { await b.type(value); await b.tick(); }
  assert.deepEqual(b.requests.map(x => x.url), [INDEX_URL]);
});

test("Enter cancels debounce and concurrent Enter events share one UI operation", async () => {
  const pending = deferred(); const b = await browser("airports", () => pending.promise);
  await b.type(" Santos "); b.enter(); b.enter(); b.enter();
  await b.tick(); assert.equal(b.requests.length, 1); assert.equal(b.timers.size, 0);
  assert.equal(b.requests[0].url, INDEX_URL);
  pending.resolve(indexResponse()); await flush(); await flush();
  assert.equal(b.elements.get("resultsContainer").children.length, 1);
  await b.submit(); assert.equal(b.requests.length, 1);
});

test("index load error shows an error and a later submit retries", async () => {
  let calls = 0;
  const b = await browser("airports", async () => (++calls === 1 ? { ok: false, status: 503 } : indexResponse()));
  await b.type("SBGR"); await b.submit(); await b.tick();
  assert.equal(b.requests.length, 1);
  assert.equal(b.elements.get("errorState").classList.contains("hidden"), false);
  await b.submit(); assert.equal(b.requests.length, 2);
  assert.equal(b.elements.get("resultsContainer").children.length, 1);
});

test("selecting a suggestion cancels a newer pending timer without extra requests", async () => {
  const b = await browser("airports");
  await b.type("SB"); await b.tick();
  const option = b.elements.get("airportSuggestionsList").children[0];
  await b.type("SBG");
  await option.fire("click"); await b.tick();
  assert.deepEqual(b.requests.map(x => x.url), [INDEX_URL]);
  assert.equal(b.elements.get("resultsContainer").children.length, 1);
});

test("a superseded suggestion cannot reappear after submit while the index loads", async () => {
  const pending = deferred();
  const b = await browser("airports", () => pending.promise);
  await b.type("SB"); await b.tick();
  await b.type("SBGR"); const search = b.submit();
  pending.resolve(indexResponse()); await search; await flush();
  const list = b.elements.get("airportSuggestionsList");
  assert.ok(!list || list.classList.contains("hidden"));
  assert.equal(b.elements.get("resultsContainer").children.length, 1);
  assert.equal(b.requests.length, 1);
});

test("input changes invalidate an older full-search response", async () => {
  const pending = deferred(); const b = await browser("airports", () => pending.promise);
  await b.type("SBGR"); const search = b.submit(); await b.type("KJFK");
  pending.resolve(indexResponse()); await search;
  assert.equal(b.elements.get("resultsContainer").children.length, 0);
  assert.equal(b.elements.get("resultsContainer").innerHTML, "");
});

test("restoring local METAR and airport state does not fetch", async () => {
  const now = Date.now();
  const metar = await browser("metar", null, { "decmet.metarQuery.lastResult": JSON.stringify({ icao: "SBGR", savedAt: now, response: { success: true, data: { icao: "SBGR", rawMetar: "SBGR 121200Z CAVOK" } } }) });
  const airports = await browser("airports", null, { "decmet.airportSearch.lastQuery": JSON.stringify({ query: "SBGR", savedAt: now, results: [airport] }) });
  assert.equal(metar.requests.length + airports.requests.length, 0);
});

test("static airport index ranks like the old SQL and ignores case/accents", async () => {
  const { createAirportIndex } = await loadModule("public/js/services/airport-index.js");
  const index = createAirportIndex(airportIndex);
  assert.equal(index.size, 3);
  assert.equal(index.search("SBGR")[0].display_icao, "SBGR");
  assert.equal(index.search("GRU")[0].display_icao, "SBGR");
  assert.deepEqual(plain(index.search("SAO PAULO").map(a => a.icao)), ["SBGR"]);
  assert.deepEqual(plain(index.search("GUARUJA").map(a => a.icao)), ["SBST"]);
  assert.deepEqual(plain(index.search("SANTOS").map(a => a.icao)), ["SBST"]);
  assert.deepEqual(plain(index.search("INTERNATIONAL").map(a => a.icao)), ["SBGR", "KJFK"]);
  assert.deepEqual(plain(index.suggest("SB").map(a => a.icao)), ["SBGR", "SBST"]);
  assert.deepEqual(plain(index.suggest("JF").map(a => a.icao)), ["KJFK"]);
  assert.equal(index.getById("3").iata_code, "JFK");
  assert.equal(index.getById(99), null);
  assert.equal(index.search("%").length, 0);
});

test("METAR tells a firewall 429 apart from provider limits and network failures", async () => {
  const plainText = async () => { throw new SyntaxError("Unexpected token"); };
  const cases = [
    [async () => ({ ok: false, status: 429, json: plainText }), "metar.error.rateLimited", "metar.state.rateLimited.label"],
    [async () => ({ ok: false, status: 429, json: async () => ({ success: false, code: "NOAA_RATE_LIMIT", message: "x" }) }), "metar.error.generic", "metar.state.error.label"],
    [async () => ({ ok: false, status: 502, json: plainText }), "metar.error.connection", "metar.state.error.label"],
    [async () => { throw new TypeError("Failed to fetch"); }, "metar.error.connection", "metar.state.error.label"]
  ];
  let reply;
  const b = await browser("metar", () => reply());
  for (const [response, message, label] of cases) {
    reply = response;
    await b.type("SBGR"); await b.submit();
    assert.equal(b.elements.get("errorMessage").textContent, message);
    assert.equal(b.elements.get("errorState .api-state-label").textContent, label);
    assert.equal(b.elements.get("errorState .api-state-label").dataset.i18n, label);
    assert.equal(b.elements.get("errorState").hidden, false);
    assert.equal(b.elements.get("metarSubmitButton").disabled, false);
  }
});

test("rate limit texts exist in both languages", async () => {
  const i18n = await fs.readFile(path.join(root, "public/js/i18n.js"), "utf8");
  for (const key of ["metar.error.rateLimited", "metar.state.rateLimited.label"]) {
    assert.equal(i18n.split(`"${key}":`).length - 1, 2, key);
  }
});

test("METAR blocks concurrent submit and ignores a response after input changes", async () => {
  const pending = deferred();
  const b = await browser("metar", () => pending.promise);
  await b.type("SBGR"); const first = b.submit(); await b.submit();
  assert.equal(b.requests.length, 1);
  await b.type("SCEL");
  pending.resolve(success({ success: true, data: { icao: "SBGR", rawMetar: "SBGR TEST" } }));
  await first;
  assert.equal(b.elements.get("resultState").hidden, true);
  assert.equal(b.elements.get("metarSubmitButton").disabled, false);
});
