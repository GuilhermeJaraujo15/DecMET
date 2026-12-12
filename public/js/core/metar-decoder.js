// Decodificador METAR/SPECI, independente de idioma.
//
// Cada grupo vira { code, category, type, description }, em que `type` é uma chave do i18n e
// `description` é uma lista de mensagens { key, params }. Os textos ficam em js/i18n.js
// (prefixo "decoded.") e são montados por js/services/metar-translator.js.
//
// Para dar suporte a um grupo novo: acrescente uma regra em BODY_RULES ou REMARK_RULES e as
// chaves correspondentes nos dois idiomas. A primeira regra que casar com o início do texto
// restante vence, então as mais específicas vêm antes.
//
// Referências: FCA 105-3 (DECEA), WMO-No. 306 vol. I.1 (FM 15/16 e tabelas 0200, 0366, 0509,
// 0513, 0515, 0519, 0919, 1079, 3700, 4678) e FAA JO 7900.5D, cap. 14 (remarks).

const DIR = "(?:NE|NW|SE|SW|N|S|E|W)";
const RWY = "\\d{2}[LCR]?";
const FRACTION = "(?:\\d+ \\d\\/\\d{1,2}|\\d{1,2}\\/\\d{1,2}|\\d+)";
const PLACE = `(?:DSNT|VC|OHD|ALQDS|AND|MOV|${DIR}(?:-${DIR})*)`;
const PLACES = `${PLACE}(?: ${PLACE})*`;
const WIND = "E?(?:VRB|\\d{3}|\\/{3})(?:P?\\d{2,3}|\\/\\/)(?:G(?:P?\\d{2,3}|\\/\\/))?(?:KTS?|MPS|KMH)";
const DESCRIPTORS = "MI|BC|PR|DR|BL|SH|TS|FZ";
const PHENOMENA = "DZ|RA|SN|SG|IC|PL|GR|GS|UP|BR|FG|FU|VA|DU|SA|HZ|PY|PO|SQ|FC|SS|DS";
const WEATHER_CODES = `(?:${DESCRIPTORS}|${PHENOMENA})+`;
const CLOUD_GENERA = "CF|SF|CU|TCU|CB|SC|ST|NS|AS|ACC|AC|CI|CS|CC";
const SIGNIFICANT_CLOUDS = "TS|CBMAM|CB|TCU|ACC|ACSL|SCSL|CCSL|(?:APRNT )?ROTOR CLD|VIRGA";
const COLOR_STATES = "BLU|WHT|GRN|YLO[12]?|AMB|RED";

// Fenômenos em que a ausência de sinal significa intensidade moderada.
const GRADED_PHENOMENA = new Set(["DZ", "RA", "SN", "SG", "PL", "SS", "DS"]);
const UNITS = { KT: "kt", KTS: "kt", MPS: "mps", KMH: "kmh" };
const INHG_TO_HPA = 33.8639;
const MMHG_TO_HPA = 1.333224;
const KM_PER_STATUTE_MILE = 1.609344;
const MM_PER_INCH = 25.4;

// `message` é uma chave do i18n: quem exibe o erro é que escolhe o idioma.
export class MetarInputError extends Error {
  constructor(i18nKey) {
    super(i18nKey);
    this.name = "MetarInputError";
    this.i18nKey = i18nKey;
  }
}

export function decodeMetar(input) {
  const raw = normalizeMetar(input);
  const words = raw.split(" ");
  const context = { inRemarks: false, hasStation: false, hasTime: false };
  const decodedParts = [];

  for (let index = 0; index < words.length;) {
    const part = decodeNext(words.slice(index).join(" "), context);

    if (part.category === "station") context.hasStation = true;
    if (part.category === "date_time") context.hasTime = true;
    if (part.category === "remarks_start") context.inRemarks = true;

    decodedParts.push(part);
    index += part.code.split(" ").length;
  }

  return { raw, tokens: decodedParts.map(part => part.code), decodedParts };
}

function normalizeMetar(input) {
  if (typeof input !== "string") throw new MetarInputError("decoder.error.notText");

  const normalized = input
    .toUpperCase()
    .replace(/[=;]/g, " ")
    .replace(/[‐-―−]/g, "-") // hifens tipográficos de textos copiados de PDF/Word
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) throw new MetarInputError("decoder.error.empty");
  return normalized;
}

function decodeNext(text, context) {
  for (const { pattern, decode } of context.inRemarks ? REMARK_RULES : BODY_RULES) {
    const match = pattern.exec(text);
    const part = match && decode(match, context);
    if (part) return { code: match[0], ...part };
  }

  const code = text.split(" ", 1)[0];
  return context.inRemarks
    ? { code, ...remark("other", msg("remark.other")) }
    : { code, ...result("unknown", "unknown", msg("unknown")) };
}

// ---------- Construtores ----------

function msg(key, params) {
  return params ? { key: `decoded.${key}`, params } : { key: `decoded.${key}` };
}

function result(category, type, ...description) {
  return { category, type: `decoded.type.${type}`, description: description.filter(Boolean) };
}

function remark(type, ...description) {
  return result("remark", `remark.${type}`, ...description);
}

