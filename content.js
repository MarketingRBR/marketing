// Content data for "Universidade RBR" training deck

const deck = [];

deck.push({ type: "title", subtitle: "Marketing Estratégico aplicado ao Mercado Automotivo" });

deck.push({
  type: "agenda", title: "O QUE VOCÊ VAI APRENDER",
  items: [
    { num: 1, label: "Quem é a RBR" },
    { num: 2, label: "O que é Marketing" },
    { num: 3, label: "Marketing dentro da RBR" },
    { num: 4, label: "Mercado Automotivo" },
    { num: 5, label: "Trade Marketing" },
    { num: 6, label: "Atendimento ao Cliente" },
    { num: 7, label: "Café da Manhã" },
    { num: 8, label: "Ornamentação de Clientes" },
    { num: 9, label: "Como Destacar Produtos" },
    { num: 10, label: "Fotografia com Celular" },
    { num: 11, label: "Canva pelo Celular" },
    { num: 12, label: "CapCut Free" },
    { num: 13, label: "Inteligência Artificial" },
    { num: 14, label: "Organização de Eventos" },
    { num: 15, label: "Casos Reais da RBR" },
    { num: 16, label: "Checklists Profissionais" },
  ],
});

// ===================== MÓDULO 1 — QUEM É A RBR =====================
const M1 = "Módulo 1 · Quem é a RBR";
deck.push({ type: "section", num: 1, title: "Quem é a RBR", subtitle: "Nossa história, propósito e estrutura" });
deck.push({ type: "content", module: M1, kicker: "Nossa origem", title: "História da RBR",
  bullets: [
    "Ricardo Bernardino Representações Ltda. nasce da paixão pelo mercado automotivo",
    "Trajetória construída sobre relacionamento próximo com distribuidores e clientes",
    "Crescimento sustentado pela representação de marcas líderes do aftermarket",
    "Hoje, referência em execução comercial e trade marketing no setor",
  ],
  imgHint: "Linha do tempo com fotos históricas da equipe e da sede RBR.",
  note: "Convidar um colaborador antigo para compartilhar memórias da empresa, se possível." });
deck.push({ type: "content", module: M1, kicker: "Nosso norte", title: "Missão, Visão e Valores",
  bullets: [
    "Missão: conectar marcas e clientes com excelência comercial e de marketing",
    "Visão: ser a representação mais admirada do aftermarket automotivo",
    "Valores: ética, dinamismo, parceria, solidez e foco em resultado",
    "Esses pilares orientam toda decisão estratégica da empresa",
  ],
  imgHint: "Infográfico com os três pilares (Missão / Visão / Valores) em ícones.",
});
deck.push({ type: "content", module: M1, kicker: "Por que existimos", title: "Nosso Propósito",
  bullets: [
    "Movimento, progresso e convergência: os mesmos valores da nossa marca",
    "Gerar oportunidades reais para fornecedores e para o canal de distribuição",
    "Ser ponte entre indústria, distribuidor e o consumidor final",
    "Crescer junto com cada parceiro de negócio",
  ],
  imgHint: "As três setas da logo RBR simbolizando evolução e convergência.",
});
deck.push({ type: "content", module: M1, kicker: "Como nos organizamos", title: "Estrutura da Empresa",
  bullets: [
    "Diretoria define direção estratégica e metas de crescimento",
    "Comercial conduz a relação direta com clientes e território",
    "Marketing e Trade sustentam visibilidade, ativação e resultado em PDV",
    "Áreas administrativas garantem suporte operacional a todo o time",
  ],
  imgHint: "Organograma moderno: Diretoria no topo, áreas conectadas por setas RBR.",
});
deck.push({ type: "grid", module: M1, title: "Organograma e Áreas", cols: 3,
  items: [
    { label: "Diretoria", desc: "Direção estratégica e visão de negócio" },
    { label: "Comercial", desc: "Vendas, território e relacionamento" },
    { label: "Marketing", desc: "Branding, conteúdo e campanhas" },
    { label: "Trade Marketing", desc: "Execução em ponto de venda" },
    { label: "Promotores", desc: "Presença ativa no campo" },
    { label: "Administrativo", desc: "Suporte e operações internas" },
  ],
});
deck.push({ type: "content", module: M1, kicker: "Papel de cada área", title: "O Papel do Marketing",
  bullets: [
    "Constrói a percepção de marca da RBR e dos fornecedores representados",
    "Planeja campanhas, eventos, materiais gráficos e comunicação digital",
    "Dá suporte direto ao time comercial com ferramentas e argumentos de venda",
    "Mede resultado e ajusta investimento conforme retorno",
  ],
  imgHint: "Equipe de marketing reunida em planejamento, mood board na parede.",
});
deck.push({ type: "content", module: M1, kicker: "Papel de cada área", title: "O Papel do Comercial e do Trade",
  bullets: [
    "Comercial: relacionamento, negociação e fechamento com o cliente",
    "Trade Marketing: garante que a estratégia chegue até a gôndola",
    "Juntos, traduzem planejamento em vendas reais no território",
    "Trabalho integrado evita retrabalho e fortalece a marca no PDV",
  ],
  imgHint: "Representante comercial em visita a um cliente autopeças.",
});
deck.push({ type: "content", module: M1, kicker: "Papel de cada área", title: "O Papel dos Promotores",
  bullets: [
    "São a presença física da marca dentro do ponto de venda",
    "Garantem exposição correta, organização e reposição de produtos",
    "Constroem relacionamento direto com lojistas e consumidores",
    "Coletam informações valiosas de mercado para Marketing e Comercial",
  ],
  imgHint: "Promotor organizando gôndola de autopeças em loja parceira.",
});
deck.push({ type: "exercise", module: M1, title: "Monte o organograma da sua filial",
  bullets: [
    "Liste todas as áreas e pessoas com quem você trabalha diretamente",
    "Desenhe as conexões entre elas em uma folha ou no Canva",
    "Identifique um ponto de melhoria na comunicação entre áreas",
    "Compartilhe com o grupo em 3 minutos",
  ],
});

