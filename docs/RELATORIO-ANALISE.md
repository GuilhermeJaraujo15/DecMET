# DecMET: relatório de análise técnica e de hospedagem

Data: 08/12/2026 · Base analisada: `origin/main` (`902d271`), idêntica à pasta local
(exceto `database/` → `tests/database/`).

---

## 1. Resumo executivo

- **Situação atual:** `decmet.com.br` responde `HTTP 402 Payment Required` com
  `X-Vercel-Error: DEPLOYMENT_DISABLED`. É a suspensão automática do plano **Hobby** por estouro
  de cota mensal. Não é um erro do código.
- **O código das APIs não é o culpado principal.** O backend já tem cache, single-flight,
  cache negativo, circuit breaker e deadline (hardening de 15/09 e 07/10/2026). A versão suspensa
  já continha essas proteções.
- **O que consome a cota é o volume de requisições que chega à Vercel.** Há três fontes prováveis:
  1. **Robôs rastreando ~20 mil a ~44 mil URLs antigas** `/{pt-BR|en-US}/estacao/{ICAO}`, publicadas
     no sitemap da época do Render com `changefreq: hourly`.
  2. **Cada visita de página gera cerca de 11 a 13 requisições à CDN**: HTML, 4 ou 5 CSS, 2 scripts,
     até 4 módulos JS, ícone e imagem. Com cache curto (1 h), elas se repetem.
  3. **Todo autocomplete e toda consulta METAR invocam a Function.** O cache da CDN para METAR é de
     só 30 s, e o cache em memória vale por instância, o que serverless quase nunca reaproveita.
- **Trocar JavaScript por Python não resolve.** A Vercel cobra por requisição e invocação, não
  pela linguagem (seção 6).
- **Solução:** reduzir o número de requisições que chegam à Vercel com cache mais longo, menos
  arquivos por página, busca de aeródromos estática, bloqueio de robôs e WAF. Veja o plano na
  seção 8.

---

## 2. Arquitetura e disposição dos arquivos

```
DecMET/
├─ api/index.js                 → única Vercel Function; reexporta o app Express
├─ backend/
│  ├─ server.js                 → servidor local (npm start / npm run dev)
│  └─ src/
│     ├─ app.js                 → Express: CORS, /api/health, rotas, handlers de erro
│     ├─ config/policy.js       → TODOS os TTLs, limites e deadlines (fonte única)
│     ├─ controllers/           → metar.controller.js (roteamento REDEMET/NOAA + cache)
│     │                           aeroportos.controller.js (busca MySQL)
│     ├─ services/              → redemet.service.js, aviationWeather.service.js (NOAA)
│     ├─ utils/                 → http-cache, provider-guard (circuit breaker),
│     │                           request-text (HTTP com deadline), observability (logs JSON),
│     │                           query-contract (validação), flight-category
│     └─ db.js                  → pool mysql2 (2 conexões por instância, SSL Aiven)
├─ public/                      → saída estática servida pela CDN (outputDirectory)
│  ├─ index / metar / decoder / airports / about-metar / 404 .html
│  ├─ css/ (tailwind.css compilado + global, layout, tailwind-custom, apiMet)
│  ├─ js/  (ES modules sem bundler: app, apiMet, aerodromo, i18n, core/, ui/, services/, shared/)
│  └─ assets/ (DecMET.svg 317 KB, airplane-hero.jpg 80 KB)
├─ tests/                       → 52 testes node:test + base OurAirports (CSV/SQL)
├─ docs/                        → HARDENING.md, VERCEL-FIREWALL.md, este relatório
└─ vercel.json                  → build, 13 redirects, 7 rewrites, headers de cache
```

**Pontos positivos:**
- Separação clara entre camadas (rota → controller → service → util).
- Política de cache centralizada em `policy.js`.
- Contrato compartilhado front/back em `public/js/shared/api-contract.js`.
- Testes automatizados e logs sem dados sensíveis.
- Nenhum `.env` aparece no histórico do Git.

**Pontos a melhorar:**
- Frontend sem bundler: cada `import` vira uma requisição HTTP.
- 4 a 5 folhas de CSS por página.
- Ícone SVG de 317 KB, provavelmente com imagem raster embutida.
- `database/airports.csv` (12,6 MB) versionado no repositório.
- O pacote `tailwindcss` 3 compila e gera `tailwind.css`, mas o `tailwind-custom.css` (30 KB) é
  servido sem minificar.

