// Monta, no idioma atual, os textos das partes produzidas por core/metar-decoder.js.
// Os modelos ficam em js/i18n.js e usam marcadores {{nome}}, preenchidos pelos `params` da mensagem.

export function translateMetarPart(part, { t, language }) {
  return {
    code: part.code,
    category: part.category,
    type: t(part.type),
    description: part.description
      .map(message => capitalize(renderMessage(message, { t, language })))
      .join(" ")
  };
}

function renderMessage({ key, params = {} }, i18n) {
  return i18n.t(key).replace(/\{\{(\w+)\}\}/g, (placeholder, name) =>
    Object.hasOwn(params, name) ? renderValue(params[name], i18n) : placeholder);
}

// Um parâmetro pode ser texto, número a formatar, lista ou outra mensagem aninhada.
function renderValue(value, i18n) {
  if (value === null || typeof value !== "object") return String(value);
  if ("number" in value) return formatNumber(value, i18n.language);
  if ("list" in value) return renderList(value, i18n);
  return renderMessage(value, i18n);
}

function formatNumber({ number, digits = 0, signed = false }, language) {
  // Sem separador de milhar: em pt-BR "1.500" poderia ser lido como decimal.
  return new Intl.NumberFormat(language, {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: false,
    signDisplay: signed ? "exceptZero" : "auto"
  }).format(number);
}

function renderList({ list, separator }, i18n) {
  const items = list.map(item => renderValue(item, i18n));
  if (separator === "space") return items.join(" ");
  if (separator === "comma" || items.length < 2) return items.join(", ");
  return `${items.slice(0, -1).join(", ")} ${i18n.t("decoded.list.and")} ${items.at(-1)}`;
}

function capitalize(text) {
  return text.charAt(0).toUpperCase() + text.slice(1);
}
