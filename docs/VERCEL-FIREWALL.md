# Firewall DecMET

Preparado em 07/10/2026. Atualizado em 14/12/2026, com as três regras personalizadas em produção.

## Situação atual (14/12/2026)

| Proteção | Estado |
|---|---|
| `decmet-api-budget`: 20 requisições por minuto por IP em `/api/` | **Ativa** (429) |
| `decmet-unknown-api`: só `/api/health` e `/api/metar/{ICAO}` | **Ativa** (403) |
| `decmet-api-methods`: só GET, HEAD e OPTIONS em `/api/` | **Ativa** (403) |
| AI Bots: crawlers de IA | **Deny** |
| AI Bots: assistentes de IA | Allow |
| Bot Protection | Log |
| Anti-DDoS da Vercel | **Ativo** (automático) |
| Attack Challenge Mode | Desligado (só para emergência) |

Teste em produção, em 14/12/2026: em 26 GETs seguidos a `/api/metar/SBGR`, os 20 primeiros
retornaram 200 e os 6 seguintes, 429. O acesso voltou depois de cerca de um minuto.

As regras de path e método passaram por Log antes do Deny: 4 chamadas legítimas não acionaram nenhuma
e 5 inválidas acionaram a regra esperada. Com Deny, as legítimas seguem 200 e as inválidas recebem 403.

> **Ao criar uma rota nova em `/api/`**, atualizar antes a regex de `decmet-unknown-api` (e
> `decmet-api-methods`, se a rota usar outro método). Sem isso, a rota responde 403 em produção,
> mesmo funcionando no servidor local.

As três regras personalizadas do plano Hobby estão em uso; uma quarta exige substituir uma delas ou o plano Pro.

Conferir o estado: `vercel firewall status` e `vercel firewall overview`.
Conferir o consumo: `vercel billing usage`. A cota do Hobby é da conta inteira, somando todos os projetos.

### Domínio `www`

O certificado de `www.decmet.com.br` expirou em 10/12/2026 porque o domínio não estava cadastrado
no projeto atual. Desde 14/12/2026 ele está no projeto `decmet`, com redirect 308 para
`decmet.com.br` e renovação automática. Não remover: o HSTS usa `includeSubDomains`, então sem
certificado válido o navegador bloqueia o `www` sem opção de ignorar o aviso.

## Antes de aplicar novas regras

No projeto correto, confirmar plano, domínios/aliases, deployment ID, SHA, branch e regras existentes.
O repositório não comprova o artefato atualmente publicado. Não publicar a árvore de trabalho por
engano: ela já continha mudanças locais antes deste hardening.

O WAF executa antes da Function. Um limitador Express não evitaria a invocação e por isso não foi
adicionado como solução para essa métrica. Rewrites restritos evitam o encaminhamento de paths
desconhecidos, mas seus 404 ainda representam tráfego na CDN. A entrada física `/api/index` ou
`/api/index.js` pode continuar acessível dependendo do artefato gerado; bloquear o acesso direto
na borda com a regra de paths desconhecidos e verificar que rewrites internos continuam funcionando.

## Proteções gerenciadas (não consomem as 3 custom rules do Hobby)

Atualizado em 08/12/2026, após a migração do projeto para a nova conta Vercel.

Project → Firewall → **Bot Management**:

1. **AI Bots** (ruleset gerenciado, todos os planos): ação **Deny**. Bloqueia na borda os crawlers
   de IA conhecidos que ignoram ou não leem o `robots.txt`. Tráfego negado não conta como CDN Request.
   O `robots.txt` continua como camada educada para quem o respeita.
2. **Bot Protection** (ruleset gerenciado): começar em **Log** por 24–48 h. Se os logs mostrarem
   só scrapers/scripts, passar para **Challenge**. Navegadores reais passam sem perceber; monitores
   de uptime e clientes `curl` legítimos seriam desafiados — conferir antes.
3. **Attack Challenge Mode**: NÃO deixar ligado. É o botão de emergência: ligar só durante um pico
   anormal em Usage/Observability e desligar quando passar. Desafia todo visitante não verificado.

Buscadores verificados (Googlebot, Bingbot) não são afetados pelos rulesets acima.

## Headers de segurança (vercel.json, desde 08/12/2026)

Todas as respostas recebem HSTS, `nosniff`, `Referrer-Policy`, `X-Frame-Options: DENY`,
`Permissions-Policy` e uma CSP **apenas** com `frame-ancestors`/`base-uri`/`object-src`.
A CSP não restringe scripts de propósito: o Google Analytics e scripts inline seguem funcionando.
Endurecer `script-src` exige primeiro uma CSP em modo Report-Only e revisão das páginas.

## Regras personalizadas

Abrir Project → Firewall → Configure → New Rule. Usar o campo Request Path (sem query string).
Começar com **Log**, comparar clientes legítimos, revisar mudanças e só então publicar a ação de
bloqueio/rate limit. Publicar é uma operação manual que exige autorização do responsável.

### Perfil Hobby: no máximo três regras, uma de rate limiting

1. **decmet-unknown-api** (ativa desde 14/12/2026)
   - IF Request Path starts with `/api/` AND Request Path does NOT match:
     `^/api/(health|metar/[A-Za-z]{4})/?$`  (desde 08/12/2026 a busca de aeródromos é estática: `/data/airports.json`)
   - THEN **Deny**. Usa o campo *Raw Path* (antes do rewrite), para não bloquear o destino interno `/api/index.js`.
   - Inclui `/api/wp-admin`, `/api/login`, `/api/random`, `/api/.env` e entrada física da Function.
   - Usar negação do operador Matches no construtor. Se a UI do plano não oferecer regex,
     o rewrite restrito já evita encaminhamento dos paths desconhecidos; usar condições de
     paths exatos para scanners observados, sem prometer a mesma cobertura do predicado acima.