---

## 3. Funcionalidades e fluxo de requisições

| Funcionalidade | Onde roda | Requisições ao servidor |
|---|---|---|
| Decodificador de METAR (`decoder.html`) | 100% no navegador (`core/metar-decoder.js`) | Nenhuma à API |
| Consulta METAR por ICAO (`metar.html`) | Navegador → `/api/metar/:icao` → REDEMET/NOAA | 1 invocação por consulta (se não houver HIT na CDN) |
| Busca de aeródromos (`airports.html`) | Navegador → `/api/aeroportos/sugestoes` e `/search` → MySQL Aiven | 1 invocação por prefixo digitado (≥2 letras, debounce 300 ms) + 1 por busca |
| Páginas institucionais | CDN | Só arquivos estáticos |

Não existe polling, `setInterval` nem atualização automática: toda chamada vem de uma ação do usuário.
O frontend já cancela requisições obsoletas (`AbortController`) e guarda sugestões em cache por 60 s.

---

## 4. Como as APIs REDEMET e NOAA são usadas

### Roteamento (`metar.controller.js`)
```
ICAO válido? ── não → 400
   │ sim
Cache em memória fresco (60 s)? ── sim → resposta (HIT)
   │ não
Falha/negativo recente? ── sim → stale (até 5 min) ou erro
   │ não
Requisição igual em andamento? ── sim → aguarda a mesma Promise (single-flight)
   │ não
Prefixo brasileiro (SB, SD, SI, SJ, SN, SS, SW)?
   ├─ sim → REDEMET (até 9 s) ──falha──→ NOAA (fallback, 3 s reservados)
   └─ não → NOAA direto
Deadline total 12 s (Function limitada a 15 s)
```

### REDEMET (DECEA)
- Endpoint: `GET https://api-redemet.decea.mil.br/mensagens/metar/{ICAO}?data_ini=AAAAMMDDHH&data_fim=…&page_tam=10`
- Autenticação: header `X-Api-Key` (variável `REDEMET_API_KEY`, que fica só no servidor; correto).
- Janela consultada: das últimas 6 h até +1 h. O código escolhe o reporte mais recente e remove o `=` final.
- Não há limite público documentado. Uma chave abusada pode ser bloqueada pelo DECEA.

### NOAA AviationWeather (AWC)
- Endpoint: `GET https://aviationweather.gov/api/data/metar?ids={ICAO}&format=json`
- Sem chave. **Limite oficial de 100 requisições por minuto**; quem excede é bloqueado. A AWC pede
  um User-Agent próprio, que o DecMET já envia (`DecMET/1.0`).
- A AWC também publica arquivos em massa, atualizados a cada minuto (`/data/cache/metars.cache.csv.gz`),
  recomendados no lugar de muitas consultas pequenas.
- A maioria dos METARs é emitida uma vez por hora (SPECI fora de hora). **Um cache de CDN de 30 s
  é bem mais curto do que o necessário.**

### Proteções já implementadas (corretas)
Single-flight por ICAO, cache negativo (20 s), cooldown de falha (15 s), circuit breaker
(3 falhas → 30 s aberto), limite de 100 ICAOs em voo, resposta máxima de 1 MiB e sem retry automático.
**Limitação estrutural:** como tudo isso fica em memória por instância, cada instância fria da
Function começa do zero. Só o cache da CDN é compartilhado de verdade.

---

## 5. Diagnóstico da sobrecarga

### 5.1 Limites do plano Hobby (Vercel, consultado em 08/12/2026)

| Recurso | Cota mensal Hobby |
|---|---|
| CDN Requests | 1.000.000 |
| Function Invocations | 1.000.000 |
| Fast Data Transfer | 100 GB |
| Fast Origin Transfer | 10 GB |
| Active CPU | 4 CPU-h |
| Provisioned Memory | 360 GB-h |

Quando o Hobby excede uma cota, *"em geral você terá de esperar 30 dias para voltar a usar o
recurso"*, e o domínio passa a responder 402 `DEPLOYMENT_DISABLED`, exatamente o que acontece hoje.