// ===================== MÓDULO 2 — O QUE É MARKETING =====================
const M2 = "Módulo 2 · O que é Marketing";
deck.push({ type: "section", num: 2, title: "O que é Marketing", subtitle: "Conceitos fundamentais aplicados ao aftermarket" });
deck.push({ type: "content", module: M2, kicker: "Conceito", title: "O que é Marketing, afinal?",
  bullets: [
    "Marketing é o conjunto de ações que cria, comunica e entrega valor",
    "Vai muito além de propaganda: envolve produto, preço, praça e promoção",
    "No aftermarket, conecta a qualidade da peça à confiança do mecânico",
    "Bom marketing antecipa a necessidade do cliente, não apenas reage a ela",
  ],
  imgHint: "Ícone dos 4 Ps do marketing aplicados a uma peça automotiva.",
});
deck.push({ type: "content", module: M2, kicker: "Como mudou", title: "A Evolução do Marketing",
  bullets: [
    "Marketing 1.0: foco no produto e na produção em massa",
    "Marketing 2.0: foco no cliente e na sua satisfação",
    "Marketing 3.0: foco em valores e propósito da marca",
    "Marketing 4.0/5.0: integração digital, dados e experiência humana",
  ],
  imgHint: "Linha do tempo evolutiva 1.0 → 5.0 com ícones representativos.",
});
deck.push({ type: "content", module: M2, kicker: "O mercado mudou", title: "Marketing Moderno e de Relacionamento",
  bullets: [
    "Cliente de hoje pesquisa, compara e espera resposta rápida",
    "Marketing moderno é contínuo: antes, durante e depois da venda",
    "Relacionamento gera recompra e indicação no mercado automotivo",
    "Confiança é o ativo mais valioso entre distribuidor e oficina",
  ],
  imgHint: "Promotor conversando com lojista, clima de confiança e parceria.",
});
deck.push({ type: "content", module: M2, kicker: "A marca importa", title: "Branding e Posicionamento",
  bullets: [
    "Branding constrói a percepção da marca na mente do cliente",
    "Posicionamento define o lugar único que ocupamos frente aos concorrentes",
    "A RBR se posiciona pela solidez, dinamismo e proximidade com o canal",
    "Cada ponto de contato precisa reforçar essa mesma identidade",
  ],
  imgHint: "Aplicação da logo RBR em diferentes materiais (uniforme, veículo, PDV).",
});
deck.push({ type: "content", module: M2, kicker: "O cliente no centro", title: "Experiência do Cliente",
  bullets: [
    "Cada interação com a RBR constrói (ou destrói) percepção de valor",
    "Pequenos detalhes — atendimento, organização, pontualidade — importam",
    "Experiência positiva vira recomendação espontânea no mercado",
    "Experiência ruim custa caro e é difícil de reverter",
  ],
  imgHint: "Cliente satisfeito recebendo atendimento em distribuidor parceiro.",
});
deck.push({ type: "content", module: M2, kicker: "Por que pagam mais", title: "Valor Percebido",
  bullets: [
    "Valor percebido é o que o cliente acredita que está recebendo",
    "Embalagem, atendimento e marca aumentam a percepção de qualidade",
    "Produto técnico igual pode ter valor percebido muito diferente",
    "Marketing trabalha para que o valor percebido supere o preço",
  ],
  imgHint: "Comparativo visual entre produto exposto de forma simples x premium.",
});
deck.push({ type: "content", module: M2, kicker: "O caminho do cliente", title: "Jornada do Cliente",
  bullets: [
    "Descoberta: o cliente identifica uma necessidade ou problema",
    "Consideração: pesquisa marcas, preços e disponibilidade",
    "Decisão: compra a peça com o distribuidor ou autopeça escolhida",
    "Fidelização: volta a comprar se a experiência foi positiva",
  ],
  imgHint: "Infográfico em 4 etapas da jornada com ícones automotivos.",
});
deck.push({ type: "content", module: M2, kicker: "Da atenção à venda", title: "Funil de Marketing",
  bullets: [
    "Topo: atrair atenção (redes sociais, eventos, presença de marca)",
    "Meio: gerar interesse e consideração (conteúdo, relacionamento)",
    "Fundo: converter em venda (negociação comercial)",
    "Pós-venda: fidelizar e transformar cliente em promotor da marca",
  ],
  imgHint: "Funil ilustrado com as etapas topo / meio / fundo / pós-venda.",
});
deck.push({ type: "exercise", module: M2, title: "Mapeie a jornada de um cliente real",
  bullets: [
    "Escolha um cliente (oficina ou autopeça) que você atende",
    "Descreva as 4 etapas da jornada dele com a RBR",
    "Identifique um ponto de atrito que pode ser melhorado",
    "Apresente em 2 minutos para o grupo",
  ],
});

