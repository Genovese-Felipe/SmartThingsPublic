# ROTEIRO DE APRESENTAÇÃO — 18 SLIDES
## Transformação da Publicação Científica por Inteligência Artificial: Análise Multidimensional de Estado da Arte

**Audiência-alvo:** Pesquisadores, gestores acadêmicos, formuladores de políticas públicas, profissionais de P&D  
**Duração estimada:** 45-60 minutos (+ 15 min de perguntas)  
**Formato recomendado:** PowerPoint / Google Slides / Gamma.app  
**Idioma:** Português Brasileiro  

---

## SLIDE 1 — CAPA

**Título principal:** A Revolução Silenciosa: Inteligência Artificial e a Transformação da Publicação Científica

**Subtítulo:** Análise Multidimensional de Estado da Arte — Impactos, Riscos e Oportunidades

**Elementos visuais sugeridos:**
- Imagem de fundo: rede neural estilizada sobreposta a páginas de artigos científicos
- Logotipo institucional do apresentador
- Data e local

**Fala do apresentador:**
> "Bom dia/tarde a todos. Hoje vamos explorar uma das transformações mais profundas que a comunicação científica já experimentou desde a invenção da impressão tipográfica no século XV. A inteligência artificial não é uma moda passageira — é uma ruptura paradigmática que está redesenhando como conhecimento é produzido, descoberto, avaliado e aplicado. Nos próximos 45 minutos, vamos navegar por evidências científicas rigorosas, dados comparativos de ferramentas e um framework prático para instituições que precisam posicionar-se estrategicamente neste novo cenário."

---

## SLIDE 2 — AGENDA

**Título:** Estrutura da Apresentação

**Conteúdo:**
```
1. O Problema: Por que o modelo atual de publicação está em colapso lento
2. O Crescimento Exponencial da Produção Científica (dados)
3. IA como Resposta Paradigmática: LLMs e Busca Semântica
4. Panorama de Ferramentas (infográfico comparativo)
5. Impacto na Educação Superior
6. Monitores Acadêmicos: ALEKS e Moodle — casos reais
7. IA no Trabalho: Percepção de Eficácia e Armadilhas
8. IA e Democracia: O Que Não Estamos Vendo
9. Aplicações Setoriais: Bancos e Turismo
10. Benchmarking: Monica vs. Estado da Arte
11. Riscos Transversais (Integridade | Viés | Privacidade)
12. Framework de Implementação — 5 Fases + KPIs
13. Lacunas de Pesquisa Identificadas
14. Agenda Futura e Hipóteses Testáveis
15. Recomendações por Stakeholder
16. Conclusão e Call-to-Action
```

**Fala:**
> "Nossa jornada hoje passa por cinco dimensões críticas: a publicação acadêmica em si, a educação, o mercado de trabalho, a sociedade e a democracia, e um benchmarking tecnológico detalhado. Em cada dimensão, vamos cruzar evidências dos artigos científicos que analisamos com o estado da arte tecnológico atual — e terminar com recomendações práticas e imediatamente acionáveis."

---

## SLIDE 3 — O PROBLEMA: O COLAPSO DO MODELO TRADICIONAL

**Título:** Por Que o Modelo Tradicional de Publicação Está Chegando ao Limite

**Dados-chave:**
- 📊 **8 milhões+** de artigos científicos publicados por ano (2024)
- 📊 **Crescimento de 4%/ano** no volume global de publicações (Web of Science)
- 📊 Um pesquisador médio precisaria ler **24 horas por dia** para acompanhar sua área
- 📊 **87%** dos artigos nunca são citados após publicação (estimativa bibliométrica)
- 📊 Busca por palavras-chave encontra apenas **~15-30%** dos artigos semanticamente relevantes

**Visualização sugerida:** Gráfico de crescimento exponencial de publicações (1950-2025) com linha de capacidade humana de processamento como referência horizontal