function rule(source, decode) {
  return { pattern: new RegExp(`^(?:${source})(?= |$)`), decode };
}

// Grupo de texto fixo, cuja única mensagem é `key`.
function fixed(code, category, type, key) {
  return rule(code, () => result(category, type, msg(key)));
}

const number = (value, digits = 0) => ({ number: value, digits });
const list = (items, separator = "and") => ({ list: items, separator });
const isMissing = value => /^\/+$/.test(value);
const feetFrom = hundreds => number(Number(hundreds) * 100);
const runwayName = text => text.replace(/^RWY ?/, "");

function bounded(prefix, value) {
  if (prefix === "P") return msg("qty.more", { value });
  if (prefix === "M") return msg("qty.less", { value });
  return value;
}

// ---------- Horários ----------

function isClock(hour, minute) {
  return Number(minute) <= 59 && (Number(hour) <= 23 || (hour === "24" && minute === "00"));
}

function decodeDateTime([, day, hour, minute]) {
  const valid = Number(day) >= 1 && Number(day) <= 31 && isClock(hour, minute);
  return result("date_time", "date_time",
    valid ? msg("date_time", { day, hour, minute }) : msg("date_time.invalid"));
}

function clock(hour, minute) {
  return hour ? msg("time.full", { hour, minute }) : msg("time.minute", { minute });
}

// ---------- Vento ----------

function windMessages(token) {
  const [, estimated, direction, over, speed, gustOver, gust, unitCode] =
    token.match(/^(E)?(VRB|\d{3}|\/{3})(P)?(\d{2,3}|\/\/)(?:G(P)?(\d{2,3}|\/\/))?(KTS?|MPS|KMH)$/);
  const unit = msg(`unit.${UNITS[unitCode]}`);

  if (isMissing(direction) && isMissing(speed)) return [msg("wind.missing")];
  if (direction === "000" && Number(speed) === 0 && !gust) return [msg("wind.calm")];
  if (Number(direction) > 360) return [msg("wind.invalid")];

  const amount = (prefix, value) => isMissing(value) ? msg("qty.unknown") : bounded(prefix, number(Number(value)));
  let from = msg("wind.direction", { degrees: number(Number(direction)) });
  if (direction === "VRB") from = msg("wind.variable");
  if (isMissing(direction)) from = msg("wind.direction.missing");

  return [
    msg("wind", { direction: from, speed: amount(over, speed), unit }),
    gust && msg("wind.gust", { speed: amount(gustOver, gust), unit }),
    estimated && msg("wind.estimated")
  ].filter(Boolean);
}

function decodeWindVariation([, from, to]) {
  if (Number(from) > 360 || Number(to) > 360) return null;
  return result("wind_variation", "wind_variation",
    msg("wind.variation", { from: number(Number(from)), to: number(Number(to)) }));
}

function decodeWindShear([token]) {
  const runways = token.match(new RegExp(RWY, "g"));
  let where = msg("wind_shear.unspecified");
  if (runways) where = msg("wind_shear.runway", { runways: list(runways) });
  if (token.includes("ALL RWY")) where = msg("wind_shear.all");

  return result("wind_shear", "wind_shear", where,
    token.includes("TKOF") && msg("wind_shear.takeoff"),
    token.includes("LDG") && msg("wind_shear.landing"));
}

// ---------- Visibilidade ----------

function decodeMetricVisibility([, meters, noDirection]) {
  let main = msg("visibility.meters", { meters: number(Number(meters)) });
  if (isMissing(meters)) main = msg("visibility.missing");
  if (meters === "9999") main = msg("visibility.max");
  if (meters === "0000") main = msg("visibility.zero");
  return result("visibility", "visibility", main, noDirection && msg("visibility.ndv"));
}

function parseFraction(text) {
  return text.split(" ").reduce((total, piece) => {
    const [numerator, denominator = 1] = piece.split("/").map(Number);
    return total + numerator / denominator;
  }, 0);
}

function decodeMileVisibility([, prefix, miles]) {
  const km = parseFraction(miles) * KM_PER_STATUTE_MILE;
  if (!Number.isFinite(km)) return null;
  return result("visibility", "visibility_sm",
    msg("visibility.miles", { miles: bounded(prefix, miles), km: number(km, km < 10 ? 1 : 0) }));
}

function decodeRunwayVisualRange([, runway, missing, prefix, value, maxPrefix, maxValue, feet, tendency]) {
  if (missing) return result("runway_visual_range", "rvr", msg("rvr.missing", { runway }));

  const unit = msg(feet ? "unit.ft" : "unit.m");
  const from = bounded(prefix, number(Number(value)));
  return result("runway_visual_range", "rvr",
    maxValue
      ? msg("rvr.variable", { runway, from, to: bounded(maxPrefix, number(Number(maxValue))), unit })
      : msg("rvr", { runway, value: from, unit }),
    tendency && msg(`rvr.tendency.${tendency}`));
}

// ---------- Tempo presente e recente ----------