// ===================== MÓDULO 3 — MARKETING DENTRO DA RBR =====================
const M3 = "Módulo 3 · Marketing na RBR";
deck.push({ type: "section", num: 3, title: "Marketing dentro da RBR", subtitle: "Tudo que a área de Marketing realiza no dia a dia" });
deck.push({ type: "grid", module: M3, title: "Visão Geral das Entregas do Marketing", cols: 3,
  items: [
    { label: "Campanhas", desc: "Incentivo, sell-out e lançamento" },
    { label: "Eventos", desc: "Feiras, palestras e corridas" },
    { label: "Conteúdo", desc: "Vídeos, redes sociais e catálogos" },
    { label: "Trade Marketing", desc: "Materiais e exposição de PDV" },
    { label: "Planejamento", desc: "Cronograma e orçamento anual" },
    { label: "Apoio Comercial", desc: "Cobertura de eventos e ativações" },
  ],
});
deck.push({ type: "content", module: M3, kicker: "Geração de vendas", title: "Campanhas",
  bullets: [
    "Campanhas de incentivo motivam o time comercial e o canal",
    "Campanhas de sell-out aceleram a saída de produto no PDV",
    "Cada campanha tem objetivo, público, prazo e meta claros",
    "Comunicação visual consistente em todas as peças da campanha",
  ],
  imgHint: "Banner de campanha de incentivo RBR com peça em destaque.",
});
deck.push({ type: "content", module: M3, kicker: "Presença e relacionamento", title: "Eventos, Feiras e Corridas",
  bullets: [
    "Feiras setoriais aproximam a RBR de novos clientes e parceiros",
    "Palestras técnicas reforçam autoridade e geram relacionamento",
    "Corridas e ações esportivas fortalecem a marca de forma emocional",
    "Cada evento exige planejamento, montagem e pós-evento bem feitos",
  ],
  imgHint: "Estande RBR montado em feira do setor automotivo, bem iluminado.",
});
deck.push({ type: "content", module: M3, kicker: "Materiais e mídia", title: "Brindes, Catálogos e Vídeos",
  bullets: [
    "Brindes reforçam a lembrança da marca no dia a dia do cliente",
    "Catálogos organizam o portfólio e facilitam a venda comercial",
    "Vídeos institucionais e de produto aumentam engajamento digital",
    "Todo material segue rigorosamente a identidade visual da RBR",
  ],
  imgHint: "Mesa com catálogo RBR, brindes personalizados e tablet com vídeo.",
});
deck.push({ type: "content", module: M3, kicker: "Presença digital", title: "Redes Sociais e Materiais Gráficos",
  bullets: [
    "Redes sociais constroem proximidade e autoridade de marca",
    "Conteúdo regular mantém a RBR presente no radar do cliente",
    "Materiais gráficos (banners, cartazes, posts) seguem o manual de marca",
    "Cada peça precisa ser pensada para o canal onde será usada",
  ],
  imgHint: "Feed de Instagram RBR com grid organizado e identidade consistente.",
});
deck.push({ type: "content", module: M3, kicker: "Parcerias estratégicas", title: "Trade Marketing e Fornecedores",
  bullets: [
    "Trade Marketing garante execução da estratégia dentro da loja",
    "Relacionamento próximo com fornecedores alinha investimento e metas",
    "Verba de marketing é negociada e aplicada de forma planejada",
    "Resultado em PDV é reportado de volta aos fornecedores parceiros",
  ],
  imgHint: "Reunião entre time RBR e representante de marca fornecedora.",
});
deck.push({ type: "content", module: M3, kicker: "Gestão da área", title: "Planejamento, Cronograma e Orçamento",
  bullets: [
    "Planejamento anual organiza todas as ações de marketing do ano",
    "Cronograma evita sobreposição de eventos e campanhas",
    "Controle de orçamento garante uso eficiente da verba disponível",
    "Revisões periódicas ajustam o plano conforme resultado real",
  ],
  imgHint: "Calendário anual de marketing em formato de mural ou planilha visual.",
});
deck.push({ type: "content", module: M3, kicker: "Conexão interna e externa", title: "Cobertura de Eventos e Comunicação Interna",
  bullets: [
    "Cobertura fotográfica e em vídeo documenta cada ação realizada",
    "Material vira conteúdo para redes sociais e relatórios de resultado",
    "Comunicação interna mantém todo o time alinhado e informado",
    "Boas notícias internas fortalecem o orgulho de fazer parte da RBR",
  ],
  imgHint: "Fotógrafo registrando ação de trade marketing em ponto de venda.",
});
deck.push({ type: "content", module: M3, kicker: "Na ponta da venda", title: "Apoio Comercial, Ativações e PDV",
  bullets: [
    "Marketing entrega ferramentas para o comercial vender melhor",
    "Ativações chamam atenção do consumidor final dentro da loja",
    "Materiais de PDV (banners, displays, totens) reforçam a marca",
    "Campanhas de incentivo conectam esforço do vendedor ao resultado",
  ],
  imgHint: "Ativação de marca em loja com display, banner e degustação/brinde.",
});
deck.push({ type: "exercise", module: M3, title: "Liste as últimas 3 ações de marketing da sua região",
  bullets: [
    "Identifique campanha, evento ou material mais recente",
    "Avalie: qual foi o resultado percebido em vendas ou engajamento?",
    "Sugira uma melhoria para a próxima ação semelhante",
    "Compartilhe com o grupo",
  ],
});

// ===================== MÓDULO 4 — MERCADO AUTOMOTIVO =====================
const M4 = "Módulo 4 · Mercado Automotivo";
deck.push({ type: "section", num: 4, title: "Mercado Automotivo", subtitle: "Panorama do aftermarket brasileiro" });
deck.push({ type: "content", module: M4, kicker: "O cenário", title: "Panorama do Aftermarket Brasileiro",
  bullets: [
    "Brasil tem uma das maiores frotas circulantes do mundo",
    "Frota envelhecida aumenta a demanda por reposição de peças",
    "Setor movimenta distribuidores, autopeças, oficinas e consumidores",
    "Mercado altamente competitivo e sensível a preço e disponibilidade",
  ],
  imgHint: "Mapa do Brasil com indicadores de frota e pontos de distribuição.",
});
deck.push({ type: "content", module: M4, kicker: "Quem participa", title: "A Cadeia do Aftermarket",
  bullets: [
    "Distribuidores: levam o produto da indústria até o varejo",
    "Autopeças: vendem diretamente ao consumidor e à oficina",
    "Oficinas e mecânicos: instalam e recomendam as peças",
    "Consumidor final: decide com base em confiança e indicação",
  ],
  imgHint: "Fluxo ilustrado: Indústria → Distribuidor → Autopeça → Oficina → Consumidor.",
});
deck.push({ type: "content", module: M4, kicker: "Para onde caminhamos", title: "Tendências do Setor",
  bullets: [
    "Digitalização da compra B2B entre distribuidor e autopeça",
    "Consumidor final cada vez mais informado antes de decidir",
    "Crescimento da eletrificação exige atualização técnica constante",
    "Marcas que comunicam bem ganham preferência mesmo com preço similar",
  ],
  imgHint: "Ícones de tendência: digitalização, eletrificação, e-commerce B2B.",
});
deck.push({ type: "content", module: M4, kicker: "Onde crescer", title: "Oportunidades e Desafios",
  bullets: [
    "Oportunidade: relacionamento próximo gera fidelidade duradoura",
    "Oportunidade: marketing bem feito diferencia em mercado de commodity",
    "Desafio: concorrência por preço pressiona margem constantemente",
    "Desafio: manter exposição e organização em centenas de PDVs",
  ],
  imgHint: "Balança visual: oportunidades de um lado, desafios do outro.",
});
deck.push({ type: "content", module: M4, kicker: "A força do marketing", title: "Como o Marketing Impulsiona Vendas",
  bullets: [
    "Marca forte reduz a sensibilidade do cliente ao preço",
    "Exposição correta no PDV aumenta a chance de compra por impulso",
    "Treinamento do canal gera recomendação mais segura ao consumidor",
    "Dados de campanha orientam decisões comerciais mais assertivas",
  ],
  imgHint: "Gráfico ilustrativo mostrando aumento de vendas após ação de marketing.",
});
deck.push({ type: "exercise", module: M4, title: "Diagnóstico rápido do seu território",
  bullets: [
    "Identifique a maior oportunidade de crescimento na sua região",
    "Identifique o maior desafio competitivo que você enfrenta",
    "Pense em uma ação de marketing que ajudaria a destravar isso",
    "Compartilhe com o grupo",
  ],
});

