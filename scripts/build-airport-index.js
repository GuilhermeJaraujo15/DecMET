// Gera public/data/airports.json a partir do CSV do OurAirports.
// A busca de aeródromos passa a rodar no navegador: zero Function Invocations e zero MySQL.
// Uso: node scripts/build-airport-index.js [caminho/airports.csv]
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const candidates = [
  process.argv[2],
  path.join(root, "tests/database/airports.csv"),
  path.join(root, "database/airports.csv")
].filter(Boolean);
const csvPath = candidates.find(file => fs.existsSync(file));
const outPath = path.join(root, "public/data/airports.json");

// Ordem fixa: o frontend (public/js/services/airport-index.js) depende dela.
export const TYPES = ["large_airport", "medium_airport", "small_airport", "heliport",
  "seaplane_base", "balloonport", "closed_airport"];

export function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows.filter(r => r.length > 1);
}

const code4 = value => /^[A-Z]{4}$/.test(value) ? value : "";
const num = value => value === "" || !Number.isFinite(Number(value)) ? null : Number(value);

export function buildIndex(text) {
  const [header, ...rows] = parseCsv(text);
  const col = Object.fromEntries(header.map((name, index) => [name, index]));
  const airports = [];
  for (const r of rows) {
    // Mesmo critério canônico do banco: ICAO oficial; senão gps_code de 4 letras.
    const icao = code4(r[col.icao_code].trim().toUpperCase()) || code4(r[col.gps_code].trim().toUpperCase());
    const name = r[col.name].trim();
    if (!icao || !name) continue;
    const type = TYPES.indexOf(r[col.type] === "closed" ? "closed_airport" : r[col.type]);
    const iata = r[col.iata_code].trim().toUpperCase();
    airports.push([
      Number(r[col.id]), icao, /^[A-Z0-9]{3}$/.test(iata) ? iata : "", name,
      r[col.municipality].trim(), r[col.iso_country].trim(), type < 0 ? 2 : type,
      num(r[col.latitude_deg]) === null ? null : Math.round(num(r[col.latitude_deg]) * 1e5) / 1e5,
      num(r[col.longitude_deg]) === null ? null : Math.round(num(r[col.longitude_deg]) * 1e5) / 1e5,
      num(r[col.elevation_ft]), r[col.keywords].trim()
    ]);
  }
  return airports;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  if (!csvPath) {
    console.error("airports.csv não encontrado. Informe o caminho: node scripts/build-airport-index.js <csv>");
    process.exit(1);
  }
  const airports = buildIndex(fs.readFileSync(csvPath, "utf8"));
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify({ version: 1, fields: ["id", "icao", "iata", "name",
    "municipality", "country", "type", "lat", "lon", "elevation_ft", "keywords"], types: TYPES, airports }));
  console.log(`${airports.length} aeródromos → ${path.relative(root, outPath)} (${(fs.statSync(outPath).size / 1024).toFixed(0)} KB)`);
}