// Frase de um grupo w'w', ou null se o código for inválido.
// sign: "-", "+", "" (moderado quando aplicável) ou null (sem intensidade).
function weatherPhrase(codes, sign) {
  const match = codes.match(new RegExp(`^((?:${DESCRIPTORS})*)((?:${PHENOMENA})*)$`));
  if (!match) return null;

  const descriptors = match[1].match(/../g) || [];
  const phenomena = match[2].match(/../g) || [];
  const has = code => descriptors.includes(code);
  if (!phenomena.length && !has("TS") && !has("SH")) return null;
  if (new Set(descriptors).size !== descriptors.length) return null;
  if (sign === "+" && codes === "FC") return msg("wx.tornado");

  const names = phenomena.map(code => msg(`wx.${code}`));
  for (const code of ["FZ", "MI", "BC", "PR", "BL", "DR"]) {
    // Qualifica só o primeiro fenômeno: FZRASN = chuva congelante e neve.
    if (has(code) && names.length) names[0] = msg(`wx.${code}`, { phenomenon: names[0] });
  }

  let intensity = { "-": "light", "+": "heavy" }[sign];
  const isGraded = phenomena.some(code => GRADED_PHENOMENA.has(code)) && !has("BL") && !has("DR");
  if (sign === "" && isGraded) intensity = "moderate";
  const graded = phenomenon => intensity ? msg(`wx.${intensity}`, { phenomenon }) : phenomenon;

  let phrase = names.length ? graded(list(names)) : null;
  if (has("SH")) phrase = phrase ? msg("wx.SH", { phenomenon: phrase }) : graded(msg("wx.SH.alone"));
  if (has("TS")) phrase = phrase ? msg("wx.TS", { phenomenon: phrase }) : graded(msg("wx.TS.alone"));
  return phrase;
}

function decodeWeather([, recent, sign = "", vicinity, codes]) {
  const phrase = weatherPhrase(codes, recent || vicinity ? sign || null : sign);
  if (!phrase) return null;

  const located = vicinity ? msg("wx.VC", { phenomenon: phrase }) : phrase;
  return recent
    ? result("recent_weather", "recent_weather", msg("wx.recent", { phenomenon: located }))
    : result("weather", "weather", msg("sentence", { text: located }));
}

// ---------- Nuvens ----------

function cloudLayerMessage(amount, height) {
  const cover = msg(isMissing(amount) ? "cloud.amount.missing" : `cloud.${amount}`);
  if (isMissing(height)) return msg("cloud.layer.unknown_height", { cover });
  if (height === "000") return msg("cloud.layer.surface", { cover });
  return msg("cloud.layer", { cover, feet: feetFrom(height) });
}

function decodeCloudLayer([token, amount, height, type]) {
  if (isMissing(token)) return result("clouds", "clouds", msg("cloud.missing"));
  if (isMissing(amount) && isMissing(height)) return decodeConvectiveCloud([token, type]);
  return result("clouds", "clouds", cloudLayerMessage(amount, height),
    type && msg(isMissing(type) ? "cloud.type.missing" : `cloud.type.${type}`));
}

function decodeConvectiveCloud([, type]) {
  return result("clouds", "clouds", msg(`cloud.type.${type}`), msg("cloud.convective_only"));
}

function decodeVerticalVisibility([, height]) {
  let text = msg("vv", { feet: feetFrom(height) });
  if (height === "000") text = msg("vv.zero");
  if (isMissing(height)) text = msg("vv.missing");
  return result("vertical_visibility", "vertical_visibility", text);
}

// ---------- Temperatura e pressão ----------

function temperature(value) {
  if (!value || !/\d/.test(value)) return msg("qty.unknown");
  // M00 fica entre -0,5 °C e 0 °C: avisar evita confundir com 00.
  if (value === "M00") return msg("temp.minus_zero");
  return msg("temp.celsius", { degrees: number(Number(value.replace("M", "-"))) });
}

function decodeTemperature([, air, dew = ""]) {
  return result("temperature", "temperature", /\d/.test(air + dew)
    ? msg("temp", { air: temperature(air), dew: temperature(dew) })
    : msg("temp.missing"));
}

function pressure(kind, digits) {
  const type = kind === "A" ? "altimeter" : "pressure";
  if (isMissing(digits)) return result("pressure", type, msg("pressure.missing"));
  if (kind === "Q") return result("pressure", type, msg("pressure.hpa", { hpa: number(Number(digits)) }));

  const inches = Number(digits) / 100;
  return result("pressure", type,
    msg("pressure.inhg", { inches: number(inches, 2), hpa: number(inches * INHG_TO_HPA) }));
}

// ---------- Mar e pista ----------

function decodeSea([, water, state, height]) {
  return result("sea_state", "sea_state",
    isMissing(water) ? msg("sea.temp.missing") : msg("sea.temp", { degrees: number(Number(water.replace("M", "-"))) }),
    state && msg(`sea.state.${state === "/" ? "missing" : state}`),
    height && (isMissing(height)
      ? msg("sea.height.missing")
      : msg("sea.height", { meters: number(Number(height) / 10, 1) })));
}