// ===================== MÓDULO 5 — TRADE MARKETING =====================
const M5 = "Módulo 5 · Trade Marketing";
deck.push({ type: "section", num: 5, title: "Trade Marketing", subtitle: "A execução da estratégia dentro do ponto de venda" });
deck.push({ type: "content", module: M5, kicker: "Definição", title: "O que é Trade Marketing",
  bullets: [
    "É o marketing aplicado ao canal de venda, não ao consumidor final direto",
    "Conecta a estratégia da indústria à execução real na loja",
    "Trabalha junto com o Comercial para gerar resultado mensurável",
    "No aftermarket, acontece em autopeças, distribuidores e oficinas",
  ],
  imgHint: "Promotor organizando gôndola, com supervisor analisando indicadores.",
});
deck.push({ type: "content", module: M5, kicker: "Para que serve", title: "Objetivos do Trade Marketing",
  bullets: [
    "Garantir presença e visibilidade correta da marca no PDV",
    "Aumentar o giro de produto através de exposição estratégica",
    "Fortalecer o relacionamento entre RBR e o ponto de venda",
    "Gerar dados de mercado para apoiar decisões comerciais",
  ],
  imgHint: "Lista de metas de trade marketing em formato de quadro visual.",
});
deck.push({ type: "content", module: M5, kicker: "Na prática", title: "Execução de Trade",
  bullets: [
    "Visita planejada com roteiro, objetivo e checklist definidos",
    "Verificação de estoque, validade e organização do produto",
    "Aplicação de materiais de PDV conforme padrão de marca",
    "Registro fotográfico de antes e depois de cada visita",
  ],
  imgHint: "Promotor com tablet registrando execução de visita em loja.",
});
deck.push({ type: "content", module: M5, kicker: "Visibilidade no PDV", title: "Merchandising e Share de Gôndola",
  bullets: [
    "Merchandising é a forma como o produto é apresentado na loja",
    "Share de gôndola: % do espaço físico ocupado pela marca",
    "Quanto maior o share bem executado, maior a chance de venda",
    "Negociar espaço é tão importante quanto negociar preço",
  ],
  imgHint: "Gôndola de autopeças com destaque de espaço ocupado pela marca RBR.",
});
deck.push({ type: "content", module: M5, kicker: "Indicadores-chave", title: "Sell In e Sell Out",
  bullets: [
    "Sell In: venda da indústria/distribuidor para o ponto de venda",
    "Sell Out: venda do ponto de venda para o consumidor final",
    "Sell In alto sem Sell Out gera estoque parado e insatisfação",
    "Trade Marketing trabalha para acelerar o Sell Out de verdade",
  ],
  imgHint: "Fluxo visual Sell In → Estoque PDV → Sell Out → Consumidor.",
});
deck.push({ type: "content", module: M5, kicker: "Organização de loja", title: "Cross Merchandising e Planograma",
  bullets: [
    "Cross merchandising: expor produtos complementares lado a lado",
    "Exemplo: filtro de óleo próximo a óleo lubrificante",
    "Planograma: mapa visual de como o produto deve ser exposto",
    "Seguir o planograma garante padrão em toda a rede de PDVs",
  ],
  imgHint: "Planograma de gôndola desenhado com posições numeradas de produtos.",
});
deck.push({ type: "content", module: M5, kicker: "Ferramentas físicas", title: "Materiais de PDV",
  bullets: [
    "Displays, totens e banners aumentam a visibilidade do produto",
    "Material precisa estar limpo, íntegro e dentro do padrão de marca",
    "Posicionamento estratégico: altura dos olhos e fluxo de passagem",
    "Materiais desatualizados prejudicam a percepção da marca",
  ],
  imgHint: "Display de chão RBR posicionado próximo ao caixa da loja.",
});
deck.push({ type: "content", module: M5, kicker: "Como medir", title: "KPIs e Indicadores de Trade",
  bullets: [
    "Share de gôndola: percentual de espaço ocupado pela marca",
    "Taxa de execução: % de PDVs com material aplicado corretamente",
    "Giro de estoque: velocidade de saída do produto no PDV",
    "Ruptura: quantas vezes o produto fica em falta na prateleira",
  ],
  imgHint: "Dashboard simples com 4 indicadores de trade marketing em destaque.",
});
deck.push({ type: "content", module: M5, kicker: "Garantia de qualidade", title: "Auditorias de PDV",
  bullets: [
    "Auditoria verifica se o planejado está sendo executado de fato",
    "Fotos de antes/depois comprovam a execução para o fornecedor",
    "Auditoria recorrente identifica padrões e pontos de melhoria",
    "Resultados de auditoria alimentam o próximo ciclo de planejamento",
  ],
  imgHint: "Checklist de auditoria de PDV preenchido em tablet.",
});
deck.push({ type: "photo-placeholder", module: M5, title: "Exemplo Real de Execução de Trade", caption: "Execução de trade marketing RBR em ponto de venda parceiro" });
deck.push({ type: "exercise", module: M5, title: "Calcule o share de gôndola de um PDV real",
  bullets: [
    "Escolha uma gôndola que você conhece bem",
    "Estime o espaço total e o espaço ocupado pela marca representada",
    "Calcule o percentual de share de gôndola",
    "Proponha uma ação para aumentar esse share",
  ],
});

// ===================== MÓDULO 6 — ATENDIMENTO AO CLIENTE =====================
const M6 = "Módulo 6 · Atendimento ao Cliente";
deck.push({ type: "section", num: 6, title: "Atendimento ao Cliente", subtitle: "Postura e excelência em cada contato" });
deck.push({ type: "content", module: M6, kicker: "Como nos portamos", title: "Postura e Comunicação",
  bullets: [
    "Postura profissional transmite confiança desde o primeiro contato",
    "Comunicação clara evita ruídos e retrabalho com o cliente",
    "Escuta ativa entende a real necessidade antes de responder",
    "Tom de voz e linguagem corporal comunicam tanto quanto as palavras",
  ],
  imgHint: "Colaborador RBR em atendimento atento e sorridente ao cliente.",
});
deck.push({ type: "content", module: M6, kicker: "Primeira impressão", title: "Recepção e Organização",
  bullets: [
    "Ambiente organizado transmite seriedade e cuidado com o cliente",
    "Recepção rápida e cordial evita espera desnecessária",
    "Materiais e amostras devem estar sempre prontos para apresentação",
    "Pequenos detalhes de organização fazem grande diferença na percepção",
  ],
  imgHint: "Mesa de recepção organizada com materiais RBR dispostos com cuidado.",
});
deck.push({ type: "content", module: M6, kicker: "Acima da expectativa", title: "Experiência e Encantamento",
  bullets: [
    "Encantar é entregar mais do que o cliente esperava receber",
    "Pequenos gestos de atenção criam memórias positivas duradouras",
    "Hospitalidade genuína fortalece o vínculo com a marca RBR",
    "Cliente encantado se torna promotor espontâneo da empresa",
  ],
  imgHint: "Momento de café da manhã ou brinde sendo entregue com sorriso ao cliente.",
});
deck.push({ type: "content", module: M6, kicker: "Detalhes que importam", title: "Vestimenta e Pontualidade",
  bullets: [
    "Vestimenta adequada reforça a credibilidade do representante RBR",
    "Uniforme limpo e identificado fortalece a presença de marca",
    "Pontualidade é sinal de respeito com o tempo do cliente",
    "Atrasos sem aviso prévio prejudicam a confiança construída",
  ],
  imgHint: "Equipe RBR uniformizada, alinhada e pontual em visita comercial.",
});
deck.push({ type: "exercise", module: M6, title: "Simulação de atendimento",
  bullets: [
    "Forme uma dupla: um faz o papel de cliente, outro de atendente",
    "Simule uma visita com um pedido inesperado do cliente",
    "Troquem de papel e repitam o exercício",
    "Compartilhem o que aprenderam sobre postura e escuta",
  ],
});

