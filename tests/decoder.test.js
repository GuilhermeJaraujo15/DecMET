import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { decodeMetar, MetarInputError } from "../public/js/core/metar-decoder.js";
import { translateMetarPart } from "../public/js/services/metar-translator.js";
import { getFlightCategoryFromMetar } from "../backend/src/utils/flight-category.js";
import { root } from "./helpers/modules.js";

const LANGUAGES = ["pt-BR", "en-US"];
const dictionaries = await readDictionaries();

// Lê os textos reais do i18n.js, sem depender do navegador.
async function readDictionaries() {
  const source = await fs.readFile(path.join(root, "public/js/i18n.js"), "utf8");
  const result = {};
  let language;
  for (const line of source.split(/\r?\n/)) {
    language = line.match(/^ {4}"(pt-BR|en-US)": \{/)?.[1] ?? language;
    const entry = line.match(/^ {6}("decod(?:ed|er)\.[^"]+"): (".*"),$/);
    if (!entry) continue;
    const key = JSON.parse(entry[1]);
    result[language] ??= {};
    assert.ok(!(key in result[language]), `chave repetida: ${language} ${key}`);
    result[language][key] = JSON.parse(entry[2]);
  }
  return result;
}

function decode(raw, language = "pt-BR") {
  const t = key => dictionaries[language][key] ?? key;
  return decodeMetar(raw).decodedParts.map(part => translateMetarPart(part, { t, language }));
}

const HEADER = "METAR SBGR 121300Z";
// Decodifica um único grupo do corpo (ou das observações) do METAR.
function group(code, { language, remark = false } = {}) {
  const parts = decode(`${HEADER} ${remark ? "RMK " : ""}${code}`, language).slice(remark ? 4 : 3);
  assert.deepEqual(parts.map(part => part.code), [code]);
  return parts[0];
}

// Exemplos dos documentos oficiais (DECEA FCA 105-3 e chave ASOS da FAA/NWS).
const EXAMPLES = [
  "METAR COR SBGL 101800Z AUTO 31015G27KT 280V350 1500SW 6000N R10/1200N R15/P2000 R28L/M0050V0800U +TSRA BCFG FEW005 SCT010CB BKN025 18/M02 Q1009 REDZ WS R10 W15/S5 R09421595 TEMPO FM1030 TL1130 24020KT 0800 FG",
  "METAR KABC 121755Z AUTO 21016G24KT 180V240 1SM R11/P6000FT -RA BR BKN015 OVC025 06/04 A2990 RMK A02 PK WND 20032/25 WSHFT 1715 VIS 3/4V1 1/2 VIS 3/4 RWY11 RAB07 CIG 013V017 CIG 017 RWY11 PRESFR SLP125 P0003 60009 T00640036 10066 21012 58033 TSNO $",
  "SPECI SBBR 121320Z AUTO /////KT //// // ////// ///// Q//// W///H17",
  "METAR SBSP 121300Z 240P99KT 0000 //////CB VV/// M00/M00 Q1013 WS ALL RWY R24/CLRD70 SNOCLO",
  "METAR SBGR 121300Z NIL"
];

test("official examples are fully recognized and rendered in both languages", () => {
  for (const raw of EXAMPLES) {
    for (const language of LANGUAGES) {
      const parts = decode(raw, language);
      assert.equal(parts.map(part => part.code).join(" "), raw, "nenhum grupo pode sumir");
      for (const { code, category, type, description } of parts) {
        assert.ok(!["unknown", "possible_typo"].includes(category), `${code}: ${category}`);
        assert.doesNotMatch(`${type} ${description}`, /\{\{|decoded\.|undefined|NaN|\[object/, code);
        assert.ok(type && description, code);
      }
    }
  }
});

test("both languages define the same decoder keys and placeholders", () => {
  const [pt, en] = LANGUAGES.map(language => dictionaries[language]);
  assert.deepEqual(Object.keys(pt).sort(), Object.keys(en).sort());
  const placeholders = text => (text.match(/\{\{\w+\}\}/g) ?? []).sort();
  for (const key of Object.keys(pt)) assert.deepEqual(placeholders(pt[key]), placeholders(en[key]), key);
});

test("body groups have the meaning defined by FCA 105-3 and WMO 306", () => {
  const cases = {
    "00000KT": /calmo/, "VRB02KT": /variável/i, "240P99KT": /mais de 99 nós/, "/////KT": /não informado/,
    "CAVOK": /10 km ou mais/, "0000": /inferior a 50 metros/, "1500SW": /1500 metros.*sudoeste/,
    "R28L/M0050V0800U": /28L.*menos de 50 a 800 metros.*aumentando/,
    "+TSRA": /Trovoada com chuva.*forte/, "+FC": /Tornado/, "VCTS": /vizinhanças/, "REDZ": /chuvisco/,
    "SQ": /Tempestade/, "VV///": /não informada/, "BKN056///": /5600 pés/, "//////CB": /Cumulonimbus/,
    "18/M02": /18 °C.*-2 °C/, "M00/M00": /ligeiramente negativa/, "08///": /8 °C.*não informado/,
    "/////": /não informados/, "Q1009": /1009 hPa/, "A2990": /29,90 inHg.*1013 hPa/,
    "WS RWY15": /na pista 15\./, "WS ALL RWY": /todas as pistas/, "W15/S5": /15 °C/, "W///H17": /1,7 m/,
    "R09421595": /Pista 09.*Neve seca.*11% a 25%.*15 mm.*boa/, "R24/CLRD70": /limpa.*0,70/,
    "FM1030": /10:30 UTC/, "TL1130": /11:30 UTC/
  };
  for (const [code, expected] of Object.entries(cases)) assert.match(group(code).description, expected, code);
});

test("remarks follow the US tables, including negatives and multiword groups", () => {
  const cases = {
    "SLP125": /1012,5 hPa/, "SLP938": /993,8 hPa/, "T00640036": /6,4 °C.*3,6 °C/, "T10171028": /-1,7 °C.*-2,8 °C/,
    "21012": /-1,2 °C/, "58033": /-3,3 hPa/, "P0003": /0,03 polegada/, "PK WND 20032/25": /200°.*32 nós.*25/,
    "VIS 3/4V1 1/2": /entre 3\/4 e 1 1\/2/, "CIG 013V017": /1300 e 1700 pés/, "RAB05SNB38": /chuva.*05.*neve.*38/
  };
  for (const [code, expected] of Object.entries(cases)) {
    assert.match(group(code, { remark: true }).description, expected, code);
  }
});

test("numbers follow the language of the page", () => {
  assert.match(group("A2990").description, /29,90/);
  assert.match(group("A2990", { language: "en-US" }).description, /29\.90/);
});

test("incomplete or malformed groups are flagged instead of guessed", () => {
  for (const code of ["-", "VC", "RE", "FZ", "BKNO50", "99999", "constructor"]) {
    const { category } = group(code.toUpperCase());
    assert.ok(["unknown", "possible_typo"].includes(category), `${code}: ${category}`);
  }
});

test("decoder never throws on arbitrary text and rejects empty input with an i18n key", () => {
  for (const raw of ["<script>alert(1)</script>", "RMK", "METAR", "/ // ///", "{{value}}", "A".repeat(20000)]) {
    assert.doesNotThrow(() => decode(raw), raw.slice(0, 30));
  }
  for (const input of ["", "   ", null, undefined, 42]) {
    assert.throws(() => decodeMetar(input), error => {
      assert.ok(error instanceof MetarInputError);
      for (const language of LANGUAGES) assert.ok(dictionaries[language][error.i18nKey]);
      return true;
    });
  }
});

test("flight category uses only observed conditions", () => {
  assert.equal(getFlightCategoryFromMetar(`${HEADER} 00000KT 9999 FEW040 20/10 Q1015`), "VFR");
  assert.equal(getFlightCategoryFromMetar(`${HEADER} 00000KT 9999 FEW040 20/10 Q1015 TEMPO 0800 FG BKN002`), "VFR");
  assert.equal(getFlightCategoryFromMetar(`${HEADER} AUTO 00000KT 9999 BKN015/// 20/10 Q1015`), "MVFR");
});
