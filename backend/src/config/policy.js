export const POLICY = Object.freeze({
  // METAR é emitido de hora em hora (SPECI fora de hora): 5 min em memória e
  // 3 min + 2 min de SWR na CDN mantêm o dado atual e multiplicam os HITs da CDN.
  metarTtl: 300, metarCdnTtl: 180, metarSwr: 120,
  staleGraceMs: 300000, negativeTtl: 20, failureCooldownMs: 15000,
  providerFailureThreshold: 3, providerCooldownMs: 30000,
  maxCacheEntries: 1000, maxInFlight: 100,
  deadlineMs: 12000, noaaReserveMs: 3000, minProviderBudgetMs: 500,
  airportSearchTtl: 300, airportDetailTtl: 3600, healthTtl: 15,
  maxResponseBytes: 1024 * 1024
});