// ===================== MÓDULO 7 — CAFÉ DA MANHÃ =====================
const M7 = "Módulo 7 · Organização de Café da Manhã";
deck.push({ type: "section", num: 7, title: "Organização de Café da Manhã", subtitle: "Hospitalidade que fortalece relacionamento comercial" });
deck.push({ type: "content", module: M7, kicker: "Montagem da mesa", title: "Como Montar uma Mesa Bonita",
  bullets: [
    "Comece pela toalha: cor alinhada à identidade visual da RBR",
    "Distribua os itens por altura, criando volume e profundidade",
    "Centralize o ponto focal (bolo, arranjo) para guiar o olhar",
    "Deixe espaço de circulação confortável ao redor da mesa",
  ],
  imgHint: "Mesa de café da manhã montada com toalha azul RBR e disposição em camadas.",
});
deck.push({ type: "content", module: M7, kicker: "Fluxo e praticidade", title: "Como Servir e Posicionar os Alimentos",
  bullets: [
    "Itens salgados de um lado, doces do outro, bebidas por último",
    "Talheres e guardanapos sempre acessíveis e bem dispostos",
    "Produtos quentes próximos à tomada, frios em local sombreado",
    "Reponha itens conforme o consumo, mantendo a mesa sempre completa",
  ],
  imgHint: "Vista superior da mesa mostrando organização por categoria de alimento.",
});
deck.push({ type: "content", module: M7, kicker: "Recursos visuais", title: "Toalhas, Bandejas, Displays e Brindes",
  bullets: [
    "Toalhas e bandejas devem seguir a paleta oficial da marca RBR",
    "Placas de identificação ajudam o cliente a entender cada item",
    "Brindes posicionados de forma visível, mas sem poluir a mesa",
    "Flores e elementos decorativos discretos complementam sem competir",
  ],
  imgHint: "Detalhe de placas de identificação e brindes dispostos com elegância.",
});
deck.push({ type: "grid", module: M7, title: "Exemplos por Tipo de Cliente", cols: 2,
  items: [
    { label: "Oficinas", desc: "Mesa prática, rápida, próxima à área de trabalho" },
    { label: "Autopeças", desc: "Mesa visível na entrada, reforça acolhimento" },
    { label: "Distribuidores", desc: "Mesa robusta, para encontros mais longos" },
    { label: "Palestras", desc: "Mesa de apoio lateral, sem competir com o conteúdo" },
  ],
});
deck.push({ type: "compare", module: M7, title: "Antes x Depois",
  columns: [
    { label: "ANTES", color: "B6B8BA", items: ["Itens amontoados sem ordem", "Toalha amassada ou fora de cor", "Sem identificação dos produtos", "Mesa vazia no meio do evento"] },
    { label: "DEPOIS", color: "0D96D4", items: ["Disposição organizada por categoria", "Toalha e cores alinhadas à marca", "Placas com nome de cada item", "Reposição constante durante o evento"] },
  ],
});
deck.push({ type: "exercise", module: M7, title: "Planeje um café da manhã para um cliente",
  bullets: [
    "Escolha o tipo de cliente (oficina, autopeça ou distribuidor)",
    "Liste os itens e a disposição que você usaria",
    "Desenhe ou monte no Canva uma mesa simples no celular",
    "Apresente sua proposta ao grupo",
  ],
});

// ===================== MÓDULO 8 — ORNAMENTAÇÃO DE CLIENTES =====================
const M8 = "Módulo 8 · Ornamentação de Clientes";
deck.push({ type: "section", num: 8, title: "Ornamentação de Clientes", subtitle: "Montagem de ações promocionais de impacto" });
deck.push({ type: "grid", module: M8, title: "Materiais de Ornamentação", cols: 3,
  items: [
    { label: "Banners e Wind Banners", desc: "Visibilidade externa e direcionamento" },
    { label: "Backdrops e Totens", desc: "Cenário para fotos e ativações" },
    { label: "Cubos e Displays", desc: "Destaque de produto em ponto estratégico" },
    { label: "Balões e Mesas", desc: "Clima festivo em lançamentos e ações" },
    { label: "Faixas e Iluminação", desc: "Reforço visual à distância" },
    { label: "Adesivos", desc: "Identificação de marca em superfícies" },
  ],
});
deck.push({ type: "content", module: M8, kicker: "Boas práticas", title: "Como Montar uma Ação Promocional",
  bullets: [
    "Planeje o layout antes de chegar ao local com os materiais",
    "Posicione o material de maior impacto no fluxo principal de pessoas",
    "Verifique fixação segura: nada deve cair ou balançar com vento",
    "Capriche no acabamento: vincos e materiais soltos pesam na percepção",
  ],
  imgHint: "Equipe montando backdrop e totem em ação promocional de loja.",
});
deck.push({ type: "content", module: M8, kicker: "Inspiração", title: "Exemplos de Ornamentação Bem-Sucedida",
  bullets: [
    "Backdrop RBR como ponto de foto em evento de lançamento",
    "Totem de produto na entrada da loja capturando atenção imediata",
    "Wind banners alinhados marcando o caminho até o estande",
    "Iluminação destacando produto-chave da campanha do mês",
  ],
  imgHint: "Galeria com 3-4 fotos de ações reais ornamentadas com identidade RBR.",
});
deck.push({ type: "exercise", module: M8, title: "Desenhe o layout de uma ativação",
  bullets: [
    "Escolha um espaço real (entrada de loja, estande de feira)",
    "Liste quais materiais de ornamentação você usaria e onde",
    "Desenhe o posicionamento em um esboço simples",
    "Justifique as escolhas para o grupo",
  ],
});