### 5.2 Evidências no histórico de commits

| Data | Commit | Fato relevante |
|---|---|---|
| até 13/07 | `f1f211c` | No Render: páginas SSR `/{lang}/estacao/{ICAO}` e sitemap dinâmico com **todos os ICAOs × 2 idiomas, `changefreq: hourly`** |
| 10/09 | `d51b1cb` | Migração para a Vercel. `vercel.json` com **redirect de `/metar.html?icao=…` para ele mesmo** (laço de redirect, pois a Vercel preserva a query) e rewrite **`/api/:path*` catch-all** (todo scanner `/api/wp-login`, `/api/.env` invocava a Function) |
| 15/09 | `6df284f` | Hardening: remove o laço, restringe rewrites, adiciona cache CDN |
| 07/10 | `d719735` | Hardening 2: circuit breaker, policy.js, plano de WAF (**aplicação manual, sem evidência de que foi aplicado**) |
| ~nov/2026 | — | Projeto suspenso (402) |

Contagem a partir de `airports.csv`: **10.061** aeródromos abertos com `icao_code` e **21.949** com
`icao_code` ou `gps_code` de 4 letras. O sitemap antigo, portanto, anunciava cerca de
**20 mil a 44 mil URLs "hourly"**. Buscadores e crawlers de IA (GPTBot, ClaudeBot, Bytespider, CCBot…)
continuam visitando essas URLs por meses. Na Vercel, cada visita vira um redirect 301 para
`/metar.html` e, se o robô renderiza a página, mais cerca de 12 requisições de arquivos.

### 5.3 Conta aproximada

- **CDN Requests:** 1.000.000 ÷ ~12 requisições por visita ≈ **83 mil visitas por mês** (~2.700 por dia)
  esgotam a cota, contando humanos e robôs juntos. Com dezenas de milhares de URLs legadas sendo
  rastreadas, esse número é alcançável sem nenhum usuário real.
- **Function Invocations:** um usuário que digita "guarulhos" gera até 7 invocações de sugestão
  (`GU`, `GUA`, …) + 1 de busca + 1 de METAR. Sem o WAF aplicado, scanners automáticos em `/api/*`
  somam ainda mais.
- **Fast Data Transfer:** o SVG de 317 KB + 80 KB de imagem + ~120 KB de CSS/JS ≈ 0,5 MB na primeira
  visita. É menos crítico (100 GB ≈ 200 mil primeiras visitas), mas é desperdício.

> **Limitação honesta:** sem os gráficos de uso da Vercel, que se perderam, a divisão exata entre
> robôs, usuários e scanners não pode ser comprovada. O plano abaixo ataca as três fontes, e a
> seção 8 (Fase 0) explica como medir após religar.

---

## 6. Python resolveria?

**Não.** Motivos:

1. **A cobrança não depende da linguagem.** CDN Requests e Function Invocations contam requisições.
   Uma Function em Python invocada 1 milhão de vezes custa o mesmo milhão de invocações.
2. **O que pesa (arquivos estáticos e robôs) nem passa pelo backend.** Nenhuma linguagem de servidor
   reduz requisições de CSS, JS e imagens.
3. **A espera pelas APIs é de rede, não de CPU.** O Node já faz I/O assíncrono de forma eficiente.
   Em Python a espera seria igual, e o *cold start* do runtime Python na Vercel costuma ser maior.
4. **Custo de reescrita alto:** 52 testes, contrato front/back compartilhado (o mesmo arquivo JS roda
   no navegador e no servidor) e a lógica de circuit breaker teriam de ser refeitos sem ganho de cota.
5. O decodificador de METAR roda no navegador e já não custa nada ao servidor.

Python faz sentido para **tarefas offline**, por exemplo um script que gera o índice estático de
aeródromos a partir do CSV (Fase 2). Mesmo isso pode ser feito em Node, no próprio `npm run build`.

---

## 7. Outros achados (boas práticas)