2. **decmet-api-methods** (ativa desde 14/12/2026)
   - IF Request Path starts with `/api/` AND Request Method is NOT IN `GET, HEAD, OPTIONS`.
   - THEN **Deny**. Nenhuma API atual usa POST, PUT ou DELETE.
3. **decmet-api-budget** (ativa desde 14/12/2026)
   - IF Request Path starts with `/api/`.
   - THEN Rate Limit; estratégia Fixed Window; janela **60 segundos**; limite **20**;
     counting key **IP**; ação excedente **Default 429**.
   - É um teto agregado por IP/região, não por URL completa. Não incluir query string ou ICAO
     na chave: um scraper poderia trocá-los para reiniciar o contador.

**Por que 20/min:** a cota do Hobby é de 1 milhão de invocações por mês. Um único IP mantendo 60/min
faria 2,6 milhões em 30 dias; a 20/min, faz no máximo 864 mil por região. Desde 08/12/2026 o autocomplete
não chama a API (roda sobre /data/airports.json); restam só consultas METAR manuais, sem polling, e
uma pessoa raramente passa de 10 por minuto.

**Redes compartilhadas:** escola, empresa ou rede móvel pode concentrar muitas pessoas no mesmo IP.
Antes de uma apresentação em sala, considerar aumentar o limite temporariamente e voltar a 20 depois.

**O que o usuário vê:** o 429 do firewall chega em texto puro, não em JSON. `public/js/apiMet.js`
reconhece esse caso e mostra `metar.error.rateLimited` (aguardar cerca de um minuto). O 429 da NOAA ou
da REDEMET vem em JSON pela API e continua com a mensagem genérica.

Log não impede consumo. Não usar Challenge indiscriminadamente nas APIs JSON: fetch pode receber HTML.

### Perfil Pro, se o plano e a quantidade de regras permitirem

Substituir o limite agregado por grupos mutuamente exclusivos, mantendo regras de path/método:

| Grupo de path | Limite inicial por IP / 60 s | Justificativa |
|---|---:|---|
| `/api/metar/…` | 20 | Consulta manual, sem polling; várias pessoas por NAT |
| `/api/health` | 10 | Monitores devem preferir intervalo de 60 s ou mais |

Também começar pelo Log. IP é preferível a JA4 como chave inicial: clientes distintos podem
compartilhar fingerprint. Não bloquear países ou User-Agents sem evidência. Não criar bypass
amplo para monitores; um bypass pode eliminar outras proteções.

## Disponibilidade e limites consultados

A documentação atual informa uma regra de rate limiting e três custom rules no Hobby; Pro tem
40 regras de rate limiting. Fixed Window existe em todos os planos; Token Bucket é Enterprise.
Contadores são regionais: um emissor distribuído pode exceder o teto agregado global imaginado.
Verificar os limites efetivos no dashboard antes de aplicar e considerar regras já existentes.
[WAF Rate Limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting).

Tráfego mitigado por deny/challenge/rate limit não incorre em CDN Requests/FDT segundo a página
atual de uso; tráfego permitido e desafios resolvidos têm contagem normal. Rate limiting também
tem sua própria franquia/cobrança. Não estimar economia somente pela quantidade de bloqueios.
[Uso e preços do WAF](https://vercel.com/docs/vercel-firewall/vercel-waf/usage-and-pricing).

## Verificação após publicação autorizada em preview

1. Registrar deployment ID/SHA e conferir `public` como output e somente `api/index.js` como Function.
2. Fazer poucos GETs sequenciais ao MESMO endpoint, mesma query, Origin e região; inspecionar
   `x-vercel-cache` e `Age`. DevTools com Disable cache/Pragma no-cache pode forçar revalidação.
3. METAR: primeira chamada deve ser MISS; seguintes podem ser HIT; expiração admite STALE/SWR.
   `Vercel-CDN-Cache-Control` é consumido pela plataforma e pode não aparecer na resposta pública.
4. Testar health, busca/sugestões, detalhe e 404 negativo meteorológico. Não usar loops contra provedores.
5. `/api/random`, `/api/wp-admin`, `/api/.env`, `/api/aeroportos/login`: 404 de borda ou bloqueio WAF,
   sem log `api_response`. Confirmar também que `/api/index` e `/api/index.js` diretos estão bloqueados.
6. `/metar.html` e `/metar.html?icao=SBGR`: 200, nenhum Location. URLs antigas podem ter um redirect,
   cujo destino deve ser 200. Não reintroduzir canonicalização por redirect da query `icao`.
7. Verificar todas as APIs reais após ativar a regra de paths: ela deve inspecionar o path original,
   não bloquear o destino interno `/api/index.js` do rewrite.
8. Exportar por janela: CDN requests/status/path; Function Invocations; `api_response` por rota/cache;
   `provider_call` por provedor/status; `database_query` e erros; WAF mitigados/permitidos e IP/ASN.
9. Ao desativar uma regra problemática, preservar evidências. Não desligar todas as proteções em conjunto.

## Limites remanescentes

O Express não pode normalizar a chave de uma requisição ANTES da consulta ao cache da CDN.
Host, path, query, variantes de codificação e Vary (inclusive Origin do CORS) ainda podem fragmentá-la.
Frontend usa ICAO/termos normalizados e somente `q`; backend rejeita provider, campos desconhecidos,
arrays, objetos e `q` junto com `search`, sem redirect. Os aliases documentados continuam válidos.
Um 400 no Express já custou uma invocação: regras da borda continuam necessárias.

Caches, circuit breaker e single-flight do Node são por instância; não são cotas globais. Sem WAF,
milhões de requests externos ainda podem gerar consumo, mesmo com as amplificações internas removidas.
