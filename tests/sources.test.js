import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { root } from "./helpers/modules.js";

const read = file => fs.readFile(path.join(root, "public", file), "utf8");

test("sources page texts exist in both languages and the page is reachable", async () => {
  const [html, i18n, sitemap] = await Promise.all(["sources.html", "js/i18n.js", "sitemap.xml"].map(read));
  const [pt, en] = i18n.split(/^ {4}"en-US": \{/m);
  const keys = new Set([...html.matchAll(/data-i18n(?:-[a-z-]+)?="([^"]+)"/g)].map(match => match[1]));
  assert.ok(keys.size > 30);
  for (const key of keys) for (const texts of [pt, en]) assert.ok(texts.includes(`"${key}":`), key);

  assert.ok(sitemap.includes("https://decmet.com.br/sources.html"));
  for (const page of ["index", "metar", "decoder", "airports", "about-metar"]) {
    assert.ok((await read(`${page}.html`)).includes('href="/sources.html"'), page);
  }
});