// No grupo de estado da pista: 88 = todas, 99 = repetição do último informe, 51 a 86 = paralela direita.
function runwayStateTarget(designator) {
  if (designator === "88") return msg("runway_state.all");
  if (designator === "99") return msg("runway_state.repeated");
  const value = Number(designator);
  const runway = value > 50 && value <= 86 ? `${String(value - 50).padStart(2, "0")}R` : designator;
  return msg("runway_state.runway", { runway });
}

function brakingMessage(code) {
  const value = Number(code);
  if (isMissing(code) || (value >= 96 && value <= 98)) return msg("braking.missing");
  if (value <= 90) return msg("braking.coefficient", { value: number(value / 100, 2) });
  return msg(`braking.${value}`);
}

function depthMessage(code) {
  const value = Number(code);
  if (isMissing(code) || value === 91) return msg("depth.missing");
  if (value === 0) return msg("depth.trace");
  if (value <= 90) return msg("depth.mm", { value: number(value) });
  if (value <= 97) return msg("depth.cm", { value: number((value - 90) * 5) });
  return msg(value === 98 ? "depth.max" : "depth.closed");
}

function decodeRunwayState([, runway, deposit, extent, depth, braking]) {
  return result("runway_state", "runway_state",
    runwayStateTarget(runway),
    msg(`deposit.${deposit === "/" ? "missing" : deposit}`),
    msg(/[1259]/.test(extent) ? `extent.${extent}` : "extent.missing"),
    depthMessage(depth),
    brakingMessage(braking));
}

// ---------- Observações (RMK) ----------

// "DSNT NW-NE" → [distante] [noroeste a nordeste]
function places(text) {
  const words = text.split(" ").map(word => word.split("-")
    .map(dir => msg(`place.${dir}`))
    .reduce((from, to) => msg("place.range", { from, to })));
  return list(words, "space");
}

function located(what, where) {
  return where
    ? msg("remark.located", { what, where: places(where) })
    : msg("sentence", { text: what });
}

// RAB05E30SNB20: cada fenômeno com seus inícios (B) e fins (E).
function decodeBeginEnd([token]) {
  const events = [];
  const groups = token.matchAll(new RegExp(`(${WEATHER_CODES})((?:[BE]\\d{2}(?:\\d{2})?)+)`, "g"));

  for (const [, codes, times] of groups) {
    const phenomenon = weatherPhrase(codes, null);
    if (!phenomenon) return null;
    for (const [, kind, first, second] of times.matchAll(/([BE])(\d{2})(\d{2})?/g)) {
      const time = second ? clock(first, second) : clock(null, first);
      events.push(msg(kind === "B" ? "remark.began" : "remark.ended", { phenomenon, time }));
    }
  }

  return remark("begin_end", ...events);
}

function decodeTornadic([, kind, beginHour, beginMinute, endHour, endMinute, where]) {
  const phenomenon = msg(`remark.${kind.replace(" ", "_")}`);
  return remark("tornadic",
    located(phenomenon, where),
    beginMinute && msg("remark.began", { phenomenon, time: clock(beginHour, beginMinute) }),
    endMinute && msg("remark.ended", { phenomenon, time: clock(endHour, endMinute) }));
}

// O grupo traz só dezenas, unidades e décimos: 982 = 998,2 hPa e 125 = 1012,5 hPa.
function decodeSeaLevelPressure([, digits]) {
  const value = Number(digits);
  return remark("slp", msg("remark.slp", { hpa: number((value >= 500 ? 900 : 1000) + value / 10, 1) }));
}

// Grupos com sinal: primeiro dígito 1 = negativo, seguido de décimos de grau.
const signedTenths = text => number((text[0] === "1" ? -1 : 1) * Number(text.slice(1)) / 10, 1);

function precipitation(type, key, digits) {
  if (isMissing(digits)) return remark(type, msg("remark.precip.missing"));
  if (Number(digits) === 0) return remark(type, msg("remark.precip.trace"));
  const inches = Number(digits) / 100;
  return remark(type, msg(key, { inches: number(inches, 2), mm: number(inches * MM_PER_INCH, 1) }));
}

function decodeIceAccretion([, hours, digits]) {
  if (isMissing(digits)) return remark("icing", msg("remark.precip.missing"));
  if (Number(digits) === 0) return remark("icing", msg("remark.icing.trace", { hours }));
  const inches = Number(digits) / 100;
  return remark("icing", msg("remark.icing", { hours, inches: number(inches, 2), mm: number(inches * MM_PER_INCH, 1) }));
}

function snowInTenths(key) {
  return ([, digits]) => {
    const inches = Number(digits) / 10;
    return remark("snow", msg(key, { inches: number(inches, 1), mm: number(inches * MM_PER_INCH) }));
  };
}

function decodePressureTendency([, character, change]) {
  if (!character) return remark("pressure_tendency", msg("remark.tendency.missing"));
  const hpa = (Number(character) >= 5 ? -1 : 1) * Number(change) / 10;
  return remark("pressure_tendency",
    msg("remark.tendency", { change: { number: hpa, digits: 1, signed: true } }),
    msg(`remark.tendency.${character}`));
}

