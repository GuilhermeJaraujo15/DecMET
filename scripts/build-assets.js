// Empacota o frontend para reduzir requisições por página (~12 → ~6):
//  - CSS: tailwind + global + layout + tailwind-custom → dist/site.css (metar: + apiMet → dist/metar.css)
//  - JS:  cada página vira um único módulo (imports embutidos) → dist/{app,aerodromo,apiMet}.js
//  - i18n.js (script clássico) é só minificado → dist/i18n.js
// Na Vercel (env VERCEL), também gera cópias com hash em dist/h/ e aponta o HTML para elas:
// essas recebem cache imutável de 1 ano, sem risco de servir arquivo velho após deploy.
import fs from "fs";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import * as esbuild from "esbuild";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const dist = path.join(pub, "dist");
const hashed = Boolean(process.env.VERCEL) || process.argv.includes("--hash");

const BASE_CSS = ["tailwind.css", "global.css", "layout.css", "tailwind-custom.css"];
export const BUNDLES = {
  "site.css": BASE_CSS,
  "metar.css": [...BASE_CSS, "apiMet.css"]
};
export const SCRIPTS = ["app.js", "aerodromo.js", "apiMet.js"];

async function build() {
  fs.rmSync(dist, { recursive: true, force: true });
  fs.mkdirSync(dist, { recursive: true });

  const outputs = [];

  for (const [name, files] of Object.entries(BUNDLES)) {
    // url(../assets/...) vira /assets/...: o bundle é servido de /dist/ e de /dist/h/ (com hash).
    const source = files.map(file => fs.readFileSync(path.join(pub, "css", file), "utf8")).join("\n")
      .replace(/url\(\s*(["']?)\.\.\/assets\//g, "url($1/assets/");
    const { code } = await esbuild.transform(source, { loader: "css", minify: true, legalComments: "none" });
    fs.writeFileSync(path.join(dist, name), code);
    outputs.push(name);
  }

  await esbuild.build({
    entryPoints: SCRIPTS.map(file => path.join(pub, "js", file)),
    outdir: dist, bundle: true, format: "esm", minify: true, target: "es2020",
    legalComments: "none", logLevel: "warning"
  });
  outputs.push(...SCRIPTS);

  const { code: i18n } = await esbuild.transform(fs.readFileSync(path.join(pub, "js/i18n.js"), "utf8"),
    { loader: "js", minify: true, target: "es2020", legalComments: "none" });
  fs.writeFileSync(path.join(dist, "i18n.js"), i18n);
  outputs.push("i18n.js");

  if (hashed) {
    const hashedDir = path.join(dist, "h");
    fs.mkdirSync(hashedDir, { recursive: true });
    const map = {};
    for (const name of outputs) {
      const content = fs.readFileSync(path.join(dist, name));
      const hash = crypto.createHash("sha256").update(content).digest("hex").slice(0, 10);
      const ext = path.extname(name);
      const hashedName = `${path.basename(name, ext)}-${hash}${ext}`;
      fs.writeFileSync(path.join(hashedDir, hashedName), content);
      map[`/dist/${name}`] = `/dist/h/${hashedName}`;
    }
    for (const page of fs.readdirSync(pub).filter(file => file.endsWith(".html"))) {
      const file = path.join(pub, page);
      let html = fs.readFileSync(file, "utf8");
      for (const [from, to] of Object.entries(map)) html = html.split(`"${from}"`).join(`"${to}"`);
      fs.writeFileSync(file, html);
    }
  }

  const total = outputs.reduce((sum, name) => sum + fs.statSync(path.join(dist, name)).size, 0);
  console.log(`dist/: ${outputs.join(", ")} (${(total / 1024).toFixed(0)} KB${hashed ? ", com hash" : ""})`);
}

await build();

if (process.argv.includes("--watch")) {
  let timer;
  const rebuild = () => { clearTimeout(timer); timer = setTimeout(() => build().catch(error => console.error(error.message)), 200); };
  for (const dir of ["css", "js"]) fs.watch(path.join(pub, dir), { recursive: true }, rebuild);
  console.log("Observando public/css e public/js…");
}