// ===================== MÓDULO 9 — COMO DESTACAR PRODUTOS =====================
const M9 = "Módulo 9 · Como Destacar Produtos";
deck.push({ type: "section", num: 9, title: "Como Destacar Produtos", subtitle: "Exposição de alto impacto no ponto de venda" });
deck.push({ type: "content", module: M9, kicker: "Princípios", title: "Como Criar Exposição de Alto Impacto",
  bullets: [
    "Produto na altura dos olhos vende mais do que produto nas extremidades",
    "Agrupar por categoria facilita a decisão de compra do cliente",
    "Frente de embalagem sempre voltada para o consumidor",
    "Iluminação e limpeza valorizam qualquer produto exposto",
  ],
  imgHint: "Gôndola bem iluminada com produtos organizados por categoria.",
});
deck.push({ type: "grid", module: M9, title: "Categorias de Produto no Aftermarket", cols: 4,
  items: [
    { label: "Filtros", desc: "Agrupar por aplicação de veículo" },
    { label: "Amortecedores", desc: "Exposição vertical, destaque de marca" },
    { label: "Rolamentos", desc: "Caixas organizadas por código" },
    { label: "Lubrificantes", desc: "Frente de rótulo sempre visível" },
    { label: "Aditivos", desc: "Próximos aos lubrificantes (cross merch.)" },
    { label: "Velas", desc: "Pequenas, exigem destaque de embalagem" },
    { label: "Bombas", desc: "Espaço amplo, produto de maior volume" },
    { label: "Palhetas", desc: "Exposição vertical por tamanho" },
  ],
});
deck.push({ type: "compare", module: M9, title: "Exposição Ruim, Boa e Excelente",
  columns: [
    { label: "RUIM", color: "B6B8BA", items: ["Produtos misturados sem critério", "Embalagens viradas ou danificadas", "Sem identificação de preço/categoria"] },
    { label: "BOA", color: "0D96D4", items: ["Produtos agrupados por categoria", "Frente de embalagem visível", "Identificação básica de preço"] },
    { label: "EXCELENTE", color: "005E96", items: ["Categoria + cross merchandising", "Material de PDV reforçando marca", "Reposição e limpeza constantes"] },
  ],
});
deck.push({ type: "exercise", module: M9, title: "Audite uma exposição real",
  bullets: [
    "Tire (ou lembre de) uma foto de uma gôndola que você atende",
    "Classifique: ruim, boa ou excelente — e justifique",
    "Liste 3 ações para elevar o nível dessa exposição",
    "Compartilhe com o grupo",
  ],
});

// ===================== MÓDULO 10 — FOTOGRAFIA COM CELULAR =====================
const M10 = "Módulo 10 · Fotografia com Celular";
deck.push({ type: "section", num: 10, title: "Fotografia com Celular", subtitle: "Registrando o trabalho com qualidade profissional" });
deck.push({ type: "content", module: M10, kicker: "Fundamentos", title: "Iluminação e Enquadramento",
  bullets: [
    "Luz natural lateral é sempre melhor do que flash direto",
    "Evite contraluz: nunca fotografe com a janela atrás do objeto",
    "Use a regra dos terços para enquadrar o produto ou ambiente",
    "Limpe a lente do celular antes de cada sessão de fotos",
  ],
  imgHint: "Comparativo de foto com boa luz lateral x foto com contraluz.",
});
deck.push({ type: "content", module: M10, kicker: "Visual atraente", title: "Composição, Perspectiva e Profundidade",
  bullets: [
    "Aproxime-se do produto para destacar detalhes importantes",
    "Use ângulos baixos para dar sensação de robustez ao produto",
    "Fundo limpo e neutro evita distração do olhar",
    "Profundidade de campo (foco no produto, fundo desfocado) valoriza a foto",
  ],
  imgHint: "Foto de produto com fundo desfocado, foco nítido na peça.",
});
deck.push({ type: "grid", module: M10, title: "Tipos de Foto para o Dia a Dia", cols: 3,
  items: [
    { label: "Produto", desc: "Fundo neutro, boa luz, foco no detalhe" },
    { label: "Evento", desc: "Capture pessoas interagindo, não só o espaço" },
    { label: "Cliente", desc: "Sempre com autorização, sorrisos naturais" },
  ],
});
deck.push({ type: "content", module: M10, kicker: "Para redes sociais", title: "Fotos Pensadas para o Instagram",
  bullets: [
    "Formato vertical (9:16) performa melhor em Stories e Reels",
    "Centralize o elemento principal para evitar cortes no feed",
    "Mantenha consistência visual entre as fotos publicadas",
    "Sempre revise antes de postar: nitidez, enquadramento e marca visível",
  ],
  imgHint: "Mockup de celular mostrando feed organizado do Instagram RBR.",
});
deck.push({ type: "exercise", module: M10, title: "Fotografe um produto com celular",
  bullets: [
    "Escolha um produto disponível no momento",
    "Aplique luz lateral, fundo neutro e regra dos terços",
    "Tire 3 versões variando o ângulo",
    "Compartilhe a melhor versão com o grupo",
  ],
});