**Fala:**
> "O paradoxo central da ciência contemporânea é este: quanto mais conhecimento produzimos, menos conseguimos acessá-lo de forma estruturada. O modelo de busca por palavras-chave foi projetado para uma era de escassez informacional — quando publicávamos centenas de artigos por ano em uma área. Hoje publicamos milhões. O resultado? A maioria do conhecimento científico produzido permanece, na prática, inacessível. Não porque não existe — mas porque nenhum ser humano consegue encontrá-lo com as ferramentas que temos."

---

## SLIDE 4 — O CRESCIMENTO EXPONENCIAL E A CRISE DO ACESSO

**Título:** A Avalanche de Conhecimento e o Paradoxo da Invisibilidade

**Dados-chave:**
- 📊 **200+ milhões** de artigos indexados no Semantic Scholar (maio 2026)
- 📊 Em biomedicina: **>1 artigo publicado por minuto** (PubMed, 2024)
- 📊 Revisão sistemática manual: **6-18 meses** de trabalho para um pesquisador experiente
- 📊 **73%** dos pesquisadores relatam dificuldade de "manter-se atualizados" (sondagem Nature, 2023)
- 📊 Custo estimado de uma SLR manual: **$100.000-250.000** em horas de pesquisador

**Visualização sugerida:** Infográfico "custo vs. tempo de SLR manual vs. automação por IA"

**Fala:**
> "Estes números não são abstratos — eles têm custo humano e financeiro real. Uma revisão sistemática de literatura que hoje leva 12 meses de trabalho intenso de uma equipe de pesquisadores pode, com as ferramentas certas de IA, ser conduzida em semanas — com qualidade comparável ou superior, porque a máquina não se cansa, não tem viés de confirmação e não esquece artigos que encontrou em etapas anteriores. O Artigo 5 do nosso corpus documenta 15 anos de evolução dessas técnicas e 34 estudos primários que comprovam esta trajetória."

---

## SLIDE 5 — IA COMO RESPOSTA PARADIGMÁTICA: LLMs E BUSCA SEMÂNTICA

**Título:** Da Busca Léxica à Compreensão Semântica: O Salto dos LLMs

**Dados-chave:**
- 📊 Busca booleana (traditional): corresponde a **tokens idênticos**
- 📊 Busca semântica (LLMs): opera em **espaços vetoriais de >1.000 dimensões**
- 📊 Exemplo: busca por "diagnóstico de câncer por imagem" recupera artigos sobre "classificação de tumores por redes neurais convolucionais" — sem palavras em comum
- 📊 Scite.ai: distingue **suporte vs. contraste vs. menção** em citações — impossível para humanos em escala
- 📊 LLMs podem **analisar textos completos**, não apenas abstracts — 10-20x mais informação processada

**Visualização sugerida:** Diagrama lado a lado "Busca Booleana vs. Espaço Semântico Vetorial"

**Fala:**
> "A mudança fundamental que os Modelos de Linguagem de Grande Escala introduzem é a passagem de uma lógica de correspondência léxica para uma lógica de proximidade semântica. Para quem não tem background técnico: imagine que o sistema deixa de perguntar 'este artigo contém estas palavras?' e passa a perguntar 'este artigo fala sobre o mesmo conceito que eu estou buscando, independentemente das palavras que usa?'. Isso é revolucionário. Artigos interdisciplinares, pesquisas em idiomas minoritários, trabalhos que usam terminologia de nicho — todos ganham visibilidade que o modelo anterior simplesmente não conseguia oferecer."

---

## SLIDE 6 — PANORAMA DE FERRAMENTAS IA ACADÊMICA

**Título:** O Ecossistema de IA para Pesquisa: Quem Faz o Quê