function decodeSynopticClouds([, low, middle, high]) {
  const level = (name, code) => {
    let clouds = msg(`synoptic.${name}.${code}`);
    if (code === "0") clouds = msg("synoptic.none");
    if (code === "/") clouds = msg("synoptic.hidden");
    return msg(`remark.cloud_level.${name}`, { clouds });
  };
  return remark("cloud_types", level("low", low), level("middle", middle), level("high", high));
}

// SF7SC1: gênero da nuvem e opacidade em oitavos (Canadá).
function decodeCloudOpacity([token]) {
  const layers = [...token.matchAll(new RegExp(`(${CLOUD_GENERA})(\\d)`, "g"))]
    .map(([, genus, oktas]) => msg("remark.cloud_opacity", { genus: msg(`genus.${genus}`), oktas }));
  return remark("cloud_types", msg("sentence", { text: list(layers, "comma") }));
}

// Na Rússia, CEI e Mongólia o QFE vem em mmHg, às vezes seguido do valor em hPa.
function decodeStationPressure([, runway, value, hpa]) {
  const amount = Number(value);
  const digits = value.includes(".") ? 1 : 0;
  return remark("station_pressure",
    amount < 800
      ? msg("remark.qfe.mmhg", { mmhg: number(amount, digits), hpa: number(hpa ? Number(hpa) : amount * MMHG_TO_HPA) })
      : msg("remark.qfe.hpa", { hpa: number(amount, digits) }),
    runway && msg("remark.for_runway", { runway }));
}

function decodeSiteWind([, runway, height, site, wind]) {
  let where = msg(`remark.wind.${site}`);
  if (runway) where = msg("remark.wind.runway", { runway });
  if (height) where = msg("remark.wind.height", { feet: number(Number(height)) });
  return remark("site_wind", where, ...windMessages(wind));
}

function decodeSecondarySensor([, code, where]) {
  const runway = where?.startsWith("RWY") && runwayName(where);
  return remark("sensor", msg(`remark.${code}`),
    runway && msg("remark.for_runway", { runway }),
    where && !runway && msg("remark.sector", { where: places(where) }));
}

function decodeRegionalPrecipitation([, value]) {
  if (isMissing(value)) return remark("precip_regional", msg("remark.precip.missing"));
  if (value === "TRZ") return remark("precip_regional", msg("remark.precip.trace"));
  return remark("precip_regional", value === "000" ? msg("remark.pp.none") : msg("remark.pp", { value }));
}

function decodeSignificantCloud([, what, where]) {
  const name = what.replace("APRNT ", "").replace(" ", "_");
  return remark("significant_cloud", located(msg(`remark.sig.${name}`), where));
}

// ---------- Regras válidas no corpo e também depois de RMK ----------

const SHARED_RULES = [
  rule(WIND, ([token]) => result("wind", "wind", ...windMessages(token))),
  rule("(\\d{3})V(\\d{3})", decodeWindVariation),
  rule(`WS (?:ALL RWY|(?:(?:TKOF|LDG) )?R(?:WY ?)?${RWY}(?: R(?:WY ?)?${RWY})*|TKOF|LDG)`, decodeWindShear),
  fixed("CAVOK", "cavok", "cavok", "cavok"),
  rule(`(\\d{4})(${DIR})`, ([, meters, direction]) => result("directional_visibility", "directional_visibility",
    msg("visibility.directional", { meters: number(Number(meters)), direction: msg(`place.${direction}`) }))),
  rule(`([PM])?(${FRACTION})SM`, decodeMileVisibility),
  rule(`R(${RWY})\\/(?:(\\/{4})|([PM])?(\\d{4})(?:V([PM])?(\\d{4}))?)(FT)?\\/?([UDN])?`, decodeRunwayVisualRange),
  rule(`R(${RWY})\\/CLRD(\\/\\/|\\d{2})`, ([, runway, braking]) => result("runway_state", "runway_state",
    runwayStateTarget(runway), msg("runway_state.cleared"), brakingMessage(braking))),
  rule(`R(${RWY})\\/?([\\d/])([\\d/])(\\d{2}|\\/\\/)(\\d{2}|\\/\\/)`, decodeRunwayState),
  fixed("(?:R\\/)?SNOCLO", "runway_state", "runway_state", "runway_state.closed"),
  rule("(FEW|SCT|BKN|OVC|\\/{3})(\\d{3}|\\/{3})(CB|TCU|\\/{3})?", decodeCloudLayer),
  rule("SKC|CLR|NSC|NCD", ([code]) => result("sky_condition", "sky_condition", msg(`sky.${code}`))),
  rule("VV(\\d{3}|\\/{3})", decodeVerticalVisibility),
  rule("QNH(\\d{4})INS", ([, digits]) => pressure("A", digits)),
  rule("(Q|A)(?:NH)?(\\d{4}|\\/{4})", ([, kind, digits]) => pressure(kind, digits)),
  rule(`(?:[-+](?=RE))?(RE)?([-+])?(VC)?(${WEATHER_CODES})`, decodeWeather),
  rule(`(BLACK)?(${COLOR_STATES})\\+?`, ([, black, color]) => result("color_state", "color_state",
    msg(`color.${color}`), black && msg("color.BLACK"))),
  rule(`(?:R(${RWY}))?\\/?QFE ?(\\d{3,4}(?:\\.\\d)?)(?:\\/(\\d{3,4}))?`, decodeStationPressure),
  fixed("BLACK", "color_state", "color_state", "color.BLACK"),
  fixed("NOSIG", "trend", "trend", "trend.NOSIG"),
  fixed("TEMPO", "trend", "trend_temporary", "trend.TEMPO"),
  fixed("BECMG", "trend", "trend_gradual", "trend.BECMG"),
  fixed("NSW", "trend", "trend_nsw", "trend.NSW"),
  fixed("\\$", "remark", "remark.maintenance", "remark.maintenance"),
  fixed("NOSPECI", "remark", "remark.station_status", "remark.NOSPECI"),
  fixed("RTD", "remark", "remark.station_status", "remark.RTD")
];

