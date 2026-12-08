// Busca de aeródromos no navegador, a partir de /data/airports.json (gerado por
// scripts/build-airport-index.js). Substitui /api/aeroportos/*: zero Function Invocations.
// Reproduz o ranking das queries SQL antigas; comparação sem caixa e sem acento,
// como a collation utf8mb4_unicode_ci do MySQL.
export const AIRPORT_INDEX_URL = "/data/airports.json";
const SEARCH_LIMIT = 25;
const SUGGESTION_LIMIT = 10;

let indexPromise = null;

export function foldText(value) {
  return String(value ?? "").normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
}

export function createAirportIndex(payload) {
  const types = payload.types;
  const records = payload.airports.map(row => {
    const [id, icao, iata, name, municipality, country, type, lat, lon, elevation, keywords] = row;
    return {
      airport: {
        id: String(id), icao, icao_code: icao, display_icao: icao, ident: icao,
        iata_code: iata || null, name, municipality: municipality || null,
        iso_country: country || null, type: types[type] || "small_airport",
        latitude_deg: lat, longitude_deg: lon, elevation_ft: elevation
      },
      icao, iata, name: foldText(name), municipality: foldText(municipality), keywords: foldText(keywords),
      size: type === 0 ? 0 : type === 1 ? 1 : 2
    };
  });
  const byId = new Map(records.map(record => [record.airport.id, record.airport]));

  function rankAndSlice(matches, limit) {
    return matches
      .sort((a, b) => a.rank - b.rank || a.record.size - b.record.size ||
        a.record.airport.name.localeCompare(b.record.airport.name))
      .slice(0, limit)
      .map(match => ({ ...match.record.airport }));
  }

  return {
    size: records.length,
    // Equivale a GET /api/aeroportos/search?q=
    search(query) {
      const q = foldText(query);
      const matches = [];
      for (const record of records) {
        const rank = record.icao === q ? 1 : record.iata === q ? 2 : record.name.includes(q) ? 3
          : record.municipality.includes(q) ? 4 : record.keywords.includes(q) ? 5 : 0;
        if (rank) matches.push({ record, rank });
      }
      return rankAndSlice(matches, SEARCH_LIMIT);
    },
    // Equivale a GET /api/aeroportos/sugestoes?q=
    suggest(query) {
      const q = foldText(query);
      const matches = [];
      for (const record of records) {
        const rank = record.icao === q ? 1 : record.iata === q ? 2 : record.icao.startsWith(q) ? 3
          : record.iata && record.iata.startsWith(q) ? 4 : record.name.includes(q) ? 5
            : record.municipality.includes(q) ? 6 : 0;
        if (rank) matches.push({ record, rank });
      }
      return rankAndSlice(matches, SUGGESTION_LIMIT);
    },
    // Equivale a GET /api/aeroportos/:id
    getById(id) {
      const airport = byId.get(String(id));
      return airport ? { ...airport } : null;
    }
  };
}

// Uma única requisição por visita (e cache do navegador/CDN entre visitas).
export function loadAirportIndex(fetchImpl = globalThis.fetch) {
  if (!indexPromise) {
    indexPromise = Promise.resolve()
      .then(() => fetchImpl(AIRPORT_INDEX_URL))
      .then(response => {
        if (!response.ok) throw new Error(`Airport index error: ${response.status}`);
        return response.json();
      })
      .then(createAirportIndex)
      .catch(error => {
        indexPromise = null; // permite nova tentativa numa próxima ação do usuário
        throw error;
      });
  }
  return indexPromise;
}