**Categorias e exemplos:**
```
🔍 DESCOBERTA & SÍNTESE     → Elicit, Consensus, Research Rabbit, Semantic Scholar
✍️  ESCRITA & REVISÃO        → Trinka, Grammarly GO, Writefull
📊 ANÁLISE DE DADOS         → Julius AI, DataRobot, Tableau AI
📚 CITAÇÕES INTELIGENTES     → Scite.ai, Connected Papers
🎓 EDUCAÇÃO & TUTORIA       → ALEKS, Khanmigo, Duolingo AI
🤖 ASSISTENTE GERAL IA      → Monica.im, ChatGPT, Claude, Perplexity, Copilot
📰 COMUNICAÇÃO CIENTÍFICA   → Scite, Scholarly, Trinka (para publicação)
```

**Visualização sugerida:** Mapa visual do ecossistema com ferramentas posicionadas por especialização vs. versatilidade (eixo X) e custo (eixo Y)

**Fala:**
> "É tentador escolher uma única ferramenta de IA e usá-la para tudo. Mas o ecossistema atual é muito mais sofisticado — existem ferramentas especializadas para cada etapa do processo de pesquisa. A chave não é escolher a melhor ferramenta no absoluto, mas construir um *stack* de ferramentas complementares que cubra cada fase do seu workflow. O Artigo 3 do nosso corpus mapeou estas ferramentas em cinco domínios, e nossa análise expande este mapeamento com métricas de eficácia, riscos e comparativo com a plataforma Monica."

---

## SLIDE 7 — IMPACTO NA EDUCAÇÃO SUPERIOR: DADOS EMPÍRICOS

**Título:** IA na Educação: Evidências de Impacto em Engajamento e Desempenho

**Dados-chave:**
- 📊 **Correlação significativa** entre uso de ferramentas IA e engajamento estudantil (Artigo 7)
- 📊 **Correlação significativa** entre uso de ferramentas IA e desempenho acadêmico (Artigo 7)
- 📊 **Crescimento exponencial** de pesquisa em monitores acadêmicos IA a partir de **2021** (Artigo 6)
- 📊 **60 publicações** analisadas em 3 dimensões: personalização, otimização docente, funções executivas
- 📊 Plataformas como ALEKS servem **25M+ estudantes** globalmente
- 📊 Chatbots Moodle reduzem **40-60%** das demandas de FAQ para professores (estimativas de implementadores)

**Visualização sugerida:** Gráfico de crescimento de publicações sobre IA educacional (2018-2023) com pico identificado em 2021

**Fala:**
> "O Artigo 7 do nosso corpus é particularmente poderoso porque não faz apenas afirmações qualitativas — apresenta análise quantitativa demonstrando correlação estatisticamente significativa entre o uso de ferramentas de IA e dois indicadores centrais: engajamento e desempenho. E o Artigo 6 contextualiza isso com uma análise bibliométrica rigorosa usando VOSviewer, documentando que a pesquisa na área explodiu a partir de 2021 — exatamente quando os LLMs se tornaram acessíveis ao grande público."

---

## SLIDE 8 — MONITORES ACADÊMICOS IA: CASOS REAIS

**Título:** ALEKS e Moodle+Chatbot: Da Teoria à Prática

**Caso 1 — ALEKS:**
- 🎯 Plataforma de tutoria adaptativa para matemática e ciências
- 🎯 Mapeia o "espaço de conhecimento" individual de cada estudante
- 🎯 Identifica: o que sabe, o que não sabe, qual é o próximo passo ótimo
- 🎯 Adaptação em tempo real — cada estudante tem uma trajetória única
- 🎯 25M+ estudantes; dados de eficácia publicados em periódicos peer-reviewed

**Caso 2 — Moodle + Chatbot IA:**
- 🎯 Automação de FAQ estudantil (dúvidas sobre prazos, avaliações, conteúdo)
- 🎯 Disponibilidade 24/7 sem custo adicional de pessoal
- 🎯 Libera tempo do professor para interações de alto valor cognitivo
- 🎯 Implementável sobre infraestrutura Moodle existente

**Visualização sugerida:** Diagrama de fluxo mostrando a jornada do estudante com e sem monitor IA