// ---------- Corpo e tendência ----------

const TREND_TIME_TYPES = { FM: "trend_from", TL: "trend_until", AT: "trend_at" };

const BODY_RULES = [
  rule("METAR|SPECI", ([code]) => result("report_type", "report_type", msg(`report.${code}`))),
  fixed("AUTO", "modifier", "modifier", "auto"),
  fixed("COR|CC[A-Z]", "modifier", "correction", "correction"),
  fixed("NIL", "missing_report", "missing_report", "nil"),
  fixed("RMK", "remarks_start", "remarks_start", "remarks_start"),
  // Estações dos EUA têm dígitos no indicador (K0S9). Ele sempre precede o horário.
  rule("[A-Z][A-Z0-9]{3}", ([icao], { hasStation, hasTime }) => hasStation || hasTime
    ? null
    : result("station", "station", msg("station", { icao }))),
  // Algumas estações esquecem o Z; só o primeiro grupo após o indicador é aceito assim.
  rule("(\\d{2})(\\d{2})(\\d{2})(Z)?", (match, { hasTime }) => match[4] || !hasTime ? decodeDateTime(match) : null),
  rule("(\\d{4}|\\/{4})(NDV)?", decodeMetricVisibility),
  fixed("\\/{4}SM", "visibility", "visibility_sm", "visibility.missing"),
  rule("(\\d{1,2})KM", ([, km]) => result("visibility", "visibility", msg("visibility.km", { km: number(Number(km)) }))),
  rule("(M?\\d{2}|\\/\\/|XX|M)\\/(M?\\d{2}|\\/\\/|XX|M)?", decodeTemperature),
  fixed("\\/\\/", "weather", "weather", "wx.missing"),
  fixed("RE\\/\\/", "recent_weather", "recent_weather", "wx.recent.missing"),
  fixed("\\/{3}|\\/{9}", "clouds", "clouds", "cloud.missing"),
  rule("\\/{3}(CB|TCU)", decodeConvectiveCloud),
  fixed("M", "missing_data", "missing_data", "missing_data"),
  rule("WVE(\\d{3}|\\/{3})", ([code, height]) => result("possible_typo", "possible_typo",
    msg("typo.vv", { code, suggestion: `VV${height}` }))),
  rule("W(M?\\d{2}|\\/\\/)\\/(?:S([\\d/])\\/?|H(\\d{1,3}|\\/{3}))", decodeSea),
  rule(`(${SIGNIFICANT_CLOUDS}) (${PLACES})`, decodeSignificantCloud),
  ...SHARED_RULES,
  // Estado da pista no formato antigo, de oito algarismos e sem a letra R.
  rule("(\\d{2})(\\d)(\\d)(\\d{2})(\\d{2})", decodeRunwayState),
  rule("PROB(\\d{2})", ([, percent]) => result("trend_probability", "trend_probability", msg("trend.PROB", { percent }))),
  rule("FM(\\d{2})(\\d{2})(\\d{2})", ([, day, hour, minute]) => isClock(hour, minute)
    ? result("trend_time", "trend_from", msg("trend.FM_day", { day, hour, minute }))
    : null),
  rule("(FM|TL|AT)(\\d{2})(\\d{2})", ([, kind, hour, minute]) => isClock(hour, minute)
    ? result("trend_time", TREND_TIME_TYPES[kind], msg(`trend.${kind}`, { hour, minute }))
    : null)
];

// ---------- Observações (RMK) ----------

const MISSING_FIELDS = "VIS|WX|CLD|TD|T|PRES|SLP|RVR|WND|WIND|PCPN|DENSITY ALT|ICG";
const ESTIMATED_FIELDS = "ALSTG\\/SLP|ALSTG|SLP|WND DATA|WND|WIND";
const fieldName = field => msg(`field.${field.replace(/WIND|WND DATA/, "WND").replace(/[ /]/, "_")}`);

// Contrações avulsas (lista FAA/NWS), quando não fazem parte de um grupo reconhecido acima.
const ABBREVIATIONS = "APCH|APRNT|APRX|CIG|CLD|CONS|DSIPTG|DSNT|ESTMD|FIBI|FIRST|FROIN|FROPA|FRQ|HLSTO|HZY|INCRG|" +
  "INTMT|ISOL|LWR|MISG|MOV|MT|OBSC|OCNL|OHD|OVR|PCPN|PRES|RTS|SFC|STN|TWR|UNKN|VIS|WND|ALSTG";