// ===================== MÓDULO 11 — CANVA PELO CELULAR =====================
const M11 = "Módulo 11 · Canva pelo Celular";
deck.push({ type: "section", num: 11, title: "Canva pelo Celular", subtitle: "Criando peças gráficas profissionais sem complicação" });
deck.push({ type: "content", module: M11, kicker: "Primeiros passos", title: "Passo a Passo Básico",
  bullets: [
    "Baixe o app Canva e crie uma conta com e-mail corporativo",
    "Busque o template adequado (post, story, banner) na busca interna",
    "Toque nos elementos para editar texto, cor e imagem",
    "Sempre confira a área de proteção da logo antes de exportar",
  ],
  imgHint: "Tela do celular mostrando o app Canva aberto em um template.",
});
deck.push({ type: "grid", module: M11, title: "O que Você Pode Criar", cols: 2,
  items: [
    { label: "Post e Story", desc: "Para redes sociais da RBR e clientes" },
    { label: "Banner e Cartaz", desc: "Para divulgação de campanhas e eventos" },
    { label: "Folder", desc: "Apresentação de produtos e serviços" },
    { label: "Edição de Foto", desc: "Ajuste de cor, corte e remoção de fundo" },
  ],
});
deck.push({ type: "content", module: M11, kicker: "Funções essenciais", title: "Editar Foto, Remover Fundo e Trocar Cores",
  bullets: [
    "Use a ferramenta 'Remover fundo' para destacar o produto",
    "Ajuste as cores da peça para a paleta oficial da RBR",
    "Insira a logo sempre na versão e posição corretas do manual",
    "Exporte em PNG para redes sociais e PDF para impressão",
  ],
  imgHint: "Antes/depois de uma foto com fundo removido no Canva.",
});
deck.push({ type: "content", module: M11, kicker: "Produtividade", title: "Atalhos e Erros Comuns",
  bullets: [
    "Salve seus templates favoritos para reutilizar com agilidade",
    "Use a função 'Redimensionar' para adaptar uma peça a vários formatos",
    "Erro comum: esticar a logo, distorcendo sua proporção original",
    "Erro comum: usar cores fora da paleta oficial da marca",
  ],
  imgHint: "Comparativo de logo aplicada corretamente x logo distorcida.",
});
deck.push({ type: "exercise", module: M11, title: "Crie um post no Canva",
  bullets: [
    "Abra o Canva pelo celular e escolha um template de post",
    "Substitua texto, imagem e aplique as cores da RBR",
    "Insira a logo na versão e posição corretas",
    "Exporte e compartilhe no grupo da turma",
  ],
});

// ===================== MÓDULO 12 — CAPCUT FREE =====================
const M12 = "Módulo 12 · CapCut Free";
deck.push({ type: "section", num: 12, title: "CapCut Free", subtitle: "Edição de vídeo profissional direto do celular" });
deck.push({ type: "content", module: M12, kicker: "Primeiros passos", title: "Criar Projeto e Editar Vídeo",
  bullets: [
    "Abra o CapCut e crie um novo projeto com os clipes desejados",
    "Corte e organize os trechos na linha do tempo",
    "Ajuste a duração de cada cena para manter o ritmo do vídeo",
    "Salve o projeto com frequência para não perder o trabalho",
  ],
  imgHint: "Tela do CapCut mostrando a linha do tempo de edição.",
});
deck.push({ type: "grid", module: M12, title: "Recursos Essenciais de Edição", cols: 3,
  items: [
    { label: "Legendas Automáticas", desc: "Aumentam o alcance e a acessibilidade" },
    { label: "Transições", desc: "Conectam cenas de forma fluida" },
    { label: "Animações e Zoom", desc: "Dão dinamismo ao conteúdo" },
  ],
});
deck.push({ type: "content", module: M12, kicker: "Som e finalização", title: "Áudio, Música e Exportação",
  bullets: [
    "Reduza ruído de fundo com a ferramenta de áudio do app",
    "Escolha música de banco livre de direitos autorais",
    "Ajuste o volume da música para não competir com a fala",
    "Exporte em alta resolução para manter a qualidade na publicação",
  ],
  imgHint: "Tela de exportação do CapCut mostrando opções de resolução.",
});
deck.push({ type: "content", module: M12, kicker: "Formatos de saída", title: "Criando Reels, Stories e Vídeos Institucionais",
  bullets: [
    "Reels e Stories: vertical, dinâmico, com gancho nos 3 primeiros segundos",
    "Vídeos institucionais: mais longos, com narrativa estruturada",
    "Sempre incluir a identidade visual RBR (logo e cores) no vídeo",
    "Pense no objetivo do vídeo antes de começar a editar",
  ],
  imgHint: "Mockup de celular reproduzindo um Reel institucional RBR.",
});
deck.push({ type: "exercise", module: M12, title: "Edite um vídeo curto no CapCut",
  bullets: [
    "Grave 3 clipes curtos de um produto ou ação no PDV",
    "Monte no CapCut com transição, legenda e música",
    "Exporte em formato vertical (Reels/Stories)",
    "Compartilhe o resultado com o grupo",
  ],
});

// ===================== MÓDULO 13 — INTELIGÊNCIA ARTIFICIAL =====================
const M13 = "Módulo 13 · Inteligência Artificial";
deck.push({ type: "section", num: 13, title: "Inteligência Artificial", subtitle: "Ferramentas de IA para acelerar o trabalho do dia a dia" });
deck.push({ type: "grid", module: M13, title: "Ferramentas de IA Disponíveis", cols: 3,
  items: [
    { label: "ChatGPT", desc: "Textos, roteiros e brainstorm de ideias" },
    { label: "Claude", desc: "Apresentações, análises e documentos" },
    { label: "Gemini", desc: "Pesquisa e apoio à tomada de decisão" },
    { label: "Canva IA", desc: "Geração de artes e remoção de fundo" },
    { label: "CapCut IA", desc: "Legendas automáticas e edição assistida" },
  ],
});
deck.push({ type: "content", module: M13, kicker: "A habilidade do momento", title: "Como Criar Bons Prompts",
  bullets: [
    "Seja específico: contexto, objetivo, formato e tom desejado",
    "Dê exemplos do que você quer (ou não quer) receber",
    "Peça para a IA refazer e ajustar o resultado quantas vezes precisar",
    "Revise sempre: a IA é uma assistente, a decisão final é sua",
  ],
  imgHint: "Exemplo visual de um prompt bem estruturado em tela de chat de IA.",
});
deck.push({ type: "content", module: M13, kicker: "Onde aplicar", title: "Aplicações Práticas no Dia a Dia",
  bullets: [
    "Criar roteiros de vídeo e textos para redes sociais",
    "Gerar apresentações e cronogramas de eventos rapidamente",
    "Apoiar a criação de campanhas e ideias de ativação",
    "Acelerar a edição de imagens e a escrita de e-mails comerciais",
  ],
  imgHint: "Fluxo: prompt → IA → conteúdo pronto para revisão e uso.",
});
deck.push({ type: "content", module: M13, kicker: "Exemplos do dia a dia", title: "Exemplos de Uso da IA na RBR",
  bullets: [
    "Roteiro de Reels para divulgar uma campanha de incentivo",
    "Resumo de relatório de visitas em poucos parágrafos",
    "Sugestão de paleta de cores para uma peça gráfica",
    "Cronograma de um evento criado em minutos com apoio de IA",
  ],
  imgHint: "Tela dividida: prompt de um lado, resultado gerado do outro.",
});
deck.push({ type: "exercise", module: M13, title: "Crie um prompt para o seu trabalho",
  bullets: [
    "Escolha uma tarefa real do seu dia a dia (texto, roteiro, ideia)",
    "Escreva um prompt completo e específico para uma IA",
    "Teste o prompt e avalie o resultado obtido",
    "Compartilhe o aprendizado com o grupo",
  ],
});