**Fala:**
> "A beleza do ALEKS é que ele resolve o problema fundamental da sala de aula massificada: estudantes diferentes têm necessidades diferentes, mas o professor tem que ensinar para todos ao mesmo tempo. O ALEKS não resolve isso substituindo o professor — resolve garantindo que cada estudante receba exatamente o conteúdo que precisa, no momento em que precisa, com o nível de dificuldade adequado. O professor fica livre para fazer o que a máquina não faz bem: mentoria, motivação, orientação de carreira, desenvolvimento de pensamento crítico."

---

## SLIDE 9 — IA NO TRABALHO: PERCEPÇÃO DE EFICÁCIA E PARADOXOS

**Título:** O Que os Colaboradores Realmente Pensam da IA nas Suas Funções

**Dados-chave:**
- 📊 Organizações investem **bilhões** em IA assumindo que aumentará produtividade
- 📊 **Mas** colaboradores contam "uma história mais complicada e ambivalente" (Artigo 9)
- 📊 Julgamentos de eficácia moldados por: utilidade percebida, transparência, erros históricos, **carga cognitiva real**
- 📊 **Paradoxo crítico**: automatizar uma etapa simples + criar necessidade de verificação da IA = **aumento líquido de carga cognitiva**
- 📊 Um único erro grave de IA pode destruir anos de construção de confiança
- 📊 "Caixa-preta" (black-box) é fator crítico de **desconfiança**

**Visualização sugerida:** Gráfico mostrando gap entre "expectativa de ROI de IA" e "percepção real de eficácia pelos colaboradores"

**Fala:**
> "Este é o slide mais importante para gestores de organizações na plateia. Existe um gap enorme entre o que os C-suites imaginam que a IA está fazendo pela sua empresa e o que os colaboradores que realmente usam as ferramentas experimentam no dia a dia. O Artigo 9 documenta isso com rigor — e a conclusão é que a adoção bem-sucedida de IA depende menos da sofisticação tecnológica e mais de quatro fatores humanos: a ferramenta resolve um problema real? Eu consigo entender por que ela chegou a essa conclusão? Ela já me fez errar diante de um cliente? E ela realmente me poupa trabalho, ou apenas me cria um novo problema de verificação?"

---

## SLIDE 10 — IA E DEMOCRACIA: O QUE NÃO ESTAMOS VENDO

**Título:** O Abismo entre Pesquisa Acadêmica e Discurso Público sobre IA e Democracia

**Dados-chave:**
- 📊 **745 artigos acadêmicos** + **7.058 registros de mídia** analisados (Artigo 8)
- 📊 **Academia foca em**: aplicações IA para políticas públicas, modelos de fenômenos democráticos
- 📊 **Discurso público foca em**: desinformação, deepfakes, manipulação eleitoral, regulação
- 📊 **Gap crítico**: academia estuda aplicações, público teme riscos — reguladores ouvem o público
- 📊 Resultado: regulações que "respondem a medos, não a evidências"
- 📊 Mais de 40 anos de dados analisados — tendência de divergência crescente

**Visualização sugerida:** Mapa de calor mostrando prevalência de temas em discurso acadêmico vs. público (venn diagram com interseção limitada)

**Fala:**
> "Esta é talvez a descoberta mais perturbadora do nosso corpus. Durante mais de quarenta anos de dados, pesquisadores acadêmicos e o público em geral falaram sobre IA e democracia como se fossem dois universos paralelos que raramente se encontram. Enquanto a academia sofisticava seus modelos de aplicação de IA para serviços públicos, o discurso público inflamava-se com preocupações — legítimas — sobre desinformação e manipulação eleitoral. E os legisladores, expostos ao discurso público, regulam as preocupações públicas, não as evidências acadêmicas. Isso significa que podemos estar regulando a IA errada enquanto deixamos passar os riscos reais."

---

## SLIDE 11 — APLICAÇÕES SETORIAIS: BANCOS E TURISMO

**Título:** IA além da Academia: Casos em Serviços Financeiros e Turismo