| Item | Risco | Recomendação |
|---|---|---|
| `DecMET.svg` com 317 KB, carregado em todas as páginas | Banda e LCP | Reexportar como SVG vetorial puro ou PNG/WebP pequeno (< 10 KB) |
| CSS/JS com `max-age=3600, must-revalidate` | Revalidação a cada hora = novas CDN Requests | `max-age=86400, stale-while-revalidate=604800` (ou nomes com hash + `immutable`) |
| 4 a 5 CSS + até 6 módulos JS por página | ~12 requisições por visita | Concatenar CSS e empacotar JS no build (esbuild): ~5 requisições |
| METAR na CDN por 30 s | Baixa taxa de HIT | 180–300 s + SWR. METAR é horário; poucos minutos de atraso são aceitáveis para estudo |
| Busca de aeródromos via MySQL Aiven | Uma invocação e uma conexão TLS por prefixo; dependência externa | Índice JSON estático, com busca no navegador (Fase 2) |
| `DB_SSL` ausente no `.env` local, `rejectUnauthorized: false` | Conexão sem validar certificado | Usar o CA da Aiven (`ssl: { ca }`) |
| Plano de WAF documentado, mas manual | Scanners e robôs passam livres | Aplicar antes de religar |
| `airports.csv` 12,6 MB no Git | Repositório pesado | Git LFS ou download no build |
| `vercel.json` duplica redirects de `local-static.js` | Divergência futura | Aceitável; manter os testes de rota |

---

## 8. Plano de ação priorizado

### Fase 0: religar com segurança (painel Vercel, sem código)
1. Em **Vercel → Settings → Usage**, verificar qual cota estourou e quando o ciclo reinicia. O Hobby
   volta após cerca de 30 dias. Se não voltar sozinho, abrir chamado no suporte e explicar as correções.
   Alternativa: plano Pro (US$ 20/mês, com *Spend Management* para impor um teto de gasto).
2. **Antes de religar:** em *Firewall*, ativar **Bot Protection** e o bloqueio de **AI Bots**
   (gratuitos). O tráfego bloqueado não conta como CDN Request.
3. Aplicar as 3 regras de `docs/VERCEL-FIREWALL.md` (paths desconhecidos, métodos, rate limit por IP),
   começando em *Log*.
4. Após religar, acompanhar *Observability* por 48 h: top paths, user-agents e `x-vercel-cache`.

### Fase 1: ajustes de baixo risco no código
1. `robots.txt`: `Disallow: /estacao/` e `Disallow: /*/estacao/` para os robôs pararem de pedir
   as URLs legadas. Opcionalmente, bloquear crawlers de IA por user-agent.
2. `vercel.json`: cache de CSS/JS para 1 dia + SWR de 7 dias; `assets/` para 30 dias.
3. `policy.js`: METAR na CDN 180 s + SWR 120 s, e em memória 300 s (atualizando os testes).
4. Otimizar `DecMET.svg` (317 KB → < 10 KB).

**Efeito esperado:** um usuário que volta não recarrega os estáticos, e a taxa de HIT do METAR sobe.

### Fase 2: mudança estrutural com maior ganho
5. **Busca de aeródromos 100% estática:** no `npm run build`, gerar `public/data/airports.min.json`
   (~22 mil aeródromos com ICAO; campos icao, iata, nome, cidade, país, tipo; ~400 KB compactado)
   e buscar no navegador.
   - **Zero invocações e zero MySQL** para busca e autocomplete.
   - O Aiven sai da arquitetura (menos custo, latência e pontos de falha).
6. **Empacotar o frontend** (esbuild) e concatenar o CSS: de ~12 para ~5 requisições por visita.

**Efeito esperado:** a Function passa a atender só `/api/metar/:icao`, de longe a maior economia de
invocações.

### Alternativa de hospedagem
Se a cota continuar apertada, considerar **Cloudflare Pages + Workers**. O plano gratuito não cobra
requisições estáticas e permite 100 mil requisições de Worker por dia. Isso exige portar a Function
para o formato Worker, mas a lógica é a mesma.

---

## 9. Fontes
- Vercel, Hobby Plan e limites: https://vercel.com/docs/plans/hobby · https://vercel.com/docs/limits
- Vercel WAF rate limiting: https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting
- NOAA AWC Data API: https://aviationweather.gov/data/api/
- Histórico: https://github.com/GuilhermeJaraujo15/DecMET (branches `main`, `vercel-migration`, `vercel-hardening`)