const REMARK_RULES = [
  rule("A[O0]([12])A?", ([, kind]) => remark("automatic", msg(`remark.AO${kind}`))),
  rule(`(TORNADO|FUNNEL CLOUD|WATERSPOUT)(?: B(\\d{2})?(\\d{2}))?(?: ?E(\\d{2})?(\\d{2}))?(?: (${PLACES}))?`, decodeTornadic),
  rule("PK WND (\\d{3})(\\d{2,3})\\/(\\d{2})?(\\d{2})", ([, direction, speed, hour, minute]) => remark("peak_wind",
    msg("remark.peak_wind", { direction: number(Number(direction)), speed: number(Number(speed)), time: clock(hour, minute) }))),
  rule("WSHFT (\\d{2})?(\\d{2})( FROPA)?", ([, hour, minute, front]) => remark("wind_shift",
    msg("remark.wind_shift", { time: clock(hour, minute) }), front && msg("abbr.FROPA"))),

  // Visibilidade e teto
  rule(`(TWR|SFC) VIS ([PM])?(${FRACTION})`, ([, source, prefix, miles]) => remark("visibility",
    msg(`remark.vis.${source}`, { miles: bounded(prefix, miles) }))),
  rule("VIS MIN (\\d{4})", ([, meters]) => remark("visibility", meters === "9999"
    ? msg("remark.vis.min_max")
    : msg("remark.vis.min", { meters: number(Number(meters)) }))),
  rule(`VIS (M)?(${FRACTION})V(P)?(${FRACTION})`, ([, less, from, more, to]) => remark("visibility",
    msg("remark.vis.variable", { from: bounded(less, from), to: bounded(more, to) }))),
  rule(`VIS (${PLACES}) ([PM])?(${FRACTION})`, ([, where, prefix, miles]) => remark("visibility",
    msg("remark.vis.sector", { where: places(where), miles: bounded(prefix, miles) }))),
  rule(`VIS ([PM])?(${FRACTION}) (RWY ?${RWY})`, ([, prefix, miles, runway]) => remark("visibility",
    msg("remark.vis.runway", { runway: runwayName(runway), miles: bounded(prefix, miles) }))),
  rule("CIG (\\d{3})V(\\d{3})", ([, from, to]) => remark("ceiling",
    msg("remark.cig.variable", { from: feetFrom(from), to: feetFrom(to) }))),
  rule(`CIG (\\d{3})(?: (RWY ?${RWY}))?`, ([, height, runway]) => remark("ceiling",
    msg("remark.cig", { feet: feetFrom(height) }), runway && msg("remark.for_runway", { runway: runwayName(runway) }))),
  rule("QBB(\\d{2,4})", ([, meters]) => remark("ceiling", msg("remark.qbb", { meters: number(Number(meters)) }))),

  // Fenômenos e nuvens significativas
  rule(`(?:(OCNL|FRQ|CONS) )?LTG((?:IC|CC|CG|CA)*)(?: (${PLACES}))?`, ([, frequency, kinds, where]) => remark("lightning",
    located(msg("remark.lightning"), where),
    frequency && msg(`remark.lightning.${frequency}`),
    kinds && msg("remark.lightning.types", { types: list(kinds.match(/../g).map(kind => msg(`remark.lightning.${kind}`))) }))),
  rule(`(${SIGNIFICANT_CLOUDS})(?: (${PLACES}))?`, decodeSignificantCloud),
  rule(`VC(SH|TS|FG) (${PLACES})`, ([, what, where]) => remark("significant_cloud", located(weatherPhrase(what, null), where))),
  rule(`(?:${WEATHER_CODES}(?:[BE]\\d{2}(?:\\d{2})?)+)+`, decodeBeginEnd),
  rule(`GR (LESS THAN )?(${FRACTION})`, ([, less, inches]) => remark("hail",
    msg("remark.hail", { inches: bounded(less && "M", inches), mm: number(parseFraction(inches) * MM_PER_INCH) }))),
  rule(`(${PHENOMENA}) (FEW|SCT|BKN|OVC)(\\d{3})`, ([, what, amount, height]) => remark("obscuration",
    msg("remark.obscuration", { phenomenon: msg(`wx.${what}`) }), cloudLayerMessage(amount, height))),
  rule("(MTN?S?|OBST) OBSC", ([, what]) => remark("obscuration", msg(what === "OBST" ? "remark.obst_obsc" : "remark.mt_obsc"))),
  rule("(FEW|SCT|BKN|OVC)(\\d{3})? V (FEW|SCT|BKN|OVC)", ([, from, height, to]) => remark("variable_sky",
    msg("remark.variable_sky", { from: msg(`cloud.${from}`), to: msg(`cloud.${to}`) }),
    height && msg("remark.variable_sky.height", { feet: feetFrom(height) }))),
  rule("8\\/([\\d/])([\\d/])([\\d/])", decodeSynopticClouds),
  rule(`(?:(?:${CLOUD_GENERA})\\d)+`, decodeCloudOpacity),
  rule(`(${CLOUD_GENERA}) TR`, ([, genus]) => remark("cloud_types", msg("remark.cloud_trace", { genus: msg(`genus.${genus}`) }))),
  rule(`([1-8])(${CLOUD_GENERA})(\\d{3})`, ([, oktas, genus, height]) => remark("cloud_types",
    msg("remark.cloud_layer", { genus: msg(`genus.${genus}`), oktas, feet: feetFrom(height) }))),

  // Pressão
  rule("PRES(?:RR|FR)", ([code]) => remark("pressure_tendency", msg(`remark.${code}`))),
  rule("SLP(\\d{3})", decodeSeaLevelPressure),
  rule("5(?:([0-8])(\\d{3})|\\/{4})", decodePressureTendency),
  rule("QNH(\\d{3})", ([, mmhg]) => remark("station_pressure",
    msg("remark.qnh.mmhg", { mmhg: number(Number(mmhg)), hpa: number(Number(mmhg) * MMHG_TO_HPA) }))),
  rule("DENSITY ALT (-?\\d+)FT", ([, feet]) => remark("density_altitude", msg("remark.density_alt", { feet: number(Number(feet)) }))),

  // Precipitação, neve, gelo e insolação
  rule("P(\\d{4}|\\/{4})", ([, digits]) => precipitation("precip_1h", "remark.precip.1h", digits)),
  rule("6(\\d{4}|\\/{4})", ([, digits]) => precipitation("precip_6h", "remark.precip.6h", digits)),
  rule("7(\\d{4}|\\/{4})", ([, digits]) => precipitation("precip_24h", "remark.precip.24h", digits)),
  rule("PP(\\d{3}|TRZ|\\/{3})", decodeRegionalPrecipitation),
  rule("SNINCR (\\d+)\\/(\\d+)", ([, hour, total]) => remark("snow", msg("remark.snincr", { hour, total }))),
  rule("4\\/(\\d{3})", ([, digits]) => remark("snow",
    msg("remark.snow_depth", { inches: number(Number(digits)), cm: number(Number(digits) * MM_PER_INCH / 10) }))),
  rule("933(\\d{3})", snowInTenths("remark.snow_water")),
  rule("931(\\d{3})", snowInTenths("remark.snowfall_6h")),
  rule("SOG (\\d+)", ([, value]) => remark("snow", msg("remark.sog", { value: number(Number(value)) }))),
  rule("I([136])(\\d{3}|\\/{3})", decodeIceAccretion),
  rule("98(\\d{3})", ([, minutes]) => remark("sunshine", msg("remark.sunshine", { minutes: number(Number(minutes)) }))),

  // Temperaturas
  rule("T([01]\\d{3})([01]\\d{3})?", ([, air, dew]) => remark("precise_temp",
    msg("remark.temp", { degrees: signedTenths(air) }), dew && msg("remark.dew", { degrees: signedTenths(dew) }))),
  rule("4([01]\\d{3})([01]\\d{3})", ([, max, min]) => remark("extreme_temp",
    msg("remark.temp.24h", { max: signedTenths(max), min: signedTenths(min) }))),
  rule("([12])([01]\\d{3})", ([, kind, value]) => remark("extreme_temp",
    msg(kind === "1" ? "remark.temp.max6h" : "remark.temp.min6h", { degrees: signedTenths(value) }))),
  rule("T([XN])(M?\\d{2}(?:\\.\\d)?)", ([, kind, value]) => remark("extreme_temp",
    msg(`remark.T${kind}`, { degrees: number(Number(value.replace("M", "-")), value.includes(".") ? 1 : 0) }))),

  // Situação dos sensores e da estação
  rule("RVRNO|PWINO|PNO|FZRANO|TSNO|SLPNO", ([code]) => remark("sensor", msg(`remark.${code}`))),
  rule(`(VISNO|CHINO)(?: (RWY ?${RWY}|${DIR}))?`, decodeSecondarySensor),
  rule(`(${MISSING_FIELDS}) (?:MISG|MSG)`, ([, field]) => remark("sensor", msg("remark.missing", { field: fieldName(field) }))),
  rule(`(${ESTIMATED_FIELDS}) (?:ESTMD|EST)`, ([, field]) => remark("sensor", msg("remark.estimated", { field: fieldName(field) }))),
  fixed("ACFT MSHP", "remark", "remark.station_status", "remark.ACFT_MSHP"),
  fixed("LAST(?: STFFD)?(?: OBS)?", "remark", "remark.station_status", "remark.LAST"),
  rule(`BIRD HAZARD(?: RWY (${RWY}(?:\\/${RWY})?))?`, ([, runway]) => remark("hazard",
    msg("remark.bird"), runway && msg("remark.for_runway", { runway }))),
  rule(`(?:(?:WIND|WND) )?(?:(?:RWY ?|THR ?|R)(${RWY})|(\\d{2,5})FT|(ARP|TDZ|MID|END))[ /]?(${WIND})`, decodeSiteWind),

  ...SHARED_RULES,
  rule(ABBREVIATIONS, ([code]) => remark("abbreviation", msg(`abbr.${code}`)))
];