**Setor Bancário (Nigéria — Artigo 12):**
- ✅ GTBank, Zenith Bank, Access Bank: assistentes IA implementados
- ✅ Capacidades: suporte 24/7, multilíngue, processamento de transações
- ✅ Benefícios: redução de custo, melhoria de NPS, inclusão financeira
- ⚠️ Barreiras: baixa literacia digital, infraestrutura, regulação, desconfiança

**Lição para o Brasil:**
- 🇧🇷 Desigualdade digital similar — mesmas barreiras e oportunidades
- 🇧🇷 Potencial para inclusão financeira massiva via IA bancária
- 🇧🇷 Risco de concentração de benefícios em segmentos já atendidos

**Turismo Sustentável (Artigo 13):**
- IA + VR + Big Data → experiências personalizadas e sustentáveis
- Plataformas digitais amplificando benefícios econômicos e culturais

**Fala:**
> "O estudo sobre bancos nigerianos é um espelho para o Brasil. Temos a mesma oportunidade — IA pode ser um vetor poderoso de inclusão financeira para os 34 milhões de brasileiros desbancarizados. Mas temos também as mesmas barreiras: desigualdade de acesso digital, baixa literacia tecnológica, desconfiança em sistemas automatizados. A diferença é que o Brasil tem o PIX, tem o open banking e tem uma regulação financeira progressiva pelo BACEN — o que nos coloca em posição potencialmente mais avançada que a Nigéria para este salto."

---

## SLIDE 12 — BENCHMARKING: MONICA.IM vs. ESTADO DA ARTE

**Título:** Monica.im no Ecossistema de IA: Posicionamento Competitivo Honesto

**Monica.im — Pontos Fortes:**
- ✅ Interface excepcional (extensão de navegador — acesso ubíquo)
- ✅ Multi-modelo (GPT-4, Claude, Gemini, Llama) — flexibilidade sem precedentes
- ✅ Suporte PT-BR nativo e multilíngue robusto
- ✅ Leitura de PDFs, tradução, geração de imagens em uma plataforma
- ✅ Custo acessível (Free: 40 queries/dia; Pro: $9.99/mês)
- ✅ Curva de aprendizado mínima — não requer expertise técnica

**Monica.im — Limitações Críticas para Uso Acadêmico:**
- ❌ Sem integração nativa com Scopus, PubMed, Web of Science
- ❌ Sem citações rastreáveis por padrão
- ❌ Sem suporte a SLR formal (PRISMA, PICO)
- ❌ Alucinações herdadas dos modelos base sem mitigação adicional
- ❌ Conformidade LGPD/GDPR não documentada publicamente

**Scoring comparativo:** Monica: 30/50 | Elicit: 38/50 | Scite.ai: 35/50 | Research Rabbit: 36/50

**Visualização sugerida:** Radar chart (teia de aranha) com todas as ferramentas posicionadas nas dimensões críticas

**Fala:**
> "Monica é uma ferramenta genuinamente impressionante para uso cotidiano. Eu uso, muitos pesquisadores usam. Mas precisamos ser honestos sobre o que ela é e o que ela não é. Para leitura de PDFs, tradução de papers, sumarização rápida, escrita assistida em PT-BR — Monica é excelente, possivelmente a melhor experiência disponível pelo custo. Para conduzir uma revisão sistemática de literatura que vai resultar em um artigo publicável em um periódico indexado — Monica não é a ferramenta certa. Você precisa do Elicit para a triagem, do Scite.ai para verificar a confiabilidade das fontes, e de um LLM como o Claude ou GPT-4 para a síntese final. Essas ferramentas trabalham juntas, não competem."

---

## SLIDE 13 — RISCOS TRANSVERSAIS: INTEGRIDADE, VIÉS E PRIVACIDADE

**Título:** Os Três Horsemen da IA Mal Implementada

**Risco 1 — Integridade Acadêmica:**
- 🚨 IA gera textos indistinguíveis de produção humana
- 🚨 Ferramentas de detecção em corrida permanente com geradores
- 🚨 Necessidade de redesign de avaliações acadêmicas, não apenas detecção