// ===================== MÓDULO 14 — ORGANIZAÇÃO DE EVENTOS =====================
const M14 = "Módulo 14 · Organização de Eventos";
deck.push({ type: "section", num: 14, title: "Organização de Eventos", subtitle: "Do planejamento à execução impecável" });
deck.push({ type: "grid", module: M14, title: "Tipos de Eventos RBR", cols: 3,
  items: [
    { label: "Palestras e Treinamentos", desc: "Conhecimento técnico e institucional" },
    { label: "Ações Promocionais", desc: "Ativação de marca no PDV" },
    { label: "Corridas e Inaugurações", desc: "Engajamento emocional com a marca" },
  ],
});
deck.push({ type: "content", module: M14, kicker: "Do início ao fim", title: "Etapas de Organização",
  bullets: [
    "Planejamento: objetivo, público, data, local e orçamento",
    "Pré-evento: materiais, fornecedores, convites e divulgação",
    "Execução: montagem, recepção, acompanhamento em tempo real",
    "Pós-evento: desmontagem, registro de resultado e agradecimentos",
  ],
  imgHint: "Linha do tempo com as 4 etapas de organização de um evento.",
});
deck.push({ type: "checklist", module: M14, title: "Checklist de Evento",
  groups: [
    { label: "Antes", items: ["Definir objetivo e público", "Reservar local e data", "Providenciar materiais e brindes", "Divulgar com antecedência"] },
    { label: "Durante e Depois", items: ["Conferir montagem completa", "Registrar fotos e vídeos", "Acompanhar fluxo de público", "Avaliar resultado e enviar agradecimentos"] },
  ],
});
deck.push({ type: "exercise", module: M14, title: "Planeje um mini evento",
  bullets: [
    "Escolha um tipo de evento (palestra, ação promocional, inauguração)",
    "Preencha as 4 etapas de organização com detalhes reais",
    "Liste os 5 materiais mais importantes para esse evento",
    "Apresente o plano ao grupo",
  ],
});

// ===================== MÓDULO 15 — CASOS REAIS DA RBR =====================
const M15 = "Módulo 15 · Casos Reais da RBR";
deck.push({ type: "section", num: 15, title: "Casos Reais da RBR", subtitle: "Espaço reservado para inserir fotos e histórias reais" });
deck.push({ type: "photo-placeholder", module: M15, title: "Campanha de Sucesso", caption: "Resultado de campanha de incentivo RBR em ação" });
deck.push({ type: "photo-placeholder", module: M15, title: "Evento e Ativação", caption: "Equipe RBR em ação promocional com clientes" });
deck.push({ type: "photo-placeholder", module: M15, title: "Promotores em Campo", caption: "Promotor RBR organizando exposição em ponto de venda" });
deck.push({ type: "photo-placeholder", module: M15, title: "Palestra ou Corrida RBR", caption: "Momento de relacionamento e engajamento de marca" });

// ===================== MÓDULO 16 — CHECKLISTS =====================
const M16 = "Módulo 16 · Checklists Profissionais";
deck.push({ type: "section", num: 16, title: "Checklists Profissionais", subtitle: "Ferramentas práticas para o dia a dia da equipe" });
deck.push({ type: "checklist", module: M16, title: "Checklist de Café da Manhã e Trade Marketing",
  groups: [
    { label: "Café da Manhã", items: ["Toalha e bandejas no padrão RBR", "Alimentos organizados por categoria", "Placas de identificação aplicadas", "Reposição durante o evento"] },
    { label: "Trade Marketing", items: ["Materiais de PDV no padrão de marca", "Share de gôndola conferido", "Planograma seguido corretamente", "Fotos de antes e depois registradas"] },
  ],
});
deck.push({ type: "checklist", module: M16, title: "Checklist de Exposição e Atendimento",
  groups: [
    { label: "Exposição de Produtos", items: ["Produto na altura dos olhos", "Embalagem sempre de frente", "Cross merchandising aplicado", "Limpeza e organização constante"] },
    { label: "Atendimento", items: ["Recepção cordial e rápida", "Vestimenta e uniforme adequados", "Pontualidade na visita", "Escuta ativa da necessidade do cliente"] },
  ],
});
deck.push({ type: "checklist", module: M16, title: "Checklist de Redes Sociais, Foto e Vídeo",
  groups: [
    { label: "Foto e Vídeo", items: ["Luz natural lateral utilizada", "Fundo neutro e organizado", "Identidade visual RBR presente", "Formato vertical para Stories/Reels"] },
    { label: "Redes Sociais", items: ["Texto revisado sem erros", "Cores dentro da paleta oficial", "Logo aplicada corretamente", "Publicação no melhor horário"] },
  ],
});
deck.push({ type: "checklist", module: M16, title: "Checklist de Organização de Loja e Distribuidor",
  groups: [
    { label: "Loja / Autopeça", items: ["Vitrine limpa e organizada", "Materiais de PDV atualizados", "Produtos sem ruptura na gôndola", "Equipe orientada sobre campanhas ativas"] },
    { label: "Distribuidor", items: ["Estoque organizado por categoria", "Planograma seguido nos corredores", "Materiais institucionais visíveis", "Comunicação interna alinhada com a equipe"] },
  ],
});

// ===================== ENCERRAMENTO =====================
deck.push({ type: "section", num: "Final", title: "Encerramento", subtitle: "Marketing é muito mais do que fazer artes" });
deck.push({ type: "grid", module: "Encerramento", title: "O que é Marketing, de Verdade", cols: 3,
  items: [
    { label: "Estratégia", desc: "Decisões pensadas, não improvisadas" },
    { label: "Relacionamento", desc: "Confiança construída ao longo do tempo" },
    { label: "Experiência", desc: "Cada contato fortalece a marca" },
    { label: "Vendas", desc: "Resultado real para o negócio" },
    { label: "Posicionamento", desc: "Lugar único na mente do cliente" },
    { label: "Crescimento", desc: "Valor duradouro para todos os parceiros" },
  ],
});
deck.push({
  type: "quote", title: "PARA REFLETIR",
  text: "“Na RBR, Marketing não é apenas comunicação. É estratégia, relacionamento e execução. Cada ação fortalece marcas, gera oportunidades e constrói resultados duradouros.”",
});
deck.push({
  type: "closing",
  subtitle: "Ficou com alguma dúvida? Entre em contato com o nosso time!",
  contact: "Marketing RBR · (71) 99663-1515",
});

module.exports = deck;
