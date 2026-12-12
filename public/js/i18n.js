(function () {
  const STORAGE_KEY = "decmet.language";
  const DEFAULT_LANGUAGE = "pt-BR";
  const SUPPORTED_LANGUAGES = ["pt-BR", "en-US"];

  const translations = {
    "pt-BR": {
      "common.language.label": "Idioma",
      "common.language.pt": "PT",
      "common.language.en": "EN",
      "nav.main": "Navegação principal",
      "nav.home": "Início",
      "nav.whatIsMetar": "METAR?",
      "nav.airports": "Aeródromos",
      "nav.metarQuery": "Consulta",
      "nav.decoder": "Decodificador",
      "home.title":
        "DecMET | Decodificador METAR, Consulta METAR e Códigos ICAO",
      "home.hero.eyebrow": "Portal meteorológico aeronáutico",
      "home.hero.heading":
        "DecMET: Decodificação de METAR de maneira clara, leve e operacional.",
      "home.hero.subtitle": "Decodificação METAR clara, leve e operacional.",
      "home.hero.body":
        "O DecMET organiza o reporte bruto em partes identificadas e descrições legíveis para apoiar consultas rápidas.",
      "home.hero.cta": "Decodificar METAR",
      "home.hero.metarCta": "Consultar METAR",
      "home.orientation.eyebrow": "ORIENTAÇÃO DO SISTEMA",
      "home.orientation.heading": "Como o DecMET ajuda na leitura do reporte",
      "home.step1.title": "1. Cole o METAR",
      "home.step1.body":
        "Use a página Decodificador para inserir o reporte bruto exatamente como recebido.",
      "home.step2.title": "2. Confira as partes",
      "home.step2.body":
        "O sistema separa o código em grupos de vento, visibilidade, tempo, nuvens, temperatura e pressão.",
      "home.step3.title": "3. Leia a tradução",
      "home.step3.body":
        "Cada grupo recebe uma descrição em linguagem direta para estudo e consulta operacional.",
      "home.step4.title": "4. Revise alertas",
      "home.step4.body":
        "Tokens desconhecidos ou suspeitos são destacados para revisão manual do reporte.",
      "home.recommended.title": "Uso recomendado",
      "home.recommended.body":
        "Siga o fluxo ideal do sistema em três passos e use cada página no seu propósito:",
      "home.recommended.flow":
        "DecMET\n├─ Aeródromos\n│  └─ Busque o nome do aeródromo e copie/registre o código ICAO.\n├─ Consulta METAR\n│  └─ Use a página para obter o METAR mais recente via NOAA (National Oceanic and Atmospheric Administration) ou da REDEMET (Rede de Meteorologia do Comando da Aeronáutica). \n└─ Decodificador\n   ├─ Cole o METAR bruto recebido;\n   ├─ Verifique vento, visibilidade, nuvens, temperatura, pressão e tendências;\n   └─ Revise alertas e tokens não reconhecidos para validação final.",
      "about.title":
        "O que é METAR? Guia de Leitura e Interpretação | DecMET",
      "about.hero.eyebrow": "Guia educacional",
      "about.hero.heading":
        "O que é METAR e como interpretar reportes aeronáuticos",
      "about.hero.subtitle":
        "Conheça a estrutura dos reportes meteorológicos aeronáuticos",
      "about.hero.body":
        "Use esta página para compreender os principais grupos de informação presentes em um METAR, como vento, visibilidade, tempo significativo, nuvens, temperatura e pressão. Após entender a estrutura, você estará preparado para usar as ferramentas de consulta e decodificação.",
      "about.quick.eyebrow": "REFERÊNCIA RÁPIDA",
      "about.quick.heading": "O que é METAR?",
      "about.quick.body":
        "METAR é um reporte meteorológico padronizado usado na aviação para informar condições observadas em aeródromos. Ele agrupa dados como vento, visibilidade, tempo presente, nuvens, temperatura, ponto de orvalho e pressão.",
      "about.tree.eyebrow": "ÁRVORE DE CONHECIMENTO METAR",
      "about.tree.heading":
        "Entenda cada fatia do reporte meteorológico aeronáutico com este exemplo a seguir:",
      "about.tree.exampleLabel": "Exemplo METAR interativo",
      "about.tree.selected": "Segmento selecionado",
      "about.tree.note": "Nota técnica",
      "about.tree.grouped": "Árvore agrupada",
      "about.tree.identification": "Identificação",
      "about.tree.wind": "Condições de vento",
      "about.tree.visibility": "Visibilidade",
      "about.tree.weather": "Tempo presente",
      "about.tree.clouds": "Nuvens / visibilidade vertical",
      "about.tree.temperaturePressure": "Temperatura e pressão",
      "about.knowledge.METAR.category": "Tipo de relatório",
      "about.knowledge.METAR.explanation":
        "Relatório meteorológico regular de aeródromo.",
      "about.knowledge.METAR.note":
        "Indica que o reporte segue o formato padronizado METAR.",
      "about.knowledge.SBGR.category": "Identificador da estação",
      "about.knowledge.SBGR.explanation":
        "Código ICAO do Aeroporto de Guarulhos.",
      "about.knowledge.SBGR.note":
        "O primeiro identificador de quatro letras aponta a estação meteorológica ou aeródromo.",
      "about.knowledge.252100Z.category": "Data e hora do reporte",
      "about.knowledge.252100Z.explanation": "Dia 25, às 21:00 UTC.",
      "about.knowledge.252100Z.note":
        "O sufixo Z indica horário Zulu, equivalente ao UTC.",
      "about.knowledge.09003KT.category": "Vento",
      "about.knowledge.09003KT.explanation":
        "Vento vindo de 090° com velocidade de 3 nós.",
      "about.knowledge.09003KT.note":
        "Os três primeiros dígitos indicam a direção e os seguintes indicam a velocidade.",
      "about.knowledge.0500.category": "Visibilidade predominante",
      "about.knowledge.0500.explanation":
        "Visibilidade horizontal de 500 metros.",
      "about.knowledge.0500.note":
        "Valores de quatro dígitos, em METAR internacional, normalmente indicam metros.",
      "about.knowledge.0200N.category": "Visibilidade direcional",
      "about.knowledge.0200N.explanation":
        "Visibilidade de 200 metros na direção norte.",
      "about.knowledge.0200N.note":
        "A letra final informa o setor direcional associado à visibilidade.",
      "about.knowledge.FG.category": "Tempo presente",
      "about.knowledge.FG.explanation": "Nevoeiro.",
      "about.knowledge.FG.note":
        "FG identifica fog, usado quando há redução importante de visibilidade.",
      "about.knowledge.VV002.category": "Visibilidade vertical",
      "about.knowledge.VV002.explanation": "Visibilidade vertical de 200 pés.",
      "about.knowledge.VV002.note":
        "VV seguido de três dígitos representa centenas de pés.",
      "about.knowledge.12/12.category": "Temperatura / ponto de orvalho",
      "about.knowledge.12/12.explanation":
        "Temperatura de 12°C e ponto de orvalho de 12°C.",
      "about.knowledge.12/12.note":
        "Quando os valores se igualam, o ar está saturado ou muito próximo disso.",
      "about.knowledge.Q1016.category": "Pressão atmosférica",
      "about.knowledge.Q1016.explanation": "QNH de 1016 hPa.",
      "about.knowledge.Q1016.note":
        "O prefixo Q informa pressão em hectopascais.",
      "airports.title":
        "Buscar Código ICAO de Aeródromos | DecMET",
      "airports.hero.eyebrow": "Consulta de dados de aeródromos",
      "airports.hero.heading": "Buscar código ICAO e informações de aeródromos",
      "airports.hero.subtitle": "Pesquise aeródromos, aeroportos e helipontos",
      "airports.hero.body":
        "Digite nome, cidade, país, código ICAO ou IATA para encontrar o aeródromo desejado. O código ICAO é o identificador usado nas consultas meteorológicas. Localize o código certo antes de consultar o METAR.",
      "airports.search.title": "Pesquisar",
      "airports.search.label": "Termo de busca",
      "airports.search.placeholder":
        "Digite o nome do aeroporto, cidade, país, IATA ou código ICAO",
      "airports.search.button": "Buscar aeródromo",
      "airports.panel.eyebrow": "Consulta de aeródromos",
      "airports.panel.heading":
        "Localize o código ICAO de aeroportos e aeródromos",
      "airports.panel.body":
        "Use esta seção para encontrar o código ICAO necessário para futuras consultas METAR no DecMET. A base de aeródromos está estruturada a partir dos dados abertos da OurAirports.",
      "airports.state.loading": "Buscando aeródromos...",
      "airports.state.empty": "Digite um termo para iniciar a busca.",
      "airports.state.noResults":
        "Nenhum aeródromo encontrado para essa pesquisa.",
      "airports.state.error":
        "Não foi possível consultar a base de aeródromos no momento.",
      "airports.demo": "Demonstração",
      "airports.type.airplane": "Aeródromo de avião",
      "airports.type.heliport": "Heliponto",
      "airports.type.seaplane": "Hidrobase",
      "airports.type.balloonport": "Área de balonismo",
      "airports.type.closed": "Aeródromo fechado",
      "airports.type.airport": "Aeródromo",
      "airports.label.icao": "Código ICAO",
      "airports.label.icaoUnavailable": "Código ICAO não disponível",
      "airports.copy.button": "Copiar ICAO",
      "airports.copy.copied": "Copiado",
      "airports.copy.aria": "Copiar código ICAO",
      "airports.label.iata": "IATA",
      "airports.label.location": "Localização",
      "airports.label.coordinatesAltitude": "Coordenadas & Altitude",
      "airports.value.notInformed": "Não informado",
      "airports.error.identifySelected":
        "Não foi possível identificar o aeródromo selecionado.",
      "airports.error.loadSelected":
        "Não foi possível carregar o aeródromo selecionado.",
      "metar.title": "Consulta METAR em Tempo Real por ICAO | DecMET",
      "metar.hero.eyebrow": "Inspeção meteorológica",
      "metar.hero.heading":
        "Consultar METAR em tempo real com dados NOAA/REDEMET",
      "metar.hero.subtitle": "Entrada operacional preparada para integração.",
      "metar.hero.body":
        "Informe um código ICAO para consultar o METAR mais recente.",
      "metar.query.eyebrow": "Consulta operacional",
      "metar.query.heading": "Consulta METAR em tempo real",
      "metar.query.body":
        "Digite o código ICAO de quatro letras do aeródromo selecionado. A consulta retorna o METAR bruto mais recente.",
      "metar.query.label": "Código ICAO",
      "metar.query.placeholder": "Ex: SBGR",
      "metar.query.button": "Consultar METAR",
      "metar.query.help": "Use apenas quatro letras, como SBGR, SBBR ou SBSP.",
      "metar.state.empty.label": "Aguardando entrada",
      "metar.state.empty.body":
        "Informe um código ICAO para preparar a consulta METAR.",
      "metar.state.loading.label": "Consultando METAR",
      "metar.state.loading.body": "Buscando o METAR mais recente.",
      "metar.state.error.label": "Entrada inválida",
      "metar.state.result.label": "METAR recebido",
      "metar.state.result.body":
        "O METAR bruto foi retornado, e está pronto para cópia ou leitura manual.",
      "metar.result.rawTitle": "METAR bruto",
      "metar.result.copy": "Copiar METAR",
      "metar.result.empty": "Aguardando Consulta...",
      "metar.result.noaaTitle": "Dados estruturados via NOAA/REDEMET",
      "metar.result.station": "estação/ICAO",
      "metar.result.reportTime": "hora do reporte",
      "metar.result.source": "fonte",
      "metar.result.flightCategory": "categoria de voo",
      "metar.result.defaultTime": "--:-- UTC",
      "metar.result.defaultSource": "...",
      "metar.manual.title": "Decodificação manual",
      "metar.manual.body":
        "METAR recebido? Copie o código bruto e abra o Decodificador para interpretar a mensagem manualmente.",
      "metar.manual.link": "Abrir Decodificador",
      "metar.notes.title": "Notas operacionais",
      "metar.error.invalidIcao":
        "Digite exatamente quatro letras para o código ICAO.",
      "metar.error.noRecent":
        "Nenhum METAR recente foi encontrado para este código ICAO.",
      "metar.error.generic": "Não foi possível consultar o METAR no momento.",
      "metar.error.connection":
        "Não foi possível conectar-se com nosso Servidor. Verifique se o servidor está em execução.",
      "metar.error.noRaw":
        "O Servidor não retornou um METAR bruto para este código ICAO.",
      "metar.loading": "Consultando...",
      "metar.copy.copied": "Copiado",
      "metar.copy.select": "Selecione e copie",
      "decoder.title": "Decodificador METAR Online | Tradução e Interpretação | DecMET",
      "decoder.hero.eyebrow": "Ferramenta interceptadora",
      "decoder.hero.heading": "Decodificar METAR online",
      "decoder.hero.subtitle":
        "Cole um reporte METAR bruto e visualize sua interpretação",
      "decoder.hero.body":
        "Use esta página para transformar grupos meteorológicos em descrições legíveis, facilitando o estudo e a consulta rápida das condições reportadas. Cole o METAR exatamente como recebido, e o sistema separará os componentes técnicos em uma apresentação operacional.",
      "decoder.input.eyebrow": "ENTRADA METAR",
      "decoder.input.heading": "Decodificador operacional",
      "decoder.input.form": "FORM-METAR-01",
      "decoder.input.label": "Insira o METAR bruto",
      "decoder.input.placeholder":
        "METAR SBGR 252100Z 09003KT 0500 0200N FG VV002 12/12 Q1016",
      "decoder.input.decode": "Decodificar",
      "decoder.input.clear": "Limpar",
      "decoder.raw.title": "METAR RECEBIDO",
      "decoder.tokens.title": "PARTES IDENTIFICADAS",
      "decoder.decoded.title": "METAR DECODIFICADO",
      "decoder.decoded.table": "Tabela técnica",
      "decoder.table.code": "Código",
      "decoder.table.type": "Tipo",
      "decoder.table.decoding": "Decodificação",
      "decoder.part": "Parte",
      "meta.title.home":
        "DecMET | Decodificador METAR, Consulta METAR e Códigos ICAO",
      "meta.description.home":
        "Consulte METAR por ICAO, decodifique reportes meteorológicos aeronáuticos e pesquise códigos ICAO de aeródromos no DecMET.",
      "meta.title.decoder":
        "Decodificador METAR Online | Tradução e Interpretação | DecMET",
      "meta.description.decoder":
        "Cole um reporte METAR bruto e veja a interpretação de vento, visibilidade, nuvens, temperatura, pressão e demais grupos meteorológicos.",
      "meta.title.aerodromo": "Buscar Código ICAO de Aeródromos | DecMET",
      "meta.description.aerodromo":
        "Pesquise aeródromos por ICAO, IATA, nome ou localização e encontre o código correto antes de consultar METAR no DecMET.",
      "meta.title.metar": "Consulta METAR em Tempo Real por ICAO | DecMET",
      "meta.description.metar":
        "Consulte o METAR mais recente por código ICAO com roteamento via REDEMET para códigos iniciados por S e NOAA para demais códigos, quando disponível.",
      "meta.title.about":
        "O que é METAR? Guia de Leitura e Interpretação | DecMET",
      "meta.description.about":
        "Entenda o que é METAR, como ler seus grupos principais e como interpretar vento, visibilidade, fenômenos, nuvens, temperatura e pressão.",
      "metar.dynamic.title":
        "METAR {{icao}} - {{stationName}} | Decodificado em Tempo Real",
      "metar.dynamic.description":
        "Confira o METAR mais recente de {{icao}} ({{stationName}}): vento {{wind}}, visibilidade {{visibility}}, temperatura {{temp}}.",
      "airport.dynamic.title":
        "Aeródromo {{icao}} - {{name}} | Código ICAO e Informações",
      "airport.dynamic.description":
        "Informações completas do aeródromo {{name}} ({{icao}}): localização, coordenadas, altitude e tipo de operação.",

      "home.tools.title":
        "Ferramenta de aviação para METAR, ICAO e meteorologia aeronáutica",
      "home.tools.decoding.title": "Decodificar METAR",
      "home.tools.decoding.body":
        "O DecMET interpreta grupos de vento, visibilidade, tempo presente, nuvens, temperatura, ponto de orvalho e pressão, ajudando pilotos, alunos e entusiastas a entenderem o reporte bruto.",
      "home.tools.decoding.link": "Abrir decodificador METAR",
      "home.tools.icao.title": "Buscar ICAO",
      "home.tools.icao.body":
        "A busca de aeródromos facilita encontrar o código ICAO correto antes da consulta METAR, reduzindo erros de identificação de estação ou aeroporto.",
      "home.tools.icao.link": "Pesquisar códigos ICAO",
      "home.tools.metar.title": "Consultar METAR",
      "home.tools.metar.body":
        "A consulta em tempo real centraliza o METAR bruto retornado por uma das Fontes Oficiais, e prepara a mensagem para leitura manual ou decodificação no próprio sistema.",
      "home.tools.metar.link": "Consultar METAR por ICAO",

      "about.practice.title": "Como interpretar um METAR na prática",
      "about.practice.readByGroups.title":
        "Leia por grupos, não por palavras soltas",
      "about.practice.readByGroups.body":
        "Um METAR é organizado em blocos padronizados. Identifique primeiro a estação ICAO, depois data e hora, vento, visibilidade, fenômenos meteorológicos, nuvens, temperatura, ponto de orvalho e pressão.",
      "about.practice.observe.title":
        "Observe os elementos que afetam a operação",
      "about.practice.observe.body":
        "Vento forte ou com rajadas, visibilidade reduzida, nevoeiro, trovoada, teto baixo e variação de pressão são sinais importantes para a leitura aeronáutica do tempo observado.",
      "about.practice.useDecMET.title": "Use o DecMET como apoio de estudo",
      "about.practice.useDecMET.body":
        "Depois de entender a estrutura, utilize a consulta METAR para obter um reporte recente e o decodificador para comparar o código bruto com a interpretação em linguagem direta. Para operações reais, confirme sempre as informações em fontes oficiais.",
      "about.practice.metarLink": "Consultar METAR por ICAO",
      "about.practice.decoderLink": "Abrir decodificador METAR",

      "airports.howto.title": "Como buscar código ICAO de aeródromos",
      "airports.howto.search.title": "Pesquise por nome, cidade, ICAO ou IATA",
      "airports.howto.search.body":
        "A busca aceita diferentes termos para localizar aeroportos, helipontos e aeródromos. O código ICAO de quatro letras é o identificador usado para consultar METAR.",
      "airports.howto.confirm.title": "Confirme o aeródromo antes da consulta",
      "airports.howto.confirm.body":
        "Muitos aeródromos possuem nomes parecidos ou códigos regionais. Verifique localização, país, IATA e coordenadas antes de usar o ICAO na consulta METAR.",
      "airports.howto.metarLink": "Consultar METAR por ICAO",

      "metar.howto.title": "Consulta METAR em tempo real com dados oficiais.",
      "metar.howto.icao.title": "Informe o ICAO correto",
      "metar.howto.icao.body":
        "A consulta METAR depende do código ICAO de quatro letras da estação. Use a página de aeródromos para confirmar o identificador antes de buscar o reporte.",
      "metar.howto.airportsLink": "Pesquisar código ICAO",
      "metar.howto.read.title": "Leia o METAR bruto",
      "metar.howto.read.body":
        "O retorno preserva a mensagem meteorológica original, permitindo copiar o METAR para análise, treinamento ou decodificação dentro do DecMET.",
      "metar.howto.source.title": "Entenda a fonte dos dados",
      "metar.howto.source.body":
        "O DecMET consulta códigos ICAO iniciados por S via REDEMET, com fallback quando necessário, e usa NOAA AviationWeather para os demais códigos.",

      "decoder.howto.title": "Como decodificar METAR online com o DecMET",
      "decoder.howto.step1.title": "1. Cole o reporte bruto",
      "decoder.howto.step1.body":
        "Insira o METAR exatamente como recebido, incluindo o tipo de reporte, código ICAO, horário UTC e os grupos meteorológicos.",
      "decoder.howto.metarLink": "Consultar METAR por ICAO",
      "decoder.howto.step2.title": "2. Revise cada grupo",
      "decoder.howto.step2.body":
        "A ferramenta identifica vento, visibilidade, alcance visual de pista, nuvens, temperatura, ponto de orvalho, QNH e tendências.",
      "decoder.howto.step3.title": "3. Compare com a operação",
      "decoder.howto.step3.body":
        "Use a tradução do METAR para leitura rápida, treinamento e conferência, todavia, visando uma análise mais acurada manualmente.",
      "decoder.error.empty": "Digite um METAR antes de decodificar.",
      "decoder.error.unexpected": "Não foi possível decodificar este METAR.",
      "decoder.error.notText": "O METAR precisa ser enviado em formato de texto.",

      // Decodificador: tipos de grupo
      "decoded.type.report_type": "Tipo de relatório",
      "decoded.type.modifier": "Modificador",
      "decoded.type.correction": "Correção",
      "decoded.type.missing_report": "Relatório indisponível",
      "decoded.type.station": "Identificador da estação",
      "decoded.type.date_time": "Data e hora do reporte",
      "decoded.type.wind": "Vento",
      "decoded.type.wind_variation": "Variação da direção do vento",
      "decoded.type.wind_shear": "Cortante do vento (windshear)",
      "decoded.type.cavok": "CAVOK",
      "decoded.type.visibility": "Visibilidade",
      "decoded.type.visibility_sm": "Visibilidade em milhas terrestres",
      "decoded.type.directional_visibility": "Visibilidade mínima por setor",
      "decoded.type.rvr": "Alcance visual na pista (RVR)",
      "decoded.type.weather": "Tempo presente",
      "decoded.type.recent_weather": "Tempo recente",
      "decoded.type.clouds": "Nuvens",
      "decoded.type.sky_condition": "Condição do céu",
      "decoded.type.vertical_visibility": "Visibilidade vertical",
      "decoded.type.temperature": "Temperatura / Ponto de orvalho",
      "decoded.type.pressure": "Pressão atmosférica (QNH)",
      "decoded.type.altimeter": "Ajuste de altímetro",
      "decoded.type.sea_state": "Temperatura e estado do mar",
      "decoded.type.runway_state": "Estado da pista",
      "decoded.type.color_state": "Código de cores militar",
      "decoded.type.trend": "Tendência",
      "decoded.type.trend_temporary": "Tendência temporária",
      "decoded.type.trend_gradual": "Tendência de mudança",
      "decoded.type.trend_nsw": "Tendência - fim do tempo significativo",
      "decoded.type.trend_probability": "Probabilidade da tendência",
      "decoded.type.trend_from": "Tendência - a partir de",
      "decoded.type.trend_until": "Tendência - até",
      "decoded.type.trend_at": "Tendência - horário exato",
      "decoded.type.remarks_start": "Início das observações",
      "decoded.type.missing_data": "Dado ausente",
      "decoded.type.possible_typo": "Possível erro de codificação",
      "decoded.type.unknown": "Não identificado",
      "decoded.type.remark.automatic": "Observação - estação automática",
      "decoded.type.remark.tornadic": "Observação - tornado ou nuvem funil",
      "decoded.type.remark.peak_wind": "Observação - vento de pico",
      "decoded.type.remark.wind_shift": "Observação - mudança do vento",
      "decoded.type.remark.site_wind": "Observação - vento em outro ponto",
      "decoded.type.remark.visibility": "Observação - visibilidade",
      "decoded.type.remark.ceiling": "Observação - teto",
      "decoded.type.remark.lightning": "Observação - raios",
      "decoded.type.remark.significant_cloud": "Observação - fenômeno ou nuvem significativa",
      "decoded.type.remark.begin_end": "Observação - início/fim de fenômeno",
      "decoded.type.remark.hail": "Observação - granizo",
      "decoded.type.remark.obscuration": "Observação - obscurecimento",
      "decoded.type.remark.variable_sky": "Observação - céu variável",
      "decoded.type.remark.cloud_types": "Observação - tipos de nuvem",
      "decoded.type.remark.pressure_tendency": "Observação - tendência da pressão",
      "decoded.type.remark.slp": "Observação - pressão ao nível do mar",
      "decoded.type.remark.station_pressure": "Observação - pressão no aeródromo",
      "decoded.type.remark.density_altitude": "Observação - altitude densidade",
      "decoded.type.remark.precip_1h": "Observação - precipitação horária",
      "decoded.type.remark.precip_6h": "Observação - precipitação 3/6 h",
      "decoded.type.remark.precip_24h": "Observação - precipitação 24 h",
      "decoded.type.remark.precip_regional": "Observação - precipitação",
      "decoded.type.remark.snow": "Observação - neve",
      "decoded.type.remark.icing": "Observação - acúmulo de gelo",
      "decoded.type.remark.sunshine": "Observação - insolação",
      "decoded.type.remark.precise_temp": "Observação - temperatura precisa",
      "decoded.type.remark.extreme_temp": "Observação - temperatura máxima/mínima",
      "decoded.type.remark.sensor": "Observação - situação dos sensores",
      "decoded.type.remark.station_status": "Observação - situação da estação",
      "decoded.type.remark.maintenance": "Observação - manutenção",
      "decoded.type.remark.hazard": "Observação - perigo operacional",
      "decoded.type.remark.abbreviation": "Observação - abreviatura",
      "decoded.type.remark.other": "Observação complementar",

      // Decodificador: peças reutilizáveis
      "decoded.sentence": "{{text}}.",
      "decoded.list.and": "e",
      "decoded.qty.more": "mais de {{value}}",
      "decoded.qty.less": "menos de {{value}}",
      "decoded.qty.unknown": "não informado",
      "decoded.unit.kt": "nós",
      "decoded.unit.mps": "metros por segundo",
      "decoded.unit.kmh": "quilômetros por hora",
      "decoded.unit.m": "metros",
      "decoded.unit.ft": "pés",
      "decoded.time.full": "às {{hour}}:{{minute}} UTC",
      "decoded.time.minute": "no minuto {{minute}} da hora",

      // Decodificador: identificação
      "decoded.report.METAR": "Relatório meteorológico regular de aeródromo.",
      "decoded.report.SPECI": "Relatório meteorológico especial, emitido fora do horário regular por mudança significativa nas condições.",
      "decoded.auto": "Relatório gerado por estação automática, sem intervenção humana.",
      "decoded.correction": "Relatório corrigido, substitui um informe anterior.",
      "decoded.nil": "METAR não disponível para esta estação no horário informado.",
      "decoded.station": "Código ICAO da estação meteorológica ou aeródromo: {{icao}}.",
      "decoded.date_time": "Observação feita no dia {{day}}, às {{hour}}:{{minute}} UTC.",
      "decoded.date_time.invalid": "Data ou hora inválida: o grupo deve trazer dia (01 a 31), hora (00 a 23) e minuto (00 a 59). Confira o reporte original.",
      "decoded.remarks_start": "A partir deste ponto, o METAR traz observações complementares de uso nacional, que variam conforme o país.",
      "decoded.missing_data": "Dado ausente neste grupo (M = missing).",
      "decoded.unknown": "Esta parte não segue um padrão METAR conhecido. Pode ser um erro de digitação no reporte original.",
      "decoded.typo.vv": "O grupo {{code}} não corresponde ao padrão METAR. Talvez o código esperado fosse {{suggestion}} (visibilidade vertical).",

      // Decodificador: vento
      "decoded.wind": "Vento {{direction}}, com velocidade de {{speed}} {{unit}}.",
      "decoded.wind.direction": "de direção {{degrees}}°",
      "decoded.wind.variable": "de direção variável",
      "decoded.wind.direction.missing": "de direção não informada",
      "decoded.wind.gust": "Rajadas de {{speed}} {{unit}}.",
      "decoded.wind.calm": "Vento calmo (menos de 1 nó).",
      "decoded.wind.missing": "Vento não informado ou indisponível.",
      "decoded.wind.estimated": "Valor estimado.",
      "decoded.wind.invalid": "Direção do vento inválida (acima de 360°). Confira o reporte original.",
      "decoded.wind.variation": "Direção do vento variando entre {{from}}° e {{to}}°.",
      "decoded.wind_shear.all": "Cortante do vento em todas as pistas.",
      "decoded.wind_shear.runway": "Cortante do vento na pista {{runways}}.",
      "decoded.wind_shear.unspecified": "Cortante do vento reportada.",
      "decoded.wind_shear.takeoff": "Na trajetória de decolagem.",
      "decoded.wind_shear.landing": "Na trajetória de pouso.",

      // Decodificador: visibilidade
      "decoded.cavok": "Visibilidade de 10 km ou mais, sem nuvens de significado operacional e sem tempo significativo.",
      "decoded.visibility.meters": "Visibilidade horizontal predominante de {{meters}} metros.",
      "decoded.visibility.max": "Visibilidade horizontal de 10 km ou mais.",
      "decoded.visibility.zero": "Visibilidade horizontal inferior a 50 metros.",
      "decoded.visibility.km": "Visibilidade horizontal de {{km}} km.",
      "decoded.visibility.missing": "Visibilidade não informada ou indisponível.",
      "decoded.visibility.ndv": "NDV: o sensor automático não informa variação por direção.",
      "decoded.visibility.miles": "Visibilidade horizontal de {{miles}} milha(s) terrestre(s), aproximadamente {{km}} km.",
      "decoded.visibility.directional": "Visibilidade horizontal mínima de {{meters}} metros no setor {{direction}}.",
      "decoded.rvr": "Alcance visual na pista {{runway}}: {{value}} {{unit}}.",
      "decoded.rvr.variable": "Alcance visual na pista {{runway}}: variando de {{from}} a {{to}} {{unit}}.",
      "decoded.rvr.missing": "Alcance visual na pista {{runway}}: não informado.",
      "decoded.rvr.tendency.U": "Tendência: aumentando.",
      "decoded.rvr.tendency.D": "Tendência: diminuindo.",
      "decoded.rvr.tendency.N": "Tendência: sem mudança significativa.",

      // Decodificador: tempo presente e recente (tabela 4678)
      "decoded.wx.light": "{{phenomenon}} de intensidade leve",
      "decoded.wx.moderate": "{{phenomenon}} de intensidade moderada",
      "decoded.wx.heavy": "{{phenomenon}} de intensidade forte",
      "decoded.wx.VC": "{{phenomenon}} nas vizinhanças do aeródromo (entre 8 e 16 km)",
      "decoded.wx.recent": "Ocorreu desde o último informe, mas não no momento da observação: {{phenomenon}}.",
      "decoded.wx.recent.missing": "Tempo recente não informado pela estação automática.",
      "decoded.wx.missing": "Tempo presente não informado pela estação automática.",
      "decoded.wx.TS": "trovoada com {{phenomenon}}",
      "decoded.wx.TS.alone": "trovoada",
      "decoded.wx.SH": "pancadas de {{phenomenon}}",
      "decoded.wx.SH.alone": "pancadas",
      "decoded.wx.FZ": "{{phenomenon}} congelante",
      "decoded.wx.MI": "{{phenomenon}} baixo (até 2 m do solo)",
      "decoded.wx.BC": "bancos de {{phenomenon}}",
      "decoded.wx.PR": "{{phenomenon}} parcial (cobrindo parte do aeródromo)",
      "decoded.wx.BL": "{{phenomenon}} em suspensão pelo vento (a 2 m ou mais do solo)",
      "decoded.wx.DR": "{{phenomenon}} em suspensão baixa pelo vento (a menos de 2 m do solo)",
      "decoded.wx.tornado": "tornado ou tromba d'água",
      "decoded.wx.DZ": "chuvisco",
      "decoded.wx.RA": "chuva",
      "decoded.wx.SN": "neve",
      "decoded.wx.SG": "grãos de neve",
      "decoded.wx.IC": "cristais de gelo",
      "decoded.wx.PL": "pelotas de gelo",
      "decoded.wx.GR": "granizo",
      "decoded.wx.GS": "granizo pequeno e/ou grãos de neve",
      "decoded.wx.UP": "precipitação de tipo não identificado",
      "decoded.wx.BR": "névoa úmida",
      "decoded.wx.FG": "nevoeiro",
      "decoded.wx.FU": "fumaça",
      "decoded.wx.VA": "cinzas vulcânicas",
      "decoded.wx.DU": "poeira extensa",
      "decoded.wx.SA": "areia",
      "decoded.wx.HZ": "névoa seca",
      "decoded.wx.PY": "borrifos de água",
      "decoded.wx.PO": "redemoinhos de poeira ou areia",
      "decoded.wx.SQ": "tempestade (aumento brusco e forte do vento)",
      "decoded.wx.FC": "nuvem funil",
      "decoded.wx.SS": "tempestade de areia",
      "decoded.wx.DS": "tempestade de poeira",

      // Decodificador: nuvens
      "decoded.cloud.FEW": "poucas nuvens (1 a 2 oitavos do céu)",
      "decoded.cloud.SCT": "nuvens esparsas (3 a 4 oitavos do céu)",
      "decoded.cloud.BKN": "céu nublado (5 a 7 oitavos do céu)",
      "decoded.cloud.OVC": "céu encoberto (8 oitavos do céu)",
      "decoded.cloud.amount.missing": "nuvens em quantidade não informada",
      "decoded.cloud.layer": "{{cover}}, com base a {{feet}} pés.",
      "decoded.cloud.layer.surface": "{{cover}}, com base abaixo de 100 pés.",
      "decoded.cloud.layer.unknown_height": "{{cover}}, com altura da base não informada.",
      "decoded.cloud.missing": "Nebulosidade não informada pela estação automática.",
      "decoded.cloud.convective_only": "Quantidade e altura da base não determinadas.",
      "decoded.cloud.type.CB": "Presença de Cumulonimbus (CB).",
      "decoded.cloud.type.TCU": "Presença de Cumulus congestus de grande extensão vertical (TCU).",
      "decoded.cloud.type.missing": "Tipo de nuvem não detectado pela estação automática.",
      "decoded.sky.SKC": "Céu claro, sem nuvens.",
      "decoded.sky.CLR": "Nenhuma nuvem detectada abaixo de 12.000 pés pela estação automática.",
      "decoded.sky.NSC": "Sem nuvens de significado operacional.",
      "decoded.sky.NCD": "Nenhuma nuvem detectada pela estação automática.",
      "decoded.vv": "Céu obscurecido, com visibilidade vertical de {{feet}} pés.",
      "decoded.vv.zero": "Céu obscurecido, com visibilidade vertical inferior a 100 pés.",
      "decoded.vv.missing": "Céu obscurecido, com visibilidade vertical não informada.",

      // Decodificador: temperatura, pressão e mar
      "decoded.temp": "Temperatura do ar: {{air}}. Ponto de orvalho: {{dew}}.",
      "decoded.temp.celsius": "{{degrees}} °C",
      "decoded.temp.minus_zero": "0 °C (ligeiramente negativa, entre -0,5 °C e 0 °C)",
      "decoded.temp.missing": "Temperatura e ponto de orvalho não informados.",
      "decoded.pressure.hpa": "QNH de {{hpa}} hPa.",
      "decoded.pressure.inhg": "Ajuste de altímetro de {{inches}} inHg, aproximadamente {{hpa}} hPa.",
      "decoded.pressure.missing": "Pressão atmosférica não informada ou indisponível.",
      "decoded.sea.temp": "Temperatura da superfície do mar: {{degrees}} °C.",
      "decoded.sea.temp.missing": "Temperatura da superfície do mar não informada.",
      "decoded.sea.height": "Altura significativa das ondas: {{meters}} m.",
      "decoded.sea.height.missing": "Altura das ondas não informada.",
      "decoded.sea.state.0": "Estado do mar: calmo, espelhado (0 m).",
      "decoded.sea.state.1": "Estado do mar: calmo, encrespado (0 a 0,1 m).",
      "decoded.sea.state.2": "Estado do mar: tranquilo, com ondulações pequenas (0,1 a 0,5 m).",
      "decoded.sea.state.3": "Estado do mar: pouco agitado (0,5 a 1,25 m).",
      "decoded.sea.state.4": "Estado do mar: moderado (1,25 a 2,5 m).",
      "decoded.sea.state.5": "Estado do mar: agitado (2,5 a 4 m).",
      "decoded.sea.state.6": "Estado do mar: muito agitado (4 a 6 m).",
      "decoded.sea.state.7": "Estado do mar: alto (6 a 9 m).",
      "decoded.sea.state.8": "Estado do mar: muito alto (9 a 14 m).",
      "decoded.sea.state.9": "Estado do mar: excepcional (acima de 14 m).",
      "decoded.sea.state.missing": "Estado do mar não informado.",

      // Decodificador: estado da pista (tabelas 0919, 0519, 1079 e 0366)
      "decoded.runway_state.runway": "Pista {{runway}}.",
      "decoded.runway_state.all": "Todas as pistas.",
      "decoded.runway_state.repeated": "Repetição do último informe, sem dados novos.",
      "decoded.runway_state.cleared": "Contaminação removida, pista limpa.",
      "decoded.runway_state.closed": "Aeródromo fechado por acúmulo de neve.",
      "decoded.deposit.0": "Limpa e seca.",
      "decoded.deposit.1": "Úmida.",
      "decoded.deposit.2": "Molhada ou com poças de água.",
      "decoded.deposit.3": "Coberta por geada.",
      "decoded.deposit.4": "Neve seca.",
      "decoded.deposit.5": "Neve molhada.",
      "decoded.deposit.6": "Neve semiderretida.",
      "decoded.deposit.7": "Gelo.",
      "decoded.deposit.8": "Neve compactada.",
      "decoded.deposit.9": "Sulcos ou cristas congeladas.",
      "decoded.deposit.missing": "Tipo de depósito não informado.",
      "decoded.extent.1": "Até 10% da pista coberta.",
      "decoded.extent.2": "De 11% a 25% da pista coberta.",
      "decoded.extent.5": "De 26% a 50% da pista coberta.",
      "decoded.extent.9": "De 51% a 100% da pista coberta.",
      "decoded.extent.missing": "Extensão da cobertura não informada.",
      "decoded.depth.trace": "Profundidade do depósito inferior a 1 mm.",
      "decoded.depth.mm": "Profundidade do depósito de {{value}} mm.",
      "decoded.depth.cm": "Profundidade do depósito de {{value}} cm.",
      "decoded.depth.max": "Profundidade do depósito de 40 cm ou mais.",
      "decoded.depth.closed": "Pista fora de operação por neve, gelo ou limpeza.",
      "decoded.depth.missing": "Profundidade não significativa ou não mensurável.",
      "decoded.braking.coefficient": "Coeficiente de atrito de {{value}}.",
      "decoded.braking.91": "Frenagem ruim.",
      "decoded.braking.92": "Frenagem média a ruim.",
      "decoded.braking.93": "Frenagem média.",
      "decoded.braking.94": "Frenagem média a boa.",
      "decoded.braking.95": "Frenagem boa.",
      "decoded.braking.99": "Medição de frenagem não confiável.",
      "decoded.braking.missing": "Frenagem não informada.",

      // Decodificador: código de cores militar (OTAN)
      "decoded.color.BLU": "BLU (azul): melhor condição da escala militar de teto e visibilidade.",
      "decoded.color.WHT": "WHT (branco): segunda melhor condição da escala militar de teto e visibilidade.",
      "decoded.color.GRN": "GRN (verde): condição intermediária da escala militar de teto e visibilidade.",
      "decoded.color.YLO": "YLO (amarelo): condição degradada na escala militar de teto e visibilidade.",
      "decoded.color.YLO1": "YLO1 (amarelo 1): condição degradada, faixa superior do amarelo.",
      "decoded.color.YLO2": "YLO2 (amarelo 2): condição degradada, faixa inferior do amarelo.",
      "decoded.color.AMB": "AMB (âmbar): teto e visibilidade muito baixos na escala militar.",
      "decoded.color.RED": "RED (vermelho): pior condição da escala militar de teto e visibilidade.",
      "decoded.color.BLACK": "BLACK (preto): aeródromo indisponível por motivo não meteorológico.",

      // Decodificador: tendência
      "decoded.trend.NOSIG": "Sem mudança significativa prevista para as próximas 2 horas.",
      "decoded.trend.TEMPO": "Flutuações temporárias previstas, com menos de 1 hora cada. Os grupos seguintes descrevem essas condições.",
      "decoded.trend.BECMG": "Mudança prevista nas condições. Os grupos seguintes descrevem como elas devem ficar.",
      "decoded.trend.NSW": "Término previsto do tempo significativo.",
      "decoded.trend.PROB": "Probabilidade de {{percent}}% para as condições seguintes.",
      "decoded.trend.FM": "A partir das {{hour}}:{{minute}} UTC.",
      "decoded.trend.FM_day": "A partir do dia {{day}}, às {{hour}}:{{minute}} UTC.",
      "decoded.trend.TL": "Até as {{hour}}:{{minute}} UTC.",
      "decoded.trend.AT": "Exatamente às {{hour}}:{{minute}} UTC.",

      // Decodificador: localização nas observações
      "decoded.place.N": "norte",
      "decoded.place.NE": "nordeste",
      "decoded.place.E": "leste",
      "decoded.place.SE": "sudeste",
      "decoded.place.S": "sul",
      "decoded.place.SW": "sudoeste",
      "decoded.place.W": "oeste",
      "decoded.place.NW": "noroeste",
      "decoded.place.DSNT": "distante",
      "decoded.place.VC": "nas vizinhanças",
      "decoded.place.OHD": "sobre a estação",
      "decoded.place.ALQDS": "em todos os quadrantes",
      "decoded.place.AND": "e",
      "decoded.place.MOV": "com deslocamento para",
      "decoded.place.range": "{{from}} a {{to}}",

      // Decodificador: observações (RMK)
      "decoded.remark.other": "Observação complementar sem padrão internacional. O significado pode ser regional ou da própria estação.",
      "decoded.remark.located": "{{what}}: {{where}}.",
      "decoded.remark.for_runway": "Referente à pista {{runway}}.",
      "decoded.remark.sector": "Setor: {{where}}.",
      "decoded.remark.AO1": "Estação automática sem sensor que distingue o tipo de precipitação.",
      "decoded.remark.AO2": "Estação automática com sensor que distingue o tipo de precipitação.",
      "decoded.remark.TORNADO": "tornado",
      "decoded.remark.FUNNEL_CLOUD": "nuvem funil",
      "decoded.remark.WATERSPOUT": "tromba d'água",
      "decoded.remark.began": "Início: {{phenomenon}}, {{time}}.",
      "decoded.remark.ended": "Fim: {{phenomenon}}, {{time}}.",
      "decoded.remark.peak_wind": "Vento de pico de direção {{direction}}°, com {{speed}} nós, {{time}}.",
      "decoded.remark.wind_shift": "Mudança na direção do vento iniciada {{time}}.",
      "decoded.remark.wind.runway": "Vento medido na pista {{runway}}.",
      "decoded.remark.wind.height": "Vento medido a {{feet}} pés.",
      "decoded.remark.wind.ARP": "Vento medido no ponto de referência do aeródromo.",
      "decoded.remark.wind.TDZ": "Vento medido na zona de toque.",
      "decoded.remark.wind.MID": "Vento medido no meio da pista.",
      "decoded.remark.wind.END": "Vento medido no fim da pista.",
      "decoded.remark.vis.TWR": "Visibilidade observada da torre: {{miles}} milha(s) terrestre(s).",
      "decoded.remark.vis.SFC": "Visibilidade na superfície: {{miles}} milha(s) terrestre(s).",
      "decoded.remark.vis.min": "Visibilidade mínima de {{meters}} metros.",
      "decoded.remark.vis.min_max": "Visibilidade mínima de 10 km ou mais.",
      "decoded.remark.vis.variable": "Visibilidade predominante variando entre {{from}} e {{to}} milha(s) terrestre(s).",
      "decoded.remark.vis.sector": "Visibilidade de {{miles}} milha(s) terrestre(s), setor: {{where}}.",
      "decoded.remark.vis.runway": "Visibilidade de {{miles}} milha(s) terrestre(s) na pista {{runway}}.",
      "decoded.remark.cig": "Teto de {{feet}} pés em um segundo ponto de medição.",
      "decoded.remark.cig.variable": "Teto variando entre {{from}} e {{to}} pés.",
      "decoded.remark.qbb": "Altura da base das nuvens: {{meters}} metros (QBB).",
      "decoded.remark.lightning": "raios observados",
      "decoded.remark.lightning.OCNL": "Frequência: ocasional.",
      "decoded.remark.lightning.FRQ": "Frequência: frequente.",
      "decoded.remark.lightning.CONS": "Frequência: contínua.",
      "decoded.remark.lightning.types": "Tipo: {{types}}.",
      "decoded.remark.lightning.IC": "dentro da nuvem",
      "decoded.remark.lightning.CC": "entre nuvens",
      "decoded.remark.lightning.CG": "nuvem-solo",
      "decoded.remark.lightning.CA": "nuvem-ar",
      "decoded.remark.sig.TS": "trovoada",
      "decoded.remark.sig.CB": "Cumulonimbus",
      "decoded.remark.sig.CBMAM": "Cumulonimbus mammatus",
      "decoded.remark.sig.TCU": "Cumulus congestus (TCU)",
      "decoded.remark.sig.ACC": "Altocumulus castellanus",
      "decoded.remark.sig.ACSL": "Altocumulus lenticular estacionário",
      "decoded.remark.sig.SCSL": "Stratocumulus lenticular estacionário",
      "decoded.remark.sig.CCSL": "Cirrocumulus lenticular estacionário",
      "decoded.remark.sig.ROTOR_CLD": "nuvem rotor",
      "decoded.remark.sig.VIRGA": "virga (precipitação que não atinge o solo)",
      "decoded.remark.hail": "Maior pedra de granizo com {{inches}} polegada(s) de diâmetro (cerca de {{mm}} mm).",
      "decoded.remark.obscuration": "Camada formada por {{phenomenon}}.",
      "decoded.remark.mt_obsc": "Montanhas encobertas.",
      "decoded.remark.obst_obsc": "Obstáculos encobertos.",
      "decoded.remark.variable_sky": "Cobertura variando entre {{from}} e {{to}}.",
      "decoded.remark.variable_sky.height": "Camada a {{feet}} pés.",
      "decoded.remark.cloud_level.low": "Nuvens baixas: {{clouds}}.",
      "decoded.remark.cloud_level.middle": "Nuvens médias: {{clouds}}.",
      "decoded.remark.cloud_level.high": "Nuvens altas: {{clouds}}.",
      "decoded.remark.cloud_opacity": "{{genus}} cobrindo {{oktas}}/8 do céu",
      "decoded.remark.cloud_layer": "{{genus}} cobrindo {{oktas}}/8 do céu, com base a {{feet}} pés.",
      "decoded.remark.cloud_trace": "{{genus}}: vestígios.",
      "decoded.remark.PRESRR": "Pressão atmosférica subindo rapidamente.",
      "decoded.remark.PRESFR": "Pressão atmosférica caindo rapidamente.",
      "decoded.remark.slp": "Pressão ao nível do mar de {{hpa}} hPa.",
      "decoded.remark.tendency": "Variação da pressão em 3 horas: {{change}} hPa.",
      "decoded.remark.tendency.0": "Subiu e depois caiu.",
      "decoded.remark.tendency.1": "Subiu e depois estabilizou ou subiu mais devagar.",
      "decoded.remark.tendency.2": "Em elevação.",
      "decoded.remark.tendency.3": "Caiu ou ficou estável e depois subiu, ou subiu cada vez mais rápido.",
      "decoded.remark.tendency.4": "Estável.",
      "decoded.remark.tendency.5": "Caiu e depois subiu.",
      "decoded.remark.tendency.6": "Caiu e depois estabilizou ou caiu mais devagar.",
      "decoded.remark.tendency.7": "Em queda.",
      "decoded.remark.tendency.8": "Ficou estável ou subiu e depois caiu, ou caiu cada vez mais rápido.",
      "decoded.remark.tendency.missing": "Tendência da pressão não informada.",
      "decoded.remark.qfe.mmhg": "Pressão no nível do aeródromo (QFE): {{mmhg}} mmHg, equivalente a {{hpa}} hPa.",
      "decoded.remark.qfe.hpa": "Pressão no nível do aeródromo (QFE): {{hpa}} hPa.",
      "decoded.remark.qnh.mmhg": "QNH em mmHg: {{mmhg}}, aproximadamente {{hpa}} hPa.",
      "decoded.remark.density_alt": "Altitude densidade de {{feet}} pés.",
      "decoded.remark.precip.1h": "Precipitação desde o último informe horário: {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.precip.6h": "Precipitação nas últimas 6 horas (informes das 00, 06, 12 e 18 UTC) ou 3 horas (03, 09, 15 e 21 UTC): {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.precip.24h": "Precipitação nas últimas 24 horas: {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.precip.trace": "Precipitação em quantidade mínima, não mensurável (traço).",
      "decoded.remark.precip.missing": "Quantidade não determinada.",
      "decoded.remark.pp": "Precipitação acumulada: valor reportado {{value}}, na unidade adotada pelo serviço local.",
      "decoded.remark.pp.none": "Sem precipitação acumulada.",
      "decoded.remark.snincr": "Neve aumentando rapidamente: {{hour}} polegada(s) na última hora, {{total}} no solo.",
      "decoded.remark.snow_depth": "Profundidade da neve no solo: {{inches}} polegada(s) ({{cm}} cm).",
      "decoded.remark.snow_water": "Equivalente em água da neve no solo: {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.snowfall_6h": "Neve acumulada em 6 horas: {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.sog": "Neve no solo: valor reportado {{value}}, na unidade adotada pelo serviço local.",
      "decoded.remark.icing": "Acúmulo de gelo em {{hours}} hora(s): {{inches}} polegada(s) ({{mm}} mm).",
      "decoded.remark.icing.trace": "Acúmulo de gelo em {{hours}} hora(s): quantidade mínima (traço).",
      "decoded.remark.sunshine": "Duração da insolação: {{minutes}} minutos.",
      "decoded.remark.temp": "Temperatura precisa do ar: {{degrees}} °C.",
      "decoded.remark.dew": "Ponto de orvalho preciso: {{degrees}} °C.",
      "decoded.remark.temp.max6h": "Temperatura máxima nas últimas 6 horas: {{degrees}} °C.",
      "decoded.remark.temp.min6h": "Temperatura mínima nas últimas 6 horas: {{degrees}} °C.",
      "decoded.remark.temp.24h": "Temperaturas em 24 horas: máxima de {{max}} °C e mínima de {{min}} °C.",
      "decoded.remark.TX": "Temperatura máxima: {{degrees}} °C.",
      "decoded.remark.TN": "Temperatura mínima: {{degrees}} °C.",
      "decoded.remark.RVRNO": "Alcance visual na pista (RVR) indisponível.",
      "decoded.remark.PWINO": "Sensor de tipo de precipitação indisponível.",
      "decoded.remark.PNO": "Quantidade de precipitação indisponível.",
      "decoded.remark.FZRANO": "Sensor de chuva congelante indisponível.",
      "decoded.remark.TSNO": "Informação de trovoada indisponível.",
      "decoded.remark.SLPNO": "Pressão ao nível do mar indisponível.",
      "decoded.remark.VISNO": "Visibilidade no ponto secundário indisponível.",
      "decoded.remark.CHINO": "Altura das nuvens no ponto secundário indisponível.",
      "decoded.remark.missing": "Dado ausente: {{field}}.",
      "decoded.remark.estimated": "Valor estimado: {{field}}.",
      "decoded.remark.maintenance": "A estação automática precisa de manutenção.",
      "decoded.remark.NOSPECI": "Esta estação não emite relatórios especiais (SPECI).",
      "decoded.remark.RTD": "Observação de rotina atrasada.",
      "decoded.remark.LAST": "Última observação antes de uma interrupção do serviço.",
      "decoded.remark.ACFT_MSHP": "Acidente ou incidente com aeronave.",
      "decoded.remark.bird": "Perigo aviário (presença de aves).",
      "decoded.field.VIS": "visibilidade",
      "decoded.field.WX": "tempo presente",
      "decoded.field.CLD": "nuvens",
      "decoded.field.T": "temperatura",
      "decoded.field.TD": "ponto de orvalho",
      "decoded.field.PRES": "pressão",
      "decoded.field.SLP": "pressão ao nível do mar",
      "decoded.field.RVR": "alcance visual na pista",
      "decoded.field.WND": "vento",
      "decoded.field.PCPN": "precipitação",
      "decoded.field.ICG": "formação de gelo",
      "decoded.field.DENSITY_ALT": "altitude densidade",
      "decoded.field.ALSTG": "ajuste de altímetro",
      "decoded.field.ALSTG_SLP": "ajuste de altímetro e pressão ao nível do mar",

      // Decodificador: gêneros e códigos sinóticos de nuvens (tabelas 0513, 0515 e 0509)
      "decoded.genus.CF": "Cumulus fractus",
      "decoded.genus.SF": "Stratus fractus",
      "decoded.genus.CU": "Cumulus",
      "decoded.genus.TCU": "Cumulus congestus",
      "decoded.genus.CB": "Cumulonimbus",
      "decoded.genus.SC": "Stratocumulus",
      "decoded.genus.ST": "Stratus",
      "decoded.genus.NS": "Nimbostratus",
      "decoded.genus.AS": "Altostratus",
      "decoded.genus.AC": "Altocumulus",
      "decoded.genus.ACC": "Altocumulus castellanus",
      "decoded.genus.CI": "Cirrus",
      "decoded.genus.CS": "Cirrostratus",
      "decoded.genus.CC": "Cirrocumulus",
      "decoded.synoptic.none": "nenhuma",
      "decoded.synoptic.hidden": "não visíveis",
      "decoded.synoptic.low.1": "Cumulus humilis ou fractus",
      "decoded.synoptic.low.2": "Cumulus mediocris ou congestus",
      "decoded.synoptic.low.3": "Cumulonimbus calvus",
      "decoded.synoptic.low.4": "Stratocumulus formado a partir de Cumulus",
      "decoded.synoptic.low.5": "Stratocumulus",
      "decoded.synoptic.low.6": "Stratus nebulosus ou fractus",
      "decoded.synoptic.low.7": "Stratus fractus ou Cumulus fractus de mau tempo",
      "decoded.synoptic.low.8": "Cumulus e Stratocumulus em níveis diferentes",
      "decoded.synoptic.low.9": "Cumulonimbus capillatus",
      "decoded.synoptic.middle.1": "Altostratus translucidus",
      "decoded.synoptic.middle.2": "Altostratus opacus ou Nimbostratus",
      "decoded.synoptic.middle.3": "Altocumulus translucidus em um único nível",
      "decoded.synoptic.middle.4": "Altocumulus em bancos, em transformação contínua",
      "decoded.synoptic.middle.5": "Altocumulus em faixas, invadindo o céu",
      "decoded.synoptic.middle.6": "Altocumulus formado a partir de Cumulus ou Cumulonimbus",
      "decoded.synoptic.middle.7": "Altocumulus em camadas, ou com Altostratus ou Nimbostratus",
      "decoded.synoptic.middle.8": "Altocumulus castellanus ou floccus",
      "decoded.synoptic.middle.9": "Altocumulus de céu caótico",
      "decoded.synoptic.high.1": "Cirrus fibratus",
      "decoded.synoptic.high.2": "Cirrus spissatus em bancos",
      "decoded.synoptic.high.3": "Cirrus spissatus originado de Cumulonimbus",
      "decoded.synoptic.high.4": "Cirrus invadindo o céu",
      "decoded.synoptic.high.5": "Cirrus e Cirrostratus invadindo o céu, abaixo de 45° do horizonte",
      "decoded.synoptic.high.6": "Cirrus e Cirrostratus invadindo o céu, acima de 45° do horizonte",
      "decoded.synoptic.high.7": "Cirrostratus cobrindo todo o céu",
      "decoded.synoptic.high.8": "Cirrostratus cobrindo parte do céu",
      "decoded.synoptic.high.9": "Cirrocumulus",

      // Decodificador: abreviaturas avulsas
      "decoded.abbr.ALSTG": "Ajuste de altímetro.",
      "decoded.abbr.APCH": "Aproximação.",
      "decoded.abbr.APRNT": "Aparente.",
      "decoded.abbr.APRX": "Aproximadamente.",
      "decoded.abbr.CIG": "Teto.",
      "decoded.abbr.CLD": "Nuvem.",
      "decoded.abbr.CONS": "Contínuo.",
      "decoded.abbr.DSIPTG": "Em dissipação.",
      "decoded.abbr.DSNT": "Distante.",
      "decoded.abbr.ESTMD": "Valor estimado.",
      "decoded.abbr.FIBI": "Registrado, mas com transmissão inviável.",
      "decoded.abbr.FIRST": "Primeira observação após uma interrupção do serviço.",
      "decoded.abbr.FROIN": "Geada no indicador de gelo da estação.",
      "decoded.abbr.FROPA": "Passagem de frente.",
      "decoded.abbr.FRQ": "Frequente.",
      "decoded.abbr.HLSTO": "Pedra de granizo.",
      "decoded.abbr.HZY": "Céu com névoa seca.",
      "decoded.abbr.INCRG": "Aumentando.",
      "decoded.abbr.INTMT": "Intermitente.",
      "decoded.abbr.ISOL": "Isolado.",
      "decoded.abbr.LWR": "Mais baixo.",
      "decoded.abbr.MISG": "Dado ausente.",
      "decoded.abbr.MOV": "Em deslocamento.",
      "decoded.abbr.MT": "Montanhas.",
      "decoded.abbr.OBSC": "Encoberto.",
      "decoded.abbr.OCNL": "Ocasional.",
      "decoded.abbr.OHD": "Sobre a estação.",
      "decoded.abbr.OVR": "Sobre.",
      "decoded.abbr.PCPN": "Precipitação.",
      "decoded.abbr.PRES": "Pressão.",
      "decoded.abbr.RTS": "Estação de volta ao serviço.",
      "decoded.abbr.SFC": "Superfície.",
      "decoded.abbr.STN": "Estação.",
      "decoded.abbr.TWR": "Torre de controle.",
      "decoded.abbr.UNKN": "Desconhecido.",
      "decoded.abbr.VIS": "Visibilidade.",
      "decoded.abbr.WND": "Vento.",

      // Página de fontes
      "meta.title.sources": "Fontes e Referências | DecMET",
      "meta.description.sources": "Conheça as fontes do DecMET: APIs REDEMET e NOAA, base de aeródromos OurAirports e documentos oficiais usados na decodificação do METAR.",
      "nav.sources": "Fontes e referências",
      "sources.hero.eyebrow": "Transparência",
      "sources.hero.heading": "Fontes e referências do DecMET",
      "sources.hero.subtitle": "De onde vêm os dados e as regras de decodificação",
      "sources.hero.body": "Esta página lista as APIs consultadas, a base de aeródromos e os documentos técnicos usados no site.",
      "sources.notice.heading": "Uso educacional",
      "sources.notice.body": "O DecMET é uma ferramenta independente de estudo e consulta, sem vínculo com as instituições citadas. Ele não substitui os canais oficiais no planejamento de voo: confirme sempre as informações na REDEMET, no AISWEB ou no serviço oficial do país.",
      "sources.usedIn": "Usado em:",
      "sources.apis.heading": "APIs meteorológicas",
      "sources.redemet.title": "REDEMET (DECEA)",
      "sources.redemet.body": "Rede de Meteorologia do Comando da Aeronáutica. É a fonte principal dos METARs de aeródromos brasileiros (códigos iniciados por SB, SD, SI, SJ, SN, SS e SW).",
      "sources.redemet.link": "Site da REDEMET",
      "sources.noaa.title": "Aviation Weather Center (NOAA)",
      "sources.noaa.body": "API pública do serviço meteorológico dos Estados Unidos. Fornece os METARs dos demais países e serve de alternativa quando a REDEMET não retorna o reporte.",
      "sources.noaa.link": "Documentação da API",
      "sources.airports.heading": "Base de aeródromos e códigos ICAO",
      "sources.ourairports.title": "OurAirports",
      "sources.ourairports.body": "A busca de códigos ICAO usa uma cópia tratada da base aberta da OurAirports, incorporada ao site em julho de 2026. Os dados são de domínio público e fornecidos sem garantia de exatidão.",
      "sources.ourairports.treatment": "Tratamento feito pelo DecMET",
      "sources.ourairports.step1": "Mantivemos apenas registros com nome e código de quatro letras, o que resulta em cerca de 22 mil aeródromos.",
      "sources.ourairports.step2": "Usamos o código ICAO informado pela base; quando ele falta, usamos o código GPS de quatro letras.",
      "sources.ourairports.step3": "Reduzimos os campos ao necessário para a busca e convertemos tudo em um arquivo leve, consultado no próprio navegador.",
      "sources.ourairports.warning": "Por ser uma cópia colaborativa e não atualizada em tempo real, pode haver aeródromos novos, fechados ou alterados. Para dados oficiais do Brasil, consulte o AISWEB.",
      "sources.ourairports.link": "Dados abertos da OurAirports",
      "sources.ourairports.aisweb": "AISWEB (DECEA)",
      "sources.docs.heading": "Documentos usados na decodificação",
      "sources.docs.intro": "As regras do decodificador foram escritas a partir destes documentos. Indicamos a edição consultada, pois as normas podem ser atualizadas.",
      "sources.fca.title": "DECEA FCA 105-3",
      "sources.fca.body": "Referência brasileira para a leitura dos códigos METAR e SPECI. Edição consultada: 2012.",
      "sources.fca.link": "Publicações do DECEA",
      "sources.wmo.title": "OMM nº 306, Manual de Códigos, Volume I.1",
      "sources.wmo.body": "Definição internacional do METAR e das tabelas de tempo presente, estado do mar e estado da pista. Edição consultada: 1995, com suplementos.",
      "sources.wmo.link": "Manual na biblioteca da OMM",
      "sources.faa.title": "FAA JO 7900.5E, Surface Weather Observing",
      "sources.faa.body": "Formato das observações americanas (grupo RMK). As regras foram escritas com a edição 7900.5D e comparadas com a 7900.5E, que a substituiu em 2020.",
      "sources.faa.link": "Abrir documento (PDF, em inglês)",
      "sources.asos.title": "ASOS, guia de decodificação (NWS/FAA)",
      "sources.asos.body": "Chave de leitura dos reportes emitidos pelas estações automáticas dos Estados Unidos.",
      "sources.asos.link": "Página do programa ASOS",
      "sources.limits.heading": "Limites da decodificação",
      "sources.limits.body": "Alguns países e estações usam códigos próprios ou texto livre nas observações. Quando não há uma definição confiável, o decodificador avisa que o grupo não foi identificado ou tem significado local, em vez de supor um significado.",
      "sources.reviewed": "Fontes conferidas em dezembro de 2026.",
    },
    "en-US": {
      "common.language.label": "Language",
      "common.language.pt": "PT",
      "common.language.en": "EN",
      "nav.main": "Main navigation",
      "nav.home": "Home",
      "nav.whatIsMetar": "METAR?",
      "nav.airports": "Aerodromes",
      "nav.metarQuery": "Lookup",
      "nav.decoder": "Decoder",
      "home.title": "DecMET | METAR Decoder, METAR Lookup and ICAO Codes",
      "home.hero.eyebrow": "Aeronautical weather portal",
      "home.hero.heading":
        "DecMET: Decoding METAR in a clear, lightweight, and operational way.",
      "home.hero.subtitle": "Clear, lightweight, operational METAR decoding.",
      "home.hero.body":
        "DecMET organizes raw reports into identified parts and readable descriptions to support quick checks.",
      "home.hero.cta": "Decode METAR",
      "home.hero.metarCta": "Check METAR",
      "home.orientation.eyebrow": "SYSTEM GUIDANCE",
      "home.orientation.heading": "How DecMET helps read the report",
      "home.step1.title": "1. Paste the METAR",
      "home.step1.body":
        "Use the Decoder page to enter the raw report exactly as received.",
      "home.step2.title": "2. Check the parts",
      "home.step2.body":
        "The system separates the code into wind, visibility, weather, cloud, temperature, and pressure groups.",
      "home.step3.title": "3. Read the translation",
      "home.step3.body":
        "Each group receives a plain-language description for study and operational reference.",
      "home.step4.title": "4. Review alerts",
      "home.step4.body":
        "Unknown or suspicious tokens are highlighted for manual review of the report.",
      "home.recommended.title": "Recommended use",
      "home.recommended.body":
        "Follow the ideal three-step system flow and use each page for its purpose:",
      "home.recommended.flow":
        "DecMET\n├─ Aerodromes\n│  └─ Search for the aerodrome name and copy/register the ICAO code.\n├─ METAR Lookup\n│  └─ Use the page to get the latest METAR via NOAA (National Oceanic and Atmospheric Administration) or REDEMET (Aeronautical Command Meteorology Network).\n└─ Decoder\n   ├─ Paste the raw METAR received;\n   ├─ Check wind, visibility, clouds, temperature, pressure, and trends;\n   └─ Review alerts and unrecognized tokens for final validation.",
      "about.title":
        "What is METAR? Reading and Interpretation Guide | DecMET",
      "about.hero.eyebrow": "Educational guide",
      "about.hero.heading":
        "What is METAR and how to interpret aviation reports",
      "about.hero.subtitle":
        "Learn the structure of aeronautical weather reports",
      "about.hero.body":
        "Use this page to understand the main information groups in a METAR, such as wind, visibility, significant weather, clouds, temperature, and pressure. After learning the structure, you will be ready to use the lookup and decoding tools.",
      "about.quick.eyebrow": "QUICK REFERENCE",
      "about.quick.heading": "What is METAR?",
      "about.quick.body":
        "METAR is a standardized weather report used in aviation to communicate observed conditions at aerodromes. It groups data such as wind, visibility, present weather, clouds, temperature, dew point, and pressure.",
      "about.tree.eyebrow": "METAR KNOWLEDGE TREE",
      "about.tree.heading":
        "Understand each slice of the aeronautical weather report with this example:",
      "about.tree.exampleLabel": "Interactive METAR example",
      "about.tree.selected": "Selected segment",
      "about.tree.note": "Technical note",
      "about.tree.grouped": "Grouped tree",
      "about.tree.identification": "Identification",
      "about.tree.wind": "Wind conditions",
      "about.tree.visibility": "Visibility",
      "about.tree.weather": "Present weather",
      "about.tree.clouds": "Clouds / vertical visibility",
      "about.tree.temperaturePressure": "Temperature and pressure",
      "about.knowledge.METAR.category": "Report type",
      "about.knowledge.METAR.explanation":
        "Regular aerodrome meteorological report.",
      "about.knowledge.METAR.note":
        "Indicates that the report follows the standardized METAR format.",
      "about.knowledge.SBGR.category": "Station identifier",
      "about.knowledge.SBGR.explanation": "ICAO code for Guarulhos Airport.",
      "about.knowledge.SBGR.note":
        "The first four-letter identifier points to the weather station or aerodrome.",
      "about.knowledge.252100Z.category": "Report date and time",
      "about.knowledge.252100Z.explanation": "Day 25 at 21:00 UTC.",
      "about.knowledge.252100Z.note":
        "The Z suffix indicates Zulu time, equivalent to UTC.",
      "about.knowledge.09003KT.category": "Wind",
      "about.knowledge.09003KT.explanation": "Wind from 090° at 3 knots.",
      "about.knowledge.09003KT.note":
        "The first three digits indicate direction and the following digits indicate speed.",
      "about.knowledge.0500.category": "Prevailing visibility",
      "about.knowledge.0500.explanation":
        "Horizontal visibility of 500 meters.",
      "about.knowledge.0500.note":
        "Four-digit values in international METAR usually indicate meters.",
      "about.knowledge.0200N.category": "Directional visibility",
      "about.knowledge.0200N.explanation":
        "Visibility of 200 meters toward the north.",
      "about.knowledge.0200N.note":
        "The final letter indicates the directional sector associated with visibility.",
      "about.knowledge.FG.category": "Present weather",
      "about.knowledge.FG.explanation": "Fog.",
      "about.knowledge.FG.note":
        "FG identifies fog, used when visibility is significantly reduced.",
      "about.knowledge.VV002.category": "Vertical visibility",
      "about.knowledge.VV002.explanation": "Vertical visibility of 200 feet.",
      "about.knowledge.VV002.note":
        "VV followed by three digits represents hundreds of feet.",
      "about.knowledge.12/12.category": "Temperature / dew point",
      "about.knowledge.12/12.explanation":
        "Temperature of 12°C and dew point of 12°C.",
      "about.knowledge.12/12.note":
        "When the values are equal, the air is saturated or very close to saturation.",
      "about.knowledge.Q1016.category": "Atmospheric pressure",
      "about.knowledge.Q1016.explanation": "QNH of 1016 hPa.",
      "about.knowledge.Q1016.note":
        "The Q prefix indicates pressure in hectopascals.",
      "airports.title": "Find Aerodrome ICAO Codes | DecMET",
      "airports.hero.eyebrow": "Aerodrome data lookup",
      "airports.hero.heading": "Find ICAO codes and aerodrome information",
      "airports.hero.subtitle": "Search aerodromes, airports, and heliports",
      "airports.hero.body":
        "Enter a name, city, country, ICAO code, or IATA code to find the desired aerodrome. The ICAO code is the identifier used in weather queries. Find the right code before checking the METAR.",
      "airports.search.title": "Search",
      "airports.search.label": "Search term",
      "airports.search.placeholder":
        "Enter airport name, city, country, IATA, or ICAO code",
      "airports.search.button": "Search aerodrome",
      "airports.panel.eyebrow": "Aerodrome lookup",
      "airports.panel.heading":
        "Find the ICAO code for airports and aerodromes",
      "airports.panel.body":
        "Use this section to find the ICAO code required for future METAR lookups in DecMET. The aerodrome database is structured from OurAirports open data.",
      "airports.state.loading": "Searching aerodromes...",
      "airports.state.empty": "Enter a term to start searching.",
      "airports.state.noResults": "No aerodrome found for this search.",
      "airports.state.error":
        "Could not query the aerodrome database right now.",
      "airports.demo": "Demo",
      "airports.type.airplane": "Airplane aerodrome",
      "airports.type.heliport": "Heliport",
      "airports.type.seaplane": "Seaplane base",
      "airports.type.balloonport": "Balloonport",
      "airports.type.closed": "Closed aerodrome",
      "airports.type.airport": "Aerodrome",
      "airports.label.icao": "ICAO Code",
      "airports.label.icaoUnavailable": "ICAO code not available",
      "airports.copy.button": "Copy ICAO",
      "airports.copy.copied": "Copied",
      "airports.copy.aria": "Copy ICAO code",
      "airports.label.iata": "IATA",
      "airports.label.location": "Location",
      "airports.label.coordinatesAltitude": "Coordinates & Altitude",
      "airports.value.notInformed": "Not informed",
      "airports.error.identifySelected":
        "Could not identify the selected aerodrome.",
      "airports.error.loadSelected": "Could not load the selected aerodrome.",
      "metar.title": "Real-Time METAR Lookup by ICAO | DecMET",
      "metar.hero.eyebrow": "Weather inspection",
      "metar.hero.heading": "Real-time METAR lookup with NOAA/REDEMET data",
      "metar.hero.subtitle": "Operational input prepared for integration.",
      "metar.hero.body": "Enter an ICAO code to retrieve the latest METAR.",
      "metar.query.eyebrow": "Operational lookup",
      "metar.query.heading": "Real-time METAR lookup",
      "metar.query.body":
        "Enter the four-letter ICAO code for the selected aerodrome. The query returns the latest raw METAR.",
      "metar.query.label": "ICAO code",
      "metar.query.placeholder": "Ex: SBGR",
      "metar.query.button": "Check METAR",
      "metar.query.help": "Use only four letters, such as SBGR, SBBR, or SBSP.",
      "metar.state.empty.label": "Waiting for input",
      "metar.state.empty.body":
        "Enter an ICAO code to prepare the METAR lookup.",
      "metar.state.loading.label": "Checking METAR",
      "metar.state.loading.body": "Looking for the most recent METAR.",
      "metar.state.error.label": "Invalid input",
      "metar.state.result.label": "METAR received",
      "metar.state.result.body":
        "The raw METAR was returned and is ready to copy or read manually.",
      "metar.result.rawTitle": "Raw METAR",
      "metar.result.copy": "Copy METAR",
      "metar.result.empty": "Waiting for Lookup...",
      "metar.result.noaaTitle": "NOAA/REDEMET structured data",
      "metar.result.station": "station/ICAO",
      "metar.result.reportTime": "report time",
      "metar.result.source": "source",
      "metar.result.flightCategory": "flight category",
      "metar.result.defaultTime": "--:-- UTC",
      "metar.result.defaultSource": "...",
      "metar.manual.title": "Manual decoding",
      "metar.manual.body":
        "METAR received? Copy the raw code and open the Decoder to interpret the message manually.",
      "metar.manual.link": "Open Decoder",
      "metar.notes.title": "Operational notes",
      "metar.error.invalidIcao":
        "Enter exactly four letters for the ICAO code.",
      "metar.error.noRecent": "No recent METAR was found for this ICAO code.",
      "metar.error.generic": "Could not query the METAR right now.",
      "metar.error.connection":
        "We were unable to connect to our server. Please check if the server is running.",
      "metar.error.noRaw":
        "The Server did not return a raw METAR for this ICAO code.",
      "metar.loading": "Checking...",
      "metar.copy.copied": "Copied",
      "metar.copy.select": "Select and copy",
      "decoder.title": "Online METAR Decoder | Translation and Interpretation | DecMET",
      "decoder.hero.eyebrow": "Interceptor tool",
      "decoder.hero.heading": "Decode METAR online",
      "decoder.hero.subtitle":
        "Paste a raw METAR report and view its interpretation",
      "decoder.hero.body":
        "Use this page to transform meteorological groups into readable descriptions, making it easier to study and quickly check reported conditions. Paste the METAR exactly as received, and the system will separate the technical components into an operational presentation.",
      "decoder.input.eyebrow": "METAR INPUT",
      "decoder.input.heading": "Operational decoder",
      "decoder.input.form": "FORM-METAR-01",
      "decoder.input.label": "Enter the raw METAR",
      "decoder.input.placeholder":
        "METAR SBGR 252100Z 09003KT 0500 0200N FG VV002 12/12 Q1016",
      "decoder.input.decode": "Decode",
      "decoder.input.clear": "Clear",
      "decoder.raw.title": "RECEIVED METAR",
      "decoder.tokens.title": "IDENTIFIED PARTS",
      "decoder.decoded.title": "DECODED METAR",
      "decoder.decoded.table": "Technical table",
      "decoder.table.code": "Code",
      "decoder.table.type": "Type",
      "decoder.table.decoding": "Decoding",
      "decoder.part": "Part",
      "meta.title.home": "DecMET | METAR Decoder, METAR Lookup and ICAO Codes",
      "meta.description.home":
        "Check METAR by ICAO, decode aeronautical weather reports and search aerodrome ICAO codes with DecMET.",
      "meta.title.decoder": "Online METAR Decoder | Translation and Interpretation | DecMET",
      "meta.description.decoder":
        "Paste a raw METAR report and see the interpretation of wind, visibility, clouds, temperature, pressure and other weather groups.",
      "meta.title.aerodromo": "Find Aerodrome ICAO Codes | DecMET",
      "meta.description.aerodromo":
        "Search aerodromes by ICAO, IATA, name or location and find the right code before checking METAR in DecMET.",
      "meta.title.metar": "Real-Time METAR Lookup by ICAO | DecMET",
      "meta.description.metar":
        "Check the latest METAR by ICAO code with REDEMET routing for codes starting with S and NOAA for other codes when available.",
      "meta.title.about":
        "What is METAR? Reading and Interpretation Guide | DecMET",
      "meta.description.about":
        "Understand what METAR is, how to read its main groups and how to interpret wind, visibility, phenomena, clouds, temperature and pressure.",
      "metar.dynamic.title":
        "METAR {{icao}} - {{stationName}} | Real-Time Decoded",
      "metar.dynamic.description":
        "Check the latest METAR for {{icao}} ({{stationName}}): wind {{wind}}, visibility {{visibility}}, temperature {{temp}}.",
      "airport.dynamic.title":
        "Aerodrome {{icao}} - {{name}} | ICAO Code and Information",
      "airport.dynamic.description":
        "Complete information for {{name}} ({{icao}}): location, coordinates, elevation and operation type.",
      "home.tools.title":
        "Aviation tool for METAR, ICAO and aeronautical weather",

      "home.tools.decoding.title": "Decode METAR",
      "home.tools.decoding.body":
        "DecMET interprets wind, visibility, present weather, clouds, temperature, dew point and pressure groups, helping pilots, students and enthusiasts understand the raw report.",
      "home.tools.decoding.link": "Open METAR decoder",
      "home.tools.icao.title": "Search ICAO",
      "home.tools.icao.body":
        "The aerodrome search makes it easy to find the correct ICAO code before the METAR query, reducing station or airport identification errors.",
      "home.tools.icao.link": "Search ICAO codes",
      "home.tools.metar.title": "METAR Lookup",
      "home.tools.metar.body":
        "The real-time query centralizes the raw METAR data and prepares the message for human reading or internal system decoding.",
      "home.tools.metar.link": "Check METAR by ICAO",

      "about.practice.title": "How to interpret a METAR in practice",
      "about.practice.readByGroups.title":
        "Read by groups, not by isolated words",
      "about.practice.readByGroups.body":
        "A METAR is organized into standardized blocks. First identify the ICAO station, then date and time, wind, visibility, weather phenomena, clouds, temperature, dew point and pressure.",
      "about.practice.observe.title": "Observe elements that affect operations",
      "about.practice.observe.body":
        "Strong or gusty wind, reduced visibility, fog, thunderstorm, low ceiling and pressure changes are important signs for aeronautical weather reading.",
      "about.practice.useDecMET.title": "Use DecMET as a study support",
      "about.practice.useDecMET.body":
        "After understanding the structure, use the METAR lookup to get a recent report and the decoder to compare the raw code with the plain language interpretation. For real operations, always confirm information with official sources.",
      "about.practice.metarLink": "Check METAR by ICAO",
      "about.practice.decoderLink": "Open METAR decoder",

      "airports.howto.title": "How to find ICAO code for aerodromes",
      "airports.howto.search.title": "Search by name, city, ICAO or IATA",
      "airports.howto.search.body":
        "The search accepts different terms to locate airports, heliports and aerodromes. The four-letter ICAO code is the identifier used for METAR queries.",
      "airports.howto.confirm.title": "Confirm the aerodrome before the query",
      "airports.howto.confirm.body":
        "Many aerodromes have similar names or regional codes. Check location, country, IATA and coordinates before using the ICAO in the METAR query.",
      "airports.howto.metarLink": "Check METAR by ICAO",

      "metar.howto.title": "Real-time METAR lookup with official data.",
      "metar.howto.icao.title": "Enter the correct ICAO",
      "metar.howto.icao.body":
        "The METAR query depends on the four-letter ICAO code of the station. Use the aerodrome page to confirm the identifier before searching for the report.",
      "metar.howto.airportsLink": "Search ICAO code",
      "metar.howto.read.title": "Read the raw METAR",
      "metar.howto.read.body":
        "The response preserves the original weather message, allowing you to copy the METAR for analysis, training or decoding within DecMET.",
      "metar.howto.source.title": "Understand the data source",
      "metar.howto.source.body":
        "DecMET requests ICAO codes starting with S through REDEMET, with fallback when needed, and uses NOAA AviationWeather for other codes.",

      "decoder.howto.title": "How to decode METAR online with DecMET",
      "decoder.howto.step1.title": "1. Paste the raw report",
      "decoder.howto.step1.body":
        "Enter the METAR exactly as received, including the report type, ICAO code, UTC time and weather groups.",
      "decoder.howto.metarLink": "Check METAR by ICAO",
      "decoder.howto.step2.title": "2. Review each group",
      "decoder.howto.step2.body":
        "The tool identifies wind, visibility, runway visual range, clouds, temperature, dew point, QNH and trends.",
      "decoder.howto.step3.title": "3. Compare with the operation",
      "decoder.howto.step3.body":
        "Use the METAR translation for quick reading, training, and cross-checking, while simultaneously aiming for a more precise manual analysis.",
      "decoder.error.empty": "Enter a METAR before decoding.",
      "decoder.error.unexpected": "This METAR could not be decoded.",
      "decoder.error.notText": "The METAR must be provided as text.",

      // Decodificador: tipos de grupo
      "decoded.type.report_type": "Report type",
      "decoded.type.modifier": "Modifier",
      "decoded.type.correction": "Correction",
      "decoded.type.missing_report": "Report unavailable",
      "decoded.type.station": "Station identifier",
      "decoded.type.date_time": "Report date and time",
      "decoded.type.wind": "Wind",
      "decoded.type.wind_variation": "Wind direction variation",
      "decoded.type.wind_shear": "Wind shear",
      "decoded.type.cavok": "CAVOK",
      "decoded.type.visibility": "Visibility",
      "decoded.type.visibility_sm": "Visibility in statute miles",
      "decoded.type.directional_visibility": "Minimum visibility by sector",
      "decoded.type.rvr": "Runway visual range (RVR)",
      "decoded.type.weather": "Present weather",
      "decoded.type.recent_weather": "Recent weather",
      "decoded.type.clouds": "Clouds",
      "decoded.type.sky_condition": "Sky condition",
      "decoded.type.vertical_visibility": "Vertical visibility",
      "decoded.type.temperature": "Temperature / Dew point",
      "decoded.type.pressure": "Atmospheric pressure (QNH)",
      "decoded.type.altimeter": "Altimeter setting",
      "decoded.type.sea_state": "Sea temperature and state",
      "decoded.type.runway_state": "Runway state",
      "decoded.type.color_state": "Military colour state",
      "decoded.type.trend": "Trend",
      "decoded.type.trend_temporary": "Temporary trend",
      "decoded.type.trend_gradual": "Change trend",
      "decoded.type.trend_nsw": "Trend - end of significant weather",
      "decoded.type.trend_probability": "Trend probability",
      "decoded.type.trend_from": "Trend - from",
      "decoded.type.trend_until": "Trend - until",
      "decoded.type.trend_at": "Trend - at",
      "decoded.type.remarks_start": "Start of remarks",
      "decoded.type.missing_data": "Missing data",
      "decoded.type.possible_typo": "Possible coding error",
      "decoded.type.unknown": "Not identified",
      "decoded.type.remark.automatic": "Remark - automated station",
      "decoded.type.remark.tornadic": "Remark - tornadic activity",
      "decoded.type.remark.peak_wind": "Remark - peak wind",
      "decoded.type.remark.wind_shift": "Remark - wind shift",
      "decoded.type.remark.site_wind": "Remark - wind at another point",
      "decoded.type.remark.visibility": "Remark - visibility",
      "decoded.type.remark.ceiling": "Remark - ceiling",
      "decoded.type.remark.lightning": "Remark - lightning",
      "decoded.type.remark.significant_cloud": "Remark - significant weather or cloud",
      "decoded.type.remark.begin_end": "Remark - weather begin/end times",
      "decoded.type.remark.hail": "Remark - hail",
      "decoded.type.remark.obscuration": "Remark - obscuration",
      "decoded.type.remark.variable_sky": "Remark - variable sky",
      "decoded.type.remark.cloud_types": "Remark - cloud types",
      "decoded.type.remark.pressure_tendency": "Remark - pressure tendency",
      "decoded.type.remark.slp": "Remark - sea-level pressure",
      "decoded.type.remark.station_pressure": "Remark - aerodrome pressure",
      "decoded.type.remark.density_altitude": "Remark - density altitude",
      "decoded.type.remark.precip_1h": "Remark - hourly precipitation",
      "decoded.type.remark.precip_6h": "Remark - 3/6 h precipitation",
      "decoded.type.remark.precip_24h": "Remark - 24 h precipitation",
      "decoded.type.remark.precip_regional": "Remark - precipitation",
      "decoded.type.remark.snow": "Remark - snow",
      "decoded.type.remark.icing": "Remark - ice accretion",
      "decoded.type.remark.sunshine": "Remark - sunshine",
      "decoded.type.remark.precise_temp": "Remark - precise temperature",
      "decoded.type.remark.extreme_temp": "Remark - maximum/minimum temperature",
      "decoded.type.remark.sensor": "Remark - sensor status",
      "decoded.type.remark.station_status": "Remark - station status",
      "decoded.type.remark.maintenance": "Remark - maintenance",
      "decoded.type.remark.hazard": "Remark - operational hazard",
      "decoded.type.remark.abbreviation": "Remark - abbreviation",
      "decoded.type.remark.other": "Additional remark",

      // Decodificador: peças reutilizáveis
      "decoded.sentence": "{{text}}.",
      "decoded.list.and": "and",
      "decoded.qty.more": "more than {{value}}",
      "decoded.qty.less": "less than {{value}}",
      "decoded.qty.unknown": "not reported",
      "decoded.unit.kt": "knots",
      "decoded.unit.mps": "meters per second",
      "decoded.unit.kmh": "kilometers per hour",
      "decoded.unit.m": "meters",
      "decoded.unit.ft": "feet",
      "decoded.time.full": "at {{hour}}:{{minute}} UTC",
      "decoded.time.minute": "at {{minute}} minutes past the hour",

      // Decodificador: identificação
      "decoded.report.METAR": "Routine aerodrome weather report.",
      "decoded.report.SPECI": "Special weather report, issued outside the routine schedule because conditions changed significantly.",
      "decoded.auto": "Report generated by an automated station, with no human intervention.",
      "decoded.correction": "Corrected report, replacing a previous one.",
      "decoded.nil": "METAR not available for this station at the reported time.",
      "decoded.station": "ICAO code of the weather station or aerodrome: {{icao}}.",
      "decoded.date_time": "Observation taken on day {{day}} at {{hour}}:{{minute}} UTC.",
      "decoded.date_time.invalid": "Invalid date or time: the group must contain day (01 to 31), hour (00 to 23) and minute (00 to 59). Check the original report.",
      "decoded.remarks_start": "From this point on, the METAR carries additional remarks for national use, which vary by country.",
      "decoded.missing_data": "Data missing from this group (M = missing).",
      "decoded.unknown": "This part does not match a known METAR pattern. It may be a typing error in the original report.",
      "decoded.typo.vv": "Group {{code}} does not match the METAR standard. The intended code may have been {{suggestion}} (vertical visibility).",

      // Decodificador: vento
      "decoded.wind": "Wind {{direction}}, speed {{speed}} {{unit}}.",
      "decoded.wind.direction": "from {{degrees}}°",
      "decoded.wind.variable": "from variable directions",
      "decoded.wind.direction.missing": "from an unreported direction",
      "decoded.wind.gust": "Gusts of {{speed}} {{unit}}.",
      "decoded.wind.calm": "Calm wind (less than 1 knot).",
      "decoded.wind.missing": "Wind not reported or unavailable.",
      "decoded.wind.estimated": "Estimated value.",
      "decoded.wind.invalid": "Invalid wind direction (above 360°). Check the original report.",
      "decoded.wind.variation": "Wind direction varying between {{from}}° and {{to}}°.",
      "decoded.wind_shear.all": "Wind shear on all runways.",
      "decoded.wind_shear.runway": "Wind shear on runway {{runways}}.",
      "decoded.wind_shear.unspecified": "Wind shear reported.",
      "decoded.wind_shear.takeoff": "On the take-off path.",
      "decoded.wind_shear.landing": "On the landing path.",

      // Decodificador: visibilidade
      "decoded.cavok": "Visibility of 10 km or more, no clouds of operational significance and no significant weather.",
      "decoded.visibility.meters": "Prevailing horizontal visibility of {{meters}} meters.",
      "decoded.visibility.max": "Horizontal visibility of 10 km or more.",
      "decoded.visibility.zero": "Horizontal visibility below 50 meters.",
      "decoded.visibility.km": "Horizontal visibility of {{km}} km.",
      "decoded.visibility.missing": "Visibility not reported or unavailable.",
      "decoded.visibility.ndv": "NDV: the automatic sensor cannot report directional variations.",
      "decoded.visibility.miles": "Horizontal visibility of {{miles}} statute mile(s), approximately {{km}} km.",
      "decoded.visibility.directional": "Minimum horizontal visibility of {{meters}} meters to the {{direction}}.",
      "decoded.rvr": "Visual range on runway {{runway}}: {{value}} {{unit}}.",
      "decoded.rvr.variable": "Visual range on runway {{runway}}: varying from {{from}} to {{to}} {{unit}}.",
      "decoded.rvr.missing": "Visual range on runway {{runway}}: not reported.",
      "decoded.rvr.tendency.U": "Tendency: increasing.",
      "decoded.rvr.tendency.D": "Tendency: decreasing.",
      "decoded.rvr.tendency.N": "Tendency: no significant change.",

      // Decodificador: tempo presente e recente (tabela 4678)
      "decoded.wx.light": "light {{phenomenon}}",
      "decoded.wx.moderate": "moderate {{phenomenon}}",
      "decoded.wx.heavy": "heavy {{phenomenon}}",
      "decoded.wx.VC": "{{phenomenon}} in the vicinity of the aerodrome (between 8 and 16 km)",
      "decoded.wx.recent": "Occurred since the last report, but not at the time of observation: {{phenomenon}}.",
      "decoded.wx.recent.missing": "Recent weather not reported by the automated station.",
      "decoded.wx.missing": "Present weather not reported by the automated station.",
      "decoded.wx.TS": "thunderstorm with {{phenomenon}}",
      "decoded.wx.TS.alone": "thunderstorm",
      "decoded.wx.SH": "showers of {{phenomenon}}",
      "decoded.wx.SH.alone": "showers",
      "decoded.wx.FZ": "freezing {{phenomenon}}",
      "decoded.wx.MI": "shallow {{phenomenon}} (up to 2 m above ground)",
      "decoded.wx.BC": "patches of {{phenomenon}}",
      "decoded.wx.PR": "partial {{phenomenon}} (covering part of the aerodrome)",
      "decoded.wx.BL": "blowing {{phenomenon}} (2 m or more above ground)",
      "decoded.wx.DR": "low drifting {{phenomenon}} (less than 2 m above ground)",
      "decoded.wx.tornado": "tornado or waterspout",
      "decoded.wx.DZ": "drizzle",
      "decoded.wx.RA": "rain",
      "decoded.wx.SN": "snow",
      "decoded.wx.SG": "snow grains",
      "decoded.wx.IC": "ice crystals",
      "decoded.wx.PL": "ice pellets",
      "decoded.wx.GR": "hail",
      "decoded.wx.GS": "small hail and/or snow pellets",
      "decoded.wx.UP": "unidentified precipitation",
      "decoded.wx.BR": "mist",
      "decoded.wx.FG": "fog",
      "decoded.wx.FU": "smoke",
      "decoded.wx.VA": "volcanic ash",
      "decoded.wx.DU": "widespread dust",
      "decoded.wx.SA": "sand",
      "decoded.wx.HZ": "haze",
      "decoded.wx.PY": "spray",
      "decoded.wx.PO": "dust or sand whirls",
      "decoded.wx.SQ": "squall (sudden strong increase in wind)",
      "decoded.wx.FC": "funnel cloud",
      "decoded.wx.SS": "sandstorm",
      "decoded.wx.DS": "duststorm",

      // Decodificador: nuvens
      "decoded.cloud.FEW": "few clouds (1 to 2 oktas)",
      "decoded.cloud.SCT": "scattered clouds (3 to 4 oktas)",
      "decoded.cloud.BKN": "broken clouds (5 to 7 oktas)",
      "decoded.cloud.OVC": "overcast (8 oktas)",
      "decoded.cloud.amount.missing": "clouds of unreported amount",
      "decoded.cloud.layer": "{{cover}}, base at {{feet}} feet.",
      "decoded.cloud.layer.surface": "{{cover}}, base below 100 feet.",
      "decoded.cloud.layer.unknown_height": "{{cover}}, base height not reported.",
      "decoded.cloud.missing": "Cloud information not reported by the automated station.",
      "decoded.cloud.convective_only": "Amount and base height not determined.",
      "decoded.cloud.type.CB": "Cumulonimbus (CB) present.",
      "decoded.cloud.type.TCU": "Towering cumulus (TCU) present.",
      "decoded.cloud.type.missing": "Cloud type not detected by the automated station.",
      "decoded.sky.SKC": "Clear sky, no clouds.",
      "decoded.sky.CLR": "No clouds detected below 12,000 feet by the automated station.",
      "decoded.sky.NSC": "No clouds of operational significance.",
      "decoded.sky.NCD": "No clouds detected by the automated station.",
      "decoded.vv": "Sky obscured, vertical visibility of {{feet}} feet.",
      "decoded.vv.zero": "Sky obscured, vertical visibility below 100 feet.",
      "decoded.vv.missing": "Sky obscured, vertical visibility not reported.",

      // Decodificador: temperatura, pressão e mar
      "decoded.temp": "Air temperature: {{air}}. Dew point: {{dew}}.",
      "decoded.temp.celsius": "{{degrees}} °C",
      "decoded.temp.minus_zero": "0 °C (slightly negative, between -0.5 °C and 0 °C)",
      "decoded.temp.missing": "Temperature and dew point not reported.",
      "decoded.pressure.hpa": "QNH {{hpa}} hPa.",
      "decoded.pressure.inhg": "Altimeter setting {{inches}} inHg, approximately {{hpa}} hPa.",
      "decoded.pressure.missing": "Atmospheric pressure not reported or unavailable.",
      "decoded.sea.temp": "Sea-surface temperature: {{degrees}} °C.",
      "decoded.sea.temp.missing": "Sea-surface temperature not reported.",
      "decoded.sea.height": "Significant wave height: {{meters}} m.",
      "decoded.sea.height.missing": "Wave height not reported.",
      "decoded.sea.state.0": "Sea state: calm, glassy (0 m).",
      "decoded.sea.state.1": "Sea state: calm, rippled (0 to 0.1 m).",
      "decoded.sea.state.2": "Sea state: smooth, wavelets (0.1 to 0.5 m).",
      "decoded.sea.state.3": "Sea state: slight (0.5 to 1.25 m).",
      "decoded.sea.state.4": "Sea state: moderate (1.25 to 2.5 m).",
      "decoded.sea.state.5": "Sea state: rough (2.5 to 4 m).",
      "decoded.sea.state.6": "Sea state: very rough (4 to 6 m).",
      "decoded.sea.state.7": "Sea state: high (6 to 9 m).",
      "decoded.sea.state.8": "Sea state: very high (9 to 14 m).",
      "decoded.sea.state.9": "Sea state: phenomenal (over 14 m).",
      "decoded.sea.state.missing": "Sea state not reported.",

      // Decodificador: estado da pista (tabelas 0919, 0519, 1079 e 0366)
      "decoded.runway_state.runway": "Runway {{runway}}.",
      "decoded.runway_state.all": "All runways.",
      "decoded.runway_state.repeated": "Repetition of the last report, no new data.",
      "decoded.runway_state.cleared": "Contamination has ceased, runway cleared.",
      "decoded.runway_state.closed": "Aerodrome closed due to snow.",
      "decoded.deposit.0": "Clear and dry.",
      "decoded.deposit.1": "Damp.",
      "decoded.deposit.2": "Wet or with water patches.",
      "decoded.deposit.3": "Rime or frost covered.",
      "decoded.deposit.4": "Dry snow.",
      "decoded.deposit.5": "Wet snow.",
      "decoded.deposit.6": "Slush.",
      "decoded.deposit.7": "Ice.",
      "decoded.deposit.8": "Compacted or rolled snow.",
      "decoded.deposit.9": "Frozen ruts or ridges.",
      "decoded.deposit.missing": "Type of deposit not reported.",
      "decoded.extent.1": "Up to 10% of the runway covered.",
      "decoded.extent.2": "11% to 25% of the runway covered.",
      "decoded.extent.5": "26% to 50% of the runway covered.",
      "decoded.extent.9": "51% to 100% of the runway covered.",
      "decoded.extent.missing": "Extent of coverage not reported.",
      "decoded.depth.trace": "Deposit depth less than 1 mm.",
      "decoded.depth.mm": "Deposit depth of {{value}} mm.",
      "decoded.depth.cm": "Deposit depth of {{value}} cm.",
      "decoded.depth.max": "Deposit depth of 40 cm or more.",
      "decoded.depth.closed": "Runway not operational due to snow, ice or clearance.",
      "decoded.depth.missing": "Depth not significant or not measurable.",
      "decoded.braking.coefficient": "Friction coefficient of {{value}}.",
      "decoded.braking.91": "Braking action poor.",
      "decoded.braking.92": "Braking action medium/poor.",
      "decoded.braking.93": "Braking action medium.",
      "decoded.braking.94": "Braking action medium/good.",
      "decoded.braking.95": "Braking action good.",
      "decoded.braking.99": "Braking figures unreliable.",
      "decoded.braking.missing": "Braking conditions not reported.",

      // Decodificador: código de cores militar (OTAN)
      "decoded.color.BLU": "BLU (blue): best condition on the military ceiling and visibility scale.",
      "decoded.color.WHT": "WHT (white): second-best condition on the military ceiling and visibility scale.",
      "decoded.color.GRN": "GRN (green): intermediate condition on the military ceiling and visibility scale.",
      "decoded.color.YLO": "YLO (yellow): degraded condition on the military ceiling and visibility scale.",
      "decoded.color.YLO1": "YLO1 (yellow 1): degraded condition, upper yellow band.",
      "decoded.color.YLO2": "YLO2 (yellow 2): degraded condition, lower yellow band.",
      "decoded.color.AMB": "AMB (amber): very low ceiling and visibility on the military scale.",
      "decoded.color.RED": "RED (red): worst condition on the military ceiling and visibility scale.",
      "decoded.color.BLACK": "BLACK: aerodrome unavailable for reasons other than weather.",

      // Decodificador: tendência
      "decoded.trend.NOSIG": "No significant change expected in the next 2 hours.",
      "decoded.trend.TEMPO": "Temporary fluctuations expected, lasting less than 1 hour each. The following groups describe these conditions.",
      "decoded.trend.BECMG": "Change in conditions expected. The following groups describe what they should become.",
      "decoded.trend.NSW": "Significant weather expected to end.",
      "decoded.trend.PROB": "{{percent}}% probability of the following conditions.",
      "decoded.trend.FM": "From {{hour}}:{{minute}} UTC.",
      "decoded.trend.FM_day": "From day {{day}} at {{hour}}:{{minute}} UTC.",
      "decoded.trend.TL": "Until {{hour}}:{{minute}} UTC.",
      "decoded.trend.AT": "At {{hour}}:{{minute}} UTC.",

      // Decodificador: localização nas observações
      "decoded.place.N": "north",
      "decoded.place.NE": "northeast",
      "decoded.place.E": "east",
      "decoded.place.SE": "southeast",
      "decoded.place.S": "south",
      "decoded.place.SW": "southwest",
      "decoded.place.W": "west",
      "decoded.place.NW": "northwest",
      "decoded.place.DSNT": "distant",
      "decoded.place.VC": "in the vicinity",
      "decoded.place.OHD": "overhead",
      "decoded.place.ALQDS": "in all quadrants",
      "decoded.place.AND": "and",
      "decoded.place.MOV": "moving",
      "decoded.place.range": "{{from}} to {{to}}",

      // Decodificador: observações (RMK)
      "decoded.remark.other": "Additional remark with no international standard. Its meaning may be regional or station-specific.",
      "decoded.remark.located": "{{what}}: {{where}}.",
      "decoded.remark.for_runway": "For runway {{runway}}.",
      "decoded.remark.sector": "Sector: {{where}}.",
      "decoded.remark.AO1": "Automated station without a precipitation discriminator.",
      "decoded.remark.AO2": "Automated station with a precipitation discriminator.",
      "decoded.remark.TORNADO": "tornado",
      "decoded.remark.FUNNEL_CLOUD": "funnel cloud",
      "decoded.remark.WATERSPOUT": "waterspout",
      "decoded.remark.began": "Began: {{phenomenon}}, {{time}}.",
      "decoded.remark.ended": "Ended: {{phenomenon}}, {{time}}.",
      "decoded.remark.peak_wind": "Peak wind from {{direction}}° at {{speed}} knots, {{time}}.",
      "decoded.remark.wind_shift": "Wind shift began {{time}}.",
      "decoded.remark.wind.runway": "Wind measured at runway {{runway}}.",
      "decoded.remark.wind.height": "Wind measured at {{feet}} feet.",
      "decoded.remark.wind.ARP": "Wind measured at the aerodrome reference point.",
      "decoded.remark.wind.TDZ": "Wind measured at the touchdown zone.",
      "decoded.remark.wind.MID": "Wind measured at mid-runway.",
      "decoded.remark.wind.END": "Wind measured at the runway end.",
      "decoded.remark.vis.TWR": "Visibility observed from the tower: {{miles}} statute mile(s).",
      "decoded.remark.vis.SFC": "Surface visibility: {{miles}} statute mile(s).",
      "decoded.remark.vis.min": "Minimum visibility of {{meters}} meters.",
      "decoded.remark.vis.min_max": "Minimum visibility of 10 km or more.",
      "decoded.remark.vis.variable": "Prevailing visibility varying between {{from}} and {{to}} statute mile(s).",
      "decoded.remark.vis.sector": "Visibility of {{miles}} statute mile(s), sector: {{where}}.",
      "decoded.remark.vis.runway": "Visibility of {{miles}} statute mile(s) at runway {{runway}}.",
      "decoded.remark.cig": "Ceiling of {{feet}} feet at a second measuring location.",
      "decoded.remark.cig.variable": "Ceiling varying between {{from}} and {{to}} feet.",
      "decoded.remark.qbb": "Cloud base height: {{meters}} meters (QBB).",
      "decoded.remark.lightning": "lightning observed",
      "decoded.remark.lightning.OCNL": "Frequency: occasional.",
      "decoded.remark.lightning.FRQ": "Frequency: frequent.",
      "decoded.remark.lightning.CONS": "Frequency: continuous.",
      "decoded.remark.lightning.types": "Type: {{types}}.",
      "decoded.remark.lightning.IC": "in-cloud",
      "decoded.remark.lightning.CC": "cloud-to-cloud",
      "decoded.remark.lightning.CG": "cloud-to-ground",
      "decoded.remark.lightning.CA": "cloud-to-air",
      "decoded.remark.sig.TS": "thunderstorm",
      "decoded.remark.sig.CB": "cumulonimbus",
      "decoded.remark.sig.CBMAM": "cumulonimbus mammatus",
      "decoded.remark.sig.TCU": "towering cumulus",
      "decoded.remark.sig.ACC": "altocumulus castellanus",
      "decoded.remark.sig.ACSL": "altocumulus standing lenticular",
      "decoded.remark.sig.SCSL": "stratocumulus standing lenticular",
      "decoded.remark.sig.CCSL": "cirrocumulus standing lenticular",
      "decoded.remark.sig.ROTOR_CLD": "rotor cloud",
      "decoded.remark.sig.VIRGA": "virga (precipitation not reaching the ground)",
      "decoded.remark.hail": "Largest hailstone {{inches}} inch(es) in diameter (about {{mm}} mm).",
      "decoded.remark.obscuration": "Layer composed of {{phenomenon}}.",
      "decoded.remark.mt_obsc": "Mountains obscured.",
      "decoded.remark.obst_obsc": "Obstacles obscured.",
      "decoded.remark.variable_sky": "Sky cover varying between {{from}} and {{to}}.",
      "decoded.remark.variable_sky.height": "Layer at {{feet}} feet.",
      "decoded.remark.cloud_level.low": "Low clouds: {{clouds}}.",
      "decoded.remark.cloud_level.middle": "Middle clouds: {{clouds}}.",
      "decoded.remark.cloud_level.high": "High clouds: {{clouds}}.",
      "decoded.remark.cloud_opacity": "{{genus}} covering {{oktas}}/8 of the sky",
      "decoded.remark.cloud_layer": "{{genus}} covering {{oktas}}/8 of the sky, base at {{feet}} feet.",
      "decoded.remark.cloud_trace": "{{genus}}: trace amount.",
      "decoded.remark.PRESRR": "Atmospheric pressure rising rapidly.",
      "decoded.remark.PRESFR": "Atmospheric pressure falling rapidly.",
      "decoded.remark.slp": "Sea-level pressure of {{hpa}} hPa.",
      "decoded.remark.tendency": "3-hour pressure change: {{change}} hPa.",
      "decoded.remark.tendency.0": "Increasing, then decreasing.",
      "decoded.remark.tendency.1": "Increasing, then steady or increasing more slowly.",
      "decoded.remark.tendency.2": "Increasing.",
      "decoded.remark.tendency.3": "Decreasing or steady, then increasing; or increasing more rapidly.",
      "decoded.remark.tendency.4": "Steady.",
      "decoded.remark.tendency.5": "Decreasing, then increasing.",
      "decoded.remark.tendency.6": "Decreasing, then steady or decreasing more slowly.",
      "decoded.remark.tendency.7": "Decreasing.",
      "decoded.remark.tendency.8": "Steady or increasing, then decreasing; or decreasing more rapidly.",
      "decoded.remark.tendency.missing": "Pressure tendency not reported.",
      "decoded.remark.qfe.mmhg": "Pressure at aerodrome level (QFE): {{mmhg}} mmHg, equivalent to {{hpa}} hPa.",
      "decoded.remark.qfe.hpa": "Pressure at aerodrome level (QFE): {{hpa}} hPa.",
      "decoded.remark.qnh.mmhg": "QNH in mmHg: {{mmhg}}, approximately {{hpa}} hPa.",
      "decoded.remark.density_alt": "Density altitude of {{feet}} feet.",
      "decoded.remark.precip.1h": "Precipitation since the last hourly report: {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.precip.6h": "Precipitation in the past 6 hours (00, 06, 12 and 18 UTC reports) or 3 hours (03, 09, 15 and 21 UTC): {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.precip.24h": "Precipitation in the past 24 hours: {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.precip.trace": "Trace of precipitation, too small to measure.",
      "decoded.remark.precip.missing": "Amount not determined.",
      "decoded.remark.pp": "Accumulated precipitation: reported value {{value}}, in the unit used by the local service.",
      "decoded.remark.pp.none": "No accumulated precipitation.",
      "decoded.remark.snincr": "Snow increasing rapidly: {{hour}} inch(es) in the past hour, {{total}} on the ground.",
      "decoded.remark.snow_depth": "Snow depth on the ground: {{inches}} inch(es) ({{cm}} cm).",
      "decoded.remark.snow_water": "Water equivalent of snow on the ground: {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.snowfall_6h": "6-hour snowfall: {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.sog": "Snow on the ground: reported value {{value}}, in the unit used by the local service.",
      "decoded.remark.icing": "Ice accretion in {{hours}} hour(s): {{inches}} inch(es) ({{mm}} mm).",
      "decoded.remark.icing.trace": "Ice accretion in {{hours}} hour(s): trace.",
      "decoded.remark.sunshine": "Sunshine duration: {{minutes}} minutes.",
      "decoded.remark.temp": "Precise air temperature: {{degrees}} °C.",
      "decoded.remark.dew": "Precise dew point: {{degrees}} °C.",
      "decoded.remark.temp.max6h": "Maximum temperature in the past 6 hours: {{degrees}} °C.",
      "decoded.remark.temp.min6h": "Minimum temperature in the past 6 hours: {{degrees}} °C.",
      "decoded.remark.temp.24h": "24-hour temperatures: maximum {{max}} °C and minimum {{min}} °C.",
      "decoded.remark.TX": "Maximum temperature: {{degrees}} °C.",
      "decoded.remark.TN": "Minimum temperature: {{degrees}} °C.",
      "decoded.remark.RVRNO": "Runway visual range (RVR) not available.",
      "decoded.remark.PWINO": "Precipitation identifier sensor not available.",
      "decoded.remark.PNO": "Precipitation amount not available.",
      "decoded.remark.FZRANO": "Freezing rain sensor not available.",
      "decoded.remark.TSNO": "Thunderstorm information not available.",
      "decoded.remark.SLPNO": "Sea-level pressure not available.",
      "decoded.remark.VISNO": "Visibility at the secondary location not available.",
      "decoded.remark.CHINO": "Sky condition at the secondary location not available.",
      "decoded.remark.missing": "Missing data: {{field}}.",
      "decoded.remark.estimated": "Estimated value: {{field}}.",
      "decoded.remark.maintenance": "The automated station needs maintenance.",
      "decoded.remark.NOSPECI": "This station does not issue special reports (SPECI).",
      "decoded.remark.RTD": "Routine delayed observation.",
      "decoded.remark.LAST": "Last observation before a break in coverage.",
      "decoded.remark.ACFT_MSHP": "Aircraft mishap.",
      "decoded.remark.bird": "Bird hazard.",
      "decoded.field.VIS": "visibility",
      "decoded.field.WX": "present weather",
      "decoded.field.CLD": "clouds",
      "decoded.field.T": "temperature",
      "decoded.field.TD": "dew point",
      "decoded.field.PRES": "pressure",
      "decoded.field.SLP": "sea-level pressure",
      "decoded.field.RVR": "runway visual range",
      "decoded.field.WND": "wind",
      "decoded.field.PCPN": "precipitation",
      "decoded.field.ICG": "icing",
      "decoded.field.DENSITY_ALT": "density altitude",
      "decoded.field.ALSTG": "altimeter setting",
      "decoded.field.ALSTG_SLP": "altimeter setting and sea-level pressure",

      // Decodificador: gêneros e códigos sinóticos de nuvens (tabelas 0513, 0515 e 0509)
      "decoded.genus.CF": "Cumulus fractus",
      "decoded.genus.SF": "Stratus fractus",
      "decoded.genus.CU": "Cumulus",
      "decoded.genus.TCU": "Towering cumulus",
      "decoded.genus.CB": "Cumulonimbus",
      "decoded.genus.SC": "Stratocumulus",
      "decoded.genus.ST": "Stratus",
      "decoded.genus.NS": "Nimbostratus",
      "decoded.genus.AS": "Altostratus",
      "decoded.genus.AC": "Altocumulus",
      "decoded.genus.ACC": "Altocumulus castellanus",
      "decoded.genus.CI": "Cirrus",
      "decoded.genus.CS": "Cirrostratus",
      "decoded.genus.CC": "Cirrocumulus",
      "decoded.synoptic.none": "none",
      "decoded.synoptic.hidden": "not visible",
      "decoded.synoptic.low.1": "Cumulus humilis or fractus",
      "decoded.synoptic.low.2": "Cumulus mediocris or congestus",
      "decoded.synoptic.low.3": "Cumulonimbus calvus",
      "decoded.synoptic.low.4": "Stratocumulus formed from Cumulus",
      "decoded.synoptic.low.5": "Stratocumulus",
      "decoded.synoptic.low.6": "Stratus nebulosus or fractus",
      "decoded.synoptic.low.7": "Stratus fractus or Cumulus fractus of bad weather",
      "decoded.synoptic.low.8": "Cumulus and Stratocumulus at different levels",
      "decoded.synoptic.low.9": "Cumulonimbus capillatus",
      "decoded.synoptic.middle.1": "Altostratus translucidus",
      "decoded.synoptic.middle.2": "Altostratus opacus or Nimbostratus",
      "decoded.synoptic.middle.3": "Altocumulus translucidus at a single level",
      "decoded.synoptic.middle.4": "patches of continually changing Altocumulus",
      "decoded.synoptic.middle.5": "Altocumulus in bands, invading the sky",
      "decoded.synoptic.middle.6": "Altocumulus formed from Cumulus or Cumulonimbus",
      "decoded.synoptic.middle.7": "layered Altocumulus, or with Altostratus or Nimbostratus",
      "decoded.synoptic.middle.8": "Altocumulus castellanus or floccus",
      "decoded.synoptic.middle.9": "Altocumulus of a chaotic sky",
      "decoded.synoptic.high.1": "Cirrus fibratus",
      "decoded.synoptic.high.2": "Cirrus spissatus in patches",
      "decoded.synoptic.high.3": "Cirrus spissatus formed from Cumulonimbus",
      "decoded.synoptic.high.4": "Cirrus invading the sky",
      "decoded.synoptic.high.5": "Cirrus and Cirrostratus invading the sky, below 45° above the horizon",
      "decoded.synoptic.high.6": "Cirrus and Cirrostratus invading the sky, beyond 45° above the horizon",
      "decoded.synoptic.high.7": "Cirrostratus covering the whole sky",
      "decoded.synoptic.high.8": "Cirrostratus covering part of the sky",
      "decoded.synoptic.high.9": "Cirrocumulus",

      // Decodificador: abreviaturas avulsas
      "decoded.abbr.ALSTG": "Altimeter setting.",
      "decoded.abbr.APCH": "Approach.",
      "decoded.abbr.APRNT": "Apparent.",
      "decoded.abbr.APRX": "Approximately.",
      "decoded.abbr.CIG": "Ceiling.",
      "decoded.abbr.CLD": "Cloud.",
      "decoded.abbr.CONS": "Continuous.",
      "decoded.abbr.DSIPTG": "Dissipating.",
      "decoded.abbr.DSNT": "Distant.",
      "decoded.abbr.ESTMD": "Estimated value.",
      "decoded.abbr.FIBI": "Filed but impracticable to transmit.",
      "decoded.abbr.FIRST": "First observation after a break in coverage.",
      "decoded.abbr.FROIN": "Frost on the station's icing indicator.",
      "decoded.abbr.FROPA": "Frontal passage.",
      "decoded.abbr.FRQ": "Frequent.",
      "decoded.abbr.HLSTO": "Hailstone.",
      "decoded.abbr.HZY": "Hazy.",
      "decoded.abbr.INCRG": "Increasing.",
      "decoded.abbr.INTMT": "Intermittent.",
      "decoded.abbr.ISOL": "Isolated.",
      "decoded.abbr.LWR": "Lower.",
      "decoded.abbr.MISG": "Missing data.",
      "decoded.abbr.MOV": "Moving.",
      "decoded.abbr.MT": "Mountains.",
      "decoded.abbr.OBSC": "Obscured.",
      "decoded.abbr.OCNL": "Occasional.",
      "decoded.abbr.OHD": "Overhead.",
      "decoded.abbr.OVR": "Over.",
      "decoded.abbr.PCPN": "Precipitation.",
      "decoded.abbr.PRES": "Pressure.",
      "decoded.abbr.RTS": "Station returned to service.",
      "decoded.abbr.SFC": "Surface.",
      "decoded.abbr.STN": "Station.",
      "decoded.abbr.TWR": "Control tower.",
      "decoded.abbr.UNKN": "Unknown.",
      "decoded.abbr.VIS": "Visibility.",
      "decoded.abbr.WND": "Wind.",

      // Página de fontes
      "meta.title.sources": "Sources and References | DecMET",
      "meta.description.sources": "See the sources behind DecMET: the REDEMET and NOAA APIs, the OurAirports aerodrome database and the official documents used to decode METARs.",
      "nav.sources": "Sources and references",
      "sources.hero.eyebrow": "Transparency",
      "sources.hero.heading": "DecMET sources and references",
      "sources.hero.subtitle": "Where the data and the decoding rules come from",
      "sources.hero.body": "This page lists the APIs we query, the aerodrome database and the technical documents used on this site.",
      "sources.notice.heading": "Educational use",
      "sources.notice.body": "DecMET is an independent study and reference tool, not affiliated with the institutions listed here. It does not replace official channels for flight planning: always confirm the information with REDEMET, AISWEB or the official service of the country concerned.",
      "sources.usedIn": "Used in:",
      "sources.apis.heading": "Weather APIs",
      "sources.redemet.title": "REDEMET (DECEA)",
      "sources.redemet.body": "Meteorology network of the Brazilian Aeronautical Command. It is the main source of METARs for Brazilian aerodromes (codes starting with SB, SD, SI, SJ, SN, SS and SW).",
      "sources.redemet.link": "REDEMET website",
      "sources.noaa.title": "Aviation Weather Center (NOAA)",
      "sources.noaa.body": "Public API of the United States weather service. It provides METARs for all other countries and acts as a fallback when REDEMET does not return a report.",
      "sources.noaa.link": "API documentation",
      "sources.airports.heading": "Aerodrome and ICAO code database",
      "sources.ourairports.title": "OurAirports",
      "sources.ourairports.body": "The ICAO code search uses a processed copy of the open OurAirports database, added to this site in July 2026. The data is in the public domain and provided with no guarantee of accuracy.",
      "sources.ourairports.treatment": "How DecMET processed it",
      "sources.ourairports.step1": "We kept only records with a name and a four-letter code, which leaves about 22,000 aerodromes.",
      "sources.ourairports.step2": "We use the ICAO code given in the database; when it is missing, we use the four-letter GPS code.",
      "sources.ourairports.step3": "We reduced the fields to what the search needs and converted everything into a lightweight file that is searched in your own browser.",
      "sources.ourairports.warning": "Because it is a community-maintained copy that is not updated in real time, some aerodromes may be new, closed or changed. For official Brazilian data, check AISWEB.",
      "sources.ourairports.link": "OurAirports open data",
      "sources.ourairports.aisweb": "AISWEB (DECEA)",
      "sources.docs.heading": "Documents used for decoding",
      "sources.docs.intro": "The decoder rules were written from these documents. We state the edition we consulted, because standards may be updated.",
      "sources.fca.title": "DECEA FCA 105-3",
      "sources.fca.body": "Brazilian reference for reading METAR and SPECI codes. Edition consulted: 2012.",
      "sources.fca.link": "DECEA publications",
      "sources.wmo.title": "WMO-No. 306, Manual on Codes, Volume I.1",
      "sources.wmo.body": "International definition of METAR and of the tables for present weather, sea state and runway state. Edition consulted: 1995, with supplements.",
      "sources.wmo.link": "Manual in the WMO library",
      "sources.faa.title": "FAA JO 7900.5E, Surface Weather Observing",
      "sources.faa.body": "Format of United States remarks (RMK group). The rules were written from edition 7900.5D and compared with 7900.5E, which replaced it in 2020.",
      "sources.faa.link": "Open document (PDF)",
      "sources.asos.title": "ASOS decoding guide (NWS/FAA)",
      "sources.asos.body": "Key for reading reports issued by automated stations in the United States.",
      "sources.asos.link": "ASOS program page",
      "sources.limits.heading": "Decoding limits",
      "sources.limits.body": "Some countries and stations use their own codes or free text in remarks. When there is no reliable definition, the decoder says the group was not identified or has a local meaning instead of guessing.",
      "sources.reviewed": "Sources checked in December 2026.",
    },
  };

  // ========== FUNÇÕES BÁSICAS ==========
  function normalizeLanguage(lang) {
    return SUPPORTED_LANGUAGES.includes(lang) ? lang : DEFAULT_LANGUAGE;
  }

  function getCurrentLanguage() {
    try {
      return normalizeLanguage(
        localStorage.getItem(STORAGE_KEY) || DEFAULT_LANGUAGE,
      );
    } catch (error) {
      return DEFAULT_LANGUAGE;
    }
  }

  function t(key) {
    const language = getCurrentLanguage();
    return (
      translations[language]?.[key] ??
      translations[DEFAULT_LANGUAGE]?.[key] ??
      key
    );
  }

  function setLanguage(lang) {
    const language = normalizeLanguage(lang);
    try {
      localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      console.warn("Could not persist DecMET language:", error);
    }
    translatePage();
    window.dispatchEvent(
      new CustomEvent("decmet:languagechange", { detail: { language } }),
    );
  }

  // ========== FUNÇÕES DE UI (LANGUAGE SWITCHER) ==========
  function syncLanguageControls(root = document) {
    const language = getCurrentLanguage();
    root.querySelectorAll("[data-language-switcher]").forEach((switcher) => {
      switcher.setAttribute("aria-label", t("common.language.label"));
    });
    root.querySelectorAll("[data-language-option]").forEach((button) => {
      const isActive = button.dataset.languageOption === language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  function ensureLanguageSwitcher() {
    if (document.querySelector("[data-language-switcher]")) return;
    const container = document.createElement("div");
    container.className = "language-switcher";
    container.dataset.languageSwitcher = "";
    container.setAttribute("aria-label", t("common.language.label"));
    container.innerHTML = `
      <button type="button" data-language-option="pt-BR">${t("common.language.pt")}</button>
      <button type="button" data-language-option="en-US">${t("common.language.en")}</button>
    `;
    container.addEventListener("click", (event) => {
      const button = event.target.closest("[data-language-option]");
      if (button) setLanguage(button.dataset.languageOption);
    });
    document.body.prepend(container);
  }

  // ========== FUNÇÕES DE TRADUÇÃO DA PÁGINA (COM PROTEÇÃO SEO) ==========
  window._dynamicTitleActive = false;
  window._dynamicDescriptionActive = false;

  function translatePage(root = document) {
    const language = getCurrentLanguage();
    document.documentElement.lang = language;

    root.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.dataset.i18n);
    });
    root.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      el.setAttribute("placeholder", t(el.dataset.i18nPlaceholder));
    });
    root.querySelectorAll("[data-i18n-title]").forEach((el) => {
      el.setAttribute("title", t(el.dataset.i18nTitle));
    });
    root.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
      el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
    });
    root.querySelectorAll("[data-i18n-value]").forEach((el) => {
      el.value = t(el.dataset.i18nValue);
    });

    // Título da página (somente se não estiver em modo dinâmico)
    const titleKey = document.documentElement.dataset.i18nTitle;
    if (titleKey && !window._dynamicTitleActive) {
      document.title = t(titleKey);
    }

    // Meta description
    const metaDesc = document.querySelector('meta[name="description"]');
    const descKey = metaDesc?.getAttribute("data-i18n-description");
    if (descKey && !window._dynamicDescriptionActive && metaDesc) {
      metaDesc.content = t(descKey);
    }

    // Open Graph tags
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle && ogTitle.dataset.i18nOgTitle && !window._dynamicTitleActive) {
      ogTitle.content = t(ogTitle.dataset.i18nOgTitle);
    }
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (
      ogDesc &&
      ogDesc.dataset.i18nOgDescription &&
      !window._dynamicDescriptionActive
    ) {
      ogDesc.content = t(ogDesc.dataset.i18nOgDescription);
    }

    // Removemos a classe de bloqueio para revelar o conteúdo traduzido
    document.documentElement.classList.remove("i18n-preparing");

    syncLanguageControls(root);
  }

  // ========== NOVAS FUNÇÕES SEO ==========
  function setDynamicTitleAndDescription(
    titleKey,
    descriptionKey,
    variables = {},
  ) {
    let rawTitle = t(titleKey);
    let rawDesc = t(descriptionKey);
    Object.keys(variables).forEach((key) => {
      rawTitle = rawTitle.replace(
        new RegExp(`{{${key}}}`, "g"),
        variables[key],
      );
      rawDesc = rawDesc.replace(new RegExp(`{{${key}}}`, "g"), variables[key]);
    });
    document.title = rawTitle;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.content = rawDesc;
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = rawTitle;
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = rawDesc;
    window._dynamicTitleActive = true;
    window._dynamicDescriptionActive = true;
  }

  function resetToStaticMeta() {
    window._dynamicTitleActive = false;
    window._dynamicDescriptionActive = false;
    translatePage(); // reaplica as meta tags estáticas do HTML
  }

  // ========== EXPOSIÇÃO GLOBAL ==========
  window.DecMETI18n = {
    ...(window.DecMETI18n || {}),
    t,
    setLanguage,
    getCurrentLanguage,
    translatePage,
    setDynamicTitleAndDescription,
    resetToStaticMeta,
  };

  // ========== INICIALIZAÇÃO ==========
  document.addEventListener("DOMContentLoaded", () => {
    ensureLanguageSwitcher();
    translatePage();
  });
})();