**Risco 2 — Viés Algorítmico:**
- 🚨 Modelos treinados predominantemente em inglês e contextos do Norte Global
- 🚨 Pesquisadores de países não-anglófonos sistematicamente desfavorecidos
- 🚨 Perspectivas minoritárias potencialmente excluídas da síntese algorítmica

**Risco 3 — Privacidade e Soberania de Dados:**
- 🚨 Dados sensíveis de pesquisa e aprendizado enviados a servidores privados
- 🚨 Monetização potencial de dados educacionais por plataformas privadas
- 🚨 LGPD e GDPR ainda insuficientes para a especificidade de dados de IA

**Visualização sugerida:** Triângulo de riscos com setas mostrando interdependências

**Fala:**
> "Estes três riscos não são teóricos — são documentados em estudos publicados e em casos reais. E eles têm uma característica comum: todos pioram com a velocidade de adoção não acompanhada por governança adequada. Adotar IA rápido, sem política de uso ético, sem treinamento de usuários, sem auditoria de dados — é como dar velocidade máxima a um carro sem freios. O nosso framework de implementação na próxima seção foi projetado especificamente para garantir que você acelere com os freios funcionando."

---

## SLIDE 14 — FRAMEWORK DE IMPLEMENTAÇÃO: 5 FASES + KPIs

**Título:** Como Implementar IA com Responsabilidade: O Framework em 5 Fases

```
FASE A — DIAGNÓSTICO (0-2 meses)
  KPIs: Inventário de ferramentas | Mapeamento de lacunas | Perfil de usuários
  Marco: Relatório de diagnóstico + Workshop de sensibilização

FASE B — PILOTO CONTROLADO (3-6 meses)
  KPIs: Taxa de adoção (%) | Redução de tempo em SLR | NPS dos usuários
  Marco: Ferramenta selecionada + Treinamento + Baseline estabelecido

FASE C — ESCALONAMENTO (7-12 meses)
  KPIs: Cobertura institucional (%) | Impacto em produtividade | Redução de viés
  Marco: Política de uso ético + Integração com repositório institucional

FASE D — GOVERNANÇA E AUDITORIA (13-18 meses)
  KPIs: Conformidade (%) | Incidentes de integridade | Satisfação docente/discente
  Marco: Comitê de ética IA + Auditoria algorítmica + Relatório anual

FASE E — INOVAÇÃO CONTÍNUA (18+ meses)
  KPIs: Publicações com suporte IA | Colaborações cross-disciplinares | ROI mensurável
  Marco: Laboratório de inovação + Parcerias com editoras
```

**Fala:**
> "Implantação de IA institucional não é um projeto de TI — é uma transformação organizacional. E transformações organizacionais bem-sucedidas seguem uma lógica específica: diagnóstico antes de prescrição, piloto antes de escalonamento, governança paralela à adoção, inovação contínua depois de consolidação. Cada fase tem KPIs mensuráveis porque o que não se mede não se melhora — e no caso da IA, o que não se mede pode causar dano silencioso."

---

## SLIDE 15 — LACUNAS DE PESQUISA IDENTIFICADAS

**Título:** O Que Ainda Não Sabemos: Lacunas Críticas do Estado da Arte

**Lacunas Técnicas:**
- ❓ Como mitigar alucinações especificamente em síntese científica (não apenas detecção)?
- ❓ Quão eficazes são SLRs automatizadas versus manuais em estudos de alta exigência metodológica?
- ❓ Qual o efeito de longo prazo (>5 anos) da dependência de IA no desenvolvimento cognitivo de estudantes?

**Lacunas Empíricas:**
- ❓ Onde estão os dados do Sul Global? A maioria dos estudos é do Norte Global
- ❓ Há evidência de efeito causal (não apenas correlacional) de ferramentas IA em desempenho acadêmico?
- ❓ Qual o ROI mensurável real (não estimado) de IA em pesquisa acadêmica por área de conhecimento?

**Lacunas de Governança:**
- ❓ Como regular IA em contextos acadêmicos sem sufocar a inovação?
- ❓ Quem é o "autor" legal de um trabalho co-produzido com IA?
- ❓ Como garantir auditabilidade de algoritmos usados em avaliação acadêmica?

**Fala:**
> "Paradoxalmente, quanto mais aprendemos sobre IA, mais claramente vemos o que não sabemos. E isso é saudável — é a ciência funcionando como deve. O que não é saudável é agir como se já soubéssemos tudo, adotando ferramentas em larga escala antes de termos evidências suficientes sobre seus efeitos de segunda e terceira ordem."

---

## SLIDE 16 — AGENDA DE PESQUISA FUTURA E HIPÓTESES TESTÁVEIS

**Título:** Próximas Fronteiras: O Que Precisa Ser Investigado

**Hipóteses Prioritárias:**

| # | Hipótese | Metodologia Sugerida | Janela |
|---|---|---|---|
| H1 | SLRs IA-assistidas têm qualidade comparável às manuais em medicina | RCT com duplo cego | 2-3 anos |
| H2 | Uso intensivo de IA educacional reduz autorregulação após 2 anos | Longitudinal controlado | 3-5 anos |
| H3 | Pesquisadores não-anglófonos são sistematicamente sub-ranqueados por algoritmos de IA | Auditoria algorítmica | 1-2 anos |
| H4 | Políticas de uso de IA aumentam integridade sem reduzir produtividade | Quasi-experimental | 2-4 anos |
| H5 | ROI real de IA em pesquisa varia significativamente por área | Estudo multi-institucional | 2-3 anos |

**Roadmap 2025-2030:**
- 2025-2026: Standardização de métricas de avaliação de ferramentas IA acadêmicas
- 2026-2027: Primeiros frameworks regulatórios específicos para IA acadêmica
- 2027-2029: Evidências longitudinais sobre efeitos cognitivos de longo prazo
- 2029-2030: Geração de pesquisadores formados inteiramente em ambiente IA-augmented

**Fala:**
> "A agenda de pesquisa futura que propomos não é especulação — é derivada diretamente das lacunas identificadas nos treze artigos do nosso corpus. Cada hipótese é testável, tem metodologia clara e janela temporal realista. Se apenas metade dessas investigações forem conduzidas com rigor nos próximos cinco anos, teremos a base de evidências necessária para tomar decisões de governança fundamentadas."

---

## SLIDE 17 — RECOMENDAÇÕES ESTRATÉGICAS POR STAKEHOLDER

**Título:** Quem Deve Fazer o Quê: Recomendações por Ator

**Para Pesquisadores:**
- ✅ Adotar Elicit + Consensus + Scite.ai para SLR — imediatamente
- ✅ Usar Claude/GPT-4 para síntese com verificação humana obrigatória
- ✅ Documentar uso de IA em seção de métodos (transparência autoral)
- ✅ Contribuir com dados para pesquisa sobre eficácia de ferramentas

**Para Gestores Institucionais (Reitores, Pró-reitores):**
- ✅ Implementar o Framework de 5 Fases descrito nesta apresentação
- ✅ Criar política de uso ético de IA até o fim de 2026
- ✅ Investir em formação de docentes — não apenas estudantes
- ✅ Negociar licenças institucionais para ferramentas especializadas

**Para Formuladores de Políticas Públicas:**
- ✅ Alinhar pesquisa acadêmica e discurso público (recomendação Artigo 8)
- ✅ Regulação baseada em evidências, não apenas em medos
- ✅ Garantir acesso equitativo a ferramentas de IA educacional
- ✅ Investir em modelos de IA locais (soberania de dados)

**Para Desenvolvedores e Empresas de IA:**
- ✅ Priorizar rastreabilidade de fontes — não apenas geração fluente
- ✅ Investir em dados de treinamento multilíngues e do Sul Global
- ✅ Publicar auditorias de viés por área de aplicação
- ✅ Oferecer modelos de licenciamento acessíveis para educação

**Fala:**
> "As transformações tecnológicas de magnitude civilizatória não acontecem por si sós — elas são moldadas por escolhas deliberadas de cada ator do sistema. Pesquisadores, gestores, legisladores e desenvolvedores têm papéis distintos e insubstituíveis nesta transformação. A boa notícia é que nenhum desses atores precisa esperar que os outros ajam primeiro. Cada um pode começar agora, no âmbito da sua influência."

---

## SLIDE 18 — CONCLUSÃO E CALL-TO-ACTION

**Título:** O Futuro da Comunicação Científica se Decide Agora

**Tese Central:**
> *"A inteligência artificial é o vetor mais significativo de transformação da produção e disseminação do conhecimento desde a invenção da impressão tipográfica — mas a magnitude dos seus benefícios potenciais é igualada pela magnitude dos seus riscos não gerenciados."*

**Os 3 Imperativos de Ação Imediata:**

```
1. ADOTAR com critério
   → Não toda IA para tudo — a ferramenta certa para cada tarefa
   
2. GOVERNAR com responsabilidade
   → Políticas antes de escalonamento, não depois do dano
   
3. PESQUISAR com urgência
   → As lacunas de evidências são um risco em si — precisamos de dados
```

**Call-to-Action:**
```
📌 PESQUISADORES: Comece hoje — experimente Elicit e Consensus
📌 GESTORES: Agende o diagnóstico institucional — 60 dias
📌 LEGISLADORES: Convoquem academia e sociedade civil — ouçam ambos
📌 TODOS: Documentem suas experiências — a ciência precisa de dados reais
```

**Fala:**
> "Vou encerrar com uma pergunta que não é retórica: qual é o custo de não agir? O custo de ignorar esta transformação não é zero. Enquanto algumas instituições se adaptam e ganham vantagem competitiva — em produção científica, em formação de estudantes, em inovação — aquelas que esperam ficam para trás em um ritmo acelerado. A janela de liderança não vai esperar. Mas — e este é o contrapeso necessário — agir rápido sem governança é pior que não agir. O equilíbrio entre velocidade de adoção e responsabilidade de implementação é o desafio geracional que estamos enfrentando. E ele não se resolve sozinho. Obrigado — vamos às perguntas."

---

## NOTAS DE PRODUÇÃO DA APRESENTAÇÃO

### Design Recomendado
- **Paleta de cores:** Azul escuro (#1a2f5a) + Branco (#ffffff) + Dourado/Âmbar (#f59e0b)
- **Fonte:** Inter ou IBM Plex Sans (corpo); Merriweather ou Playfair Display (títulos)
- **Estilo:** Minimalista-acadêmico — muito espaço em branco, dados em destaque, sem clipart
- **Ícones:** Lucide Icons ou Heroicons (open-source)

### Ferramentas de Criação
- **Gamma.app** (geração automática a partir deste roteiro — copie o texto, cole no Gamma, selecione tema acadêmico)
- **Google Slides** + extensão Unsplash para imagens
- **Canva Pro** (template "Academic Presentation")
- **PowerPoint** com tema personalizado baseado nas cores acima

### Visualizações Adicionais Recomendadas
1. **Slide 3:** Gráfico de linhas — crescimento de publicações vs. capacidade humana de leitura
2. **Slide 5:** Animação de embedding vectors 2D (redução PCA) mostrando proximidade semântica
3. **Slide 6:** Bubble chart — ferramentas posicionadas por especialização × custo × adoção (tamanho da bolha)
4. **Slide 12:** Radar chart (spider/web) — Monica vs. Elicit vs. Scite.ai vs. GPT-4o
5. **Slide 14:** Gantt chart — timeline das 5 fases de implementação

---

*Roteiro gerado como parte do conjunto analítico multidimensional sobre IA e publicação científica.*  
*Versão: 1.0 | Data: Maio 2026 | Extensão: 18 slides | Duração estimada: 45-60 minutos*
