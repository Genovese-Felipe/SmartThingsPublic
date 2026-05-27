# FRAMEWORK DE IMPLEMENTAÇÃO PRÁTICA
## IA na Publicação Científica, Educação e Organizações: Passo a Passo Validado

**Baseado em:** 13 artigos do corpus + estado da arte em gestão de transformação digital  
**Versão:** 1.0 | Maio 2026  
**Trilhas:** Academia | Empresas | Políticas Públicas  

---

## VISÃO GERAL DO FRAMEWORK

```
╔══════════════════════════════════════════════════════════════════════╗
║           FRAMEWORK PRISMA-IA (Práticas Responsáveis de            ║
║           Implementação Sistemática e Multidimensional de IA)      ║
╠══════════════════════════════════════════════════════════════════════╣
║  FASE A    │  FASE B    │  FASE C    │  FASE D    │  FASE E        ║
║ Diagnóstico│  Piloto    │  Escala    │ Governança │  Inovação      ║
║  0-2 meses │ 3-6 meses  │ 7-12 meses │ 13-18 meses│  18+ meses    ║
╚══════════════════════════════════════════════════════════════════════╝
```

**Princípios Fundadores do Framework:**
1. **Diagnóstico antes de prescrição** — não existe solução universal
2. **Piloto antes de escalonamento** — falhar pequeno para aprender grande
3. **Governança paralela** — não depois do dano, mas durante a adoção
4. **Medição contínua** — o que não se mede não se melhora
5. **Iteração deliberada** — cada ciclo de feedback informa o próximo

---

## TRILHA 1: ACADEMIA (Universidades, Institutos de Pesquisa, Grupos de Pesquisa)

### FASE A — DIAGNÓSTICO INSTITUCIONAL (Meses 0-2)

**Objetivo:** Compreender o estado atual, as lacunas e o potencial de adoção

#### Atividades Detalhadas

**A.1 — Auditoria de Ferramentas Existentes**
- [ ] Inventariar todas as ferramentas digitais usadas na pesquisa (incluindo informais)
- [ ] Mapear processos: busca de literatura, gestão de referências, escrita, análise de dados, submissão
- [ ] Identificar ferramentas de IA já em uso não-oficial (shadow IT acadêmico)
- [ ] Documentar licenças existentes e oportunidades de negociação consórcio

**A.2 — Mapeamento de Stakeholders e Necessidades**
- [ ] Pesquisa com pesquisadores (survey: 10-15 minutos)
- [ ] Entrevistas semi-estruturadas com líderes de grupo (8-12 entrevistas)
- [ ] Focus group com estudantes de pós-graduação (2-3 grupos de 8-10 pessoas)
- [ ] Mapeamento de perfil de literacia digital por grupo/departamento

**A.3 — Análise de Infraestrutura**
- [ ] Capacidade de rede e hardware disponível
- [ ] Sistemas de biblioteca e bases de dados contratados (Scopus? WoS? PubMed?)
- [ ] Repositório institucional e sistema de CRIS (Current Research Information System)
- [ ] Conformidade com LGPD: mapeamento de fluxo de dados de pesquisa

**A.4 — Benchmarking Externo**
- [ ] Identificar 3-5 instituições similares que já implementaram IA para pesquisa
- [ ] Análise de casos de sucesso e fracasso documentados
- [ ] Mapeamento de melhores práticas por tipo de disciplina (exatas vs. humanas vs. saúde)

#### KPIs da Fase A

| KPI | Método de Medição | Meta |
|---|---|---|
| Taxa de resposta ao survey | % de pesquisadores que responderam | >60% |
| Ferramentas identificadas | Número total de ferramentas em uso | Inventário completo |
| Departamentos mapeados | % dos departamentos cobertos | 100% |
| Nível de literacia digital | Média em escala 1-5 por grupo | Baseline estabelecido |

#### Marco de Entrega: Relatório de Diagnóstico + Workshop de Sensibilização
- Relatório executivo: máx. 20 páginas + apêndices
- Workshop de sensibilização: 4 horas, com demonstração de ferramentas
- Proposta de seleção de ferramentas para piloto (3 candidatas com justificativa)

---

### FASE B — PILOTO CONTROLADO (Meses 3-6)

**Objetivo:** Testar a implementação em escala limitada, coletar dados de eficácia e ajustar

#### Atividades Detalhadas

**B.1 — Seleção e Configuração da Ferramenta**
- [ ] Definir critérios de seleção (prioridade: rastreabilidade de fontes, integração com bases existentes, suporte PT-BR, conformidade LGPD)
- [ ] Negociar licença piloto (gratuita ou de baixo custo) por 3-6 meses
- [ ] Configurar acesso para grupo piloto (50-100 usuários ideal)
- [ ] Estabelecer canal de suporte técnico e de conteúdo

**B.2 — Formação e Capacitação**
- [ ] Treinamento inicial: 8 horas (4h conceitual + 4h hands-on)
- [ ] Tutoriais em vídeo para 5-8 casos de uso principais
- [ ] Comunidade de prática: grupo de comunicação assíncrona (WhatsApp/Slack)
- [ ] Designar "campeões de IA" por área (2-3 pesquisadores entusiastas)

**B.3 — Protocolos de Uso Ético**
- [ ] Elaborar diretrizes de uso ético: o que é permitido, recomendado, proibido
- [ ] Definir política de declaração de uso de IA em publicações
- [ ] Estabelecer protocolo de verificação de output de IA antes de uso acadêmico
- [ ] Criar sistema de reporte de erros/alucinações identificados

**B.4 — Coleta de Dados do Piloto**
- [ ] Instrumentar uso com analytics (quando a plataforma permite)
- [ ] Survey de satisfação no mês 2 e mês 4 do piloto
- [ ] Diário de uso: formulário simples de reporte semanal por campeão
- [ ] Análise de produção científica (submissões, aprovações) do grupo piloto vs. controle

#### KPIs da Fase B

| KPI | Método de Medição | Meta |
|---|---|---|
| Taxa de adoção | % de usuários do piloto com uso semanal | >40% |
| Redução de tempo em SLR | Comparação pré/pós para projetos similares | -30% ou mais |
| NPS (Net Promoter Score) | Survey de satisfação | >40 |
| Incidentes de integridade | Casos identificados de uso inadequado | <5% dos usuários |
| Qualidade percebida | Avaliação 1-5 de qualidade dos outputs | >3.5 |

#### Marco de Entrega: Relatório de Piloto + Decisão de Escalonamento
- Relatório de aprendizados (o que funcionou, o que não funcionou, por quê)
- Recomendação Go/No-Go para escalonamento
- Proposta de ajustes para a Fase C

---

### FASE C — ESCALONAMENTO INSTITUCIONAL (Meses 7-12)

**Objetivo:** Expandir a adoção para toda a instituição com governança consolidada

#### Atividades Detalhadas

**C.1 — Expansão Estruturada**
- [ ] Negociar licença institucional (anual) com desconto de volume
- [ ] Configurar Single Sign-On (SSO) institucional para facilitar acesso
- [ ] Integrar com sistemas existentes (repositório, CRIS, plataforma de publicação institucional)
- [ ] Estabelecer Helpdesk dedicado (pode ser interno)

**C.2 — Política Formal de Uso de IA**
- [ ] Elaborar política com participação de pesquisadores, docentes, estudantes e TI
- [ ] Submeter para aprovação em instâncias de governança (CONSU, CEPE, ou equivalente)
- [ ] Alinhar com políticas de integridade acadêmica existentes
- [ ] Definir processo de atualização da política (revisão semestral mínima — IA muda rápido)

**C.3 — Formação em Escala**
- [ ] Programa de formação contínua: módulos online autoinstrucionais
- [ ] Atualização de ementas: incluir competências de IA em pós-graduação
- [ ] Capacitação de docentes: programa específico para professores (80% dos acadêmicos têm baixa literacia em IA)
- [ ] Parceria com empresas de IA para formação avançada gratuita ou subsidiada

**C.4 — Monitoramento de Impacto**
- [ ] Dashboard de adoção em tempo real (quando a plataforma oferece analytics)
- [ ] Análise trimestral de produção científica (artigos submetidos, aprovados, fatores de impacto)
- [ ] Auditoria semestral de incidentes de integridade acadêmica
- [ ] Comparativo com instituições similares (benchmarking externo)

#### KPIs da Fase C

| KPI | Método de Medição | Meta |
|---|---|---|
| Cobertura institucional | % de pesquisadores com acesso e uso regular | >70% |
| Impacto na produção científica | Variação em submissões/aprovações YoY | +15% submissões |
| Conformidade com política | % de publicações com declaração de uso de IA | >90% |
| Redução de tempo em revisão | Comparação com baseline da Fase B | -40% tempo em SLR |

#### Marco de Entrega: Política Aprovada + Dashboard Institucional + Relatório Semestral

---

### FASE D — GOVERNANÇA E AUDITORIA (Meses 13-18)

**Objetivo:** Consolidar estrutura de governança, conduzir auditoria e ajustar baseado em dados

#### Atividades Detalhadas

**D.1 — Comitê Institucional de Ética em IA**
- [ ] Composição: pesquisadores (multidisciplinar), representante discente, especialista em ética, representante de TI, jurídico
- [ ] Mandato: revisão de política, análise de casos, orientação de pesquisa
- [ ] Reuniões mensais com atas publicadas (transparência)
- [ ] Conexão com Comitê de Ética em Pesquisa existente

**D.2 — Auditoria Algorítmica**
- [ ] Contratar auditoria independente de viés nas ferramentas adotadas
- [ ] Analisar especificamente: viés de gênero, étnico-racial e geográfico nos outputs
- [ ] Testar com datasets de pesquisadores de diferentes áreas e origens
- [ ] Publicar relatório de auditoria (transparência pública)

**D.3 — Avaliação de Impacto Longitudinal**
- [ ] Comparar métricas de produção científica 12 meses antes vs. 12 meses depois
- [ ] Avaliar percepção de equidade no acesso e nos benefícios (survey incluindo grupos sub-representados)
- [ ] Análise de qualidade das publicações (não apenas quantidade)
- [ ] Avaliar impacto na formação de estudantes (tempo de conclusão, qualidade de teses)

#### KPIs da Fase D

| KPI | Método de Medição | Meta |
|---|---|---|
| Conformidade com política | % de atividades em conformidade com auditoria | >95% |
| Incidentes de integridade | Número de casos reportados e tratados | Tendência decrescente |
| Satisfação geral | Survey anual completo | >4.0/5.0 |
| Achados de auditoria resolvidos | % de recomendações da auditoria implementadas | >80% |

#### Marco de Entrega: Relatório Anual de Governança de IA + Relatório de Auditoria Pública

---

### FASE E — INOVAÇÃO CONTÍNUA (18+ meses)

**Objetivo:** Estabelecer a instituição como referência em uso responsável de IA na pesquisa

#### Atividades Detalhadas

**E.1 — Laboratório de Inovação em Comunicação Científica**
- [ ] Criar grupo interdisciplinar de pesquisa sobre IA e comunicação científica
- [ ] Conduzir as hipóteses de pesquisa identificadas na análise (ver Arquivo 07)
- [ ] Publicar resultados — contribuir com o corpus de evidências globais
- [ ] Compartilhar ferramentas e metodologias (open source quando possível)

**E.2 — Parcerias Estratégicas**
- [ ] Acordos com editoras científicas para integração de fluxos com IA
- [ ] Parceria com empresas de IA para acesso antecipado a novas funcionalidades
- [ ] Colaborações inter-institucionais para pesquisa conjunta sobre IA
- [ ] Participação em redes internacionais de pesquisa em IA e comunicação científica

**E.3 — Inovação nos Formatos de Publicação**
- [ ] Explorar formatos de publicação emergentes: artigos executáveis, revisões vivas
- [ ] Testar repositório de dados de pesquisa com IA para descoberta e síntese
- [ ] Desenvolver protocolo institucional para publicações data-driven

#### KPIs da Fase E

| KPI | Método de Medição | Meta |
|---|---|---|
| Publicações sobre IA na pesquisa | Artigos publicados pela própria instituição | 3-5/ano |
| Colaborações cross-disciplinares | Projetos inter-departamentais com componente IA | +30% |
| ROI mensurável | Valor gerado por IA dividido por custo de implementação | >200% |
| Reconhecimento externo | Rankings, prêmios, menções como referência | 2-3/ano |

---

## TRILHA 2: EMPRESAS E ORGANIZAÇÕES

### Adaptação do Framework para o Contexto Corporativo

#### Diferenças Críticas Academia vs. Empresa

| Dimensão | Academia | Empresa |
|---|---|---|
| Objetivo primário | Produção e disseminação de conhecimento | Criação de valor e competitividade |
| Métrica principal | Produção científica, formação | ROI, eficiência operacional, NPS |
| Cultura de mudança | Conservadora, autônoma, horizontal | Variável, hierárquica, orientada a resultados |
| Regulação | LGPD + Normas acadêmicas | LGPD + Regulação setorial específica |
| Horizonte temporal | Longo prazo (décadas) | Curto-médio prazo (trimestral/anual) |
| Stakeholders-chave | Pesquisadores, docentes, estudantes | Colaboradores, gestores, clientes, reguladores |

#### Fases Corporativas Adaptadas

**FASE A-Corp — Diagnóstico de Uso de IA (4-6 semanas)**
- Mapeamento de processos que mais se beneficiariam de IA (Artigo 9: foco em redução real de carga cognitiva)
- Identificação de shadow IT de IA (uso não autorizado já existente)
- Avaliação de risco regulatório por setor (bancário, saúde, jurídico: alta regulação; outros: média)
- Competência digital dos colaboradores: survey rápido

**FASE B-Corp — POC (Proof of Concept) por Caso de Uso (6-12 semanas)**
- Selecionar 2-3 casos de uso com ROI potencial mais claro
- Implementar POC com métricas claras e período definido
- Medir: tempo de tarefa, qualidade de output, satisfação do colaborador, erros/incidentes
- Artigo 9 alerta: medir carga cognitiva líquida, não apenas velocidade — automatizar uma etapa mas criar verificação adicional pode ser negativo

**FASE C-Corp — Escalonamento Seletivo (3-6 meses)**
- Expandir apenas os casos de uso com ROI comprovado no POC
- Nunca escalar antes de ter política de uso claro e treinamento adequado
- Integrar com sistemas corporativos existentes (CRM, ERP, HRIS)
- Estabelecer protocolo de escalação humana para decisões de alto impacto

**FASE D-Corp — Conformidade e Auditoria Contínua**
- IA Act da UE: requer avaliação de risco para sistemas de IA de "alto risco"
- LGPD: toda IA que processa dados pessoais precisa de base legal e DPA
- Auditoria de viés: especialmente crítica em IA para RH, crédito, atendimento
- Transparência para colaboradores: direito de saber quando decisão foi informada por IA

**FASE E-Corp — IA como Vantagem Competitiva Sustentável**
- Investir em dados proprietários de alta qualidade (o "petróleo" da era da IA)
- Desenvolver capacidade interna de fine-tuning/RAG com dados corporativos
- Parcerias estratégicas com fornecedores de IA (não dependência de um único)
- Publicar boas práticas — reputação de uso responsável de IA como ativo

#### KPIs Corporativos Específicos

| KPI | Meta Sugerida | Prazo |
|---|---|---|
| Redução de tempo em tarefas rotineiras | -25% ou mais | 6 meses pós-implementação |
| NPS de colaboradores sobre ferramentas IA | >40 | 6 meses |
| Taxa de erro em tarefas IA-assistidas | -15% vs. manual | 6 meses |
| ROI de iniciativas IA | >150% no primeiro ano | 12 meses |
| Incidentes de conformidade relacionados à IA | 0 (zero tolerância) | Contínuo |
| Taxa de adoção por colaboradores | >60% dos alvos | 9 meses |

---

## TRILHA 3: POLÍTICAS PÚBLICAS

### Framework para Gestores Públicos e Legisladores

#### Contexto: O Gap Academia-Público (Artigo 8)

O Artigo 8 do corpus documenta que existe um abismo entre o que a pesquisa acadêmica sabe sobre IA e democracia e o que o discurso público debate. Políticas públicas efetivas precisam **integrar ambas as perspectivas**.

#### Fases para Formulação de Política Pública de IA

**FASE A-Gov — Diagnóstico Participativo (3-6 meses)**
- Consulta pública estruturada: academia + sociedade civil + setor privado + cidadãos
- Mapeamento de legislação existente (LGPD, Marco Civil, PL 2338/2023)
- Análise comparativa internacional: EU AI Act, EO 14110 EUA, estratégias nacionais de IA
- Identificação de áreas de aplicação pública de IA em funcionamento (sem regulação)

**FASE B-Gov — Regulação Baseada em Risco (6-12 meses)**
- Adotar abordagem de risco (como EU AI Act): alto risco = regulação intensa; baixo risco = autorregulação
- Priorizar regulação de: IA em saúde, crédito, Justiça, educação pública, segurança pública
- Criar sandbox regulatório para inovação sem punição por erros não intencionais
- Garantir que pesquisadores acadêmicos participem de grupos técnicos de regulação

**FASE C-Gov — Implementação e Fiscalização**
- Criar/fortalecer autoridade regulatória de IA com expertise técnica real
- Mandatos de auditoria para sistemas de IA de alto risco em uso pelo Estado
- Transparência algorítmica: cidadãos têm direito de saber quando decisão pública foi informada por IA
- Investimento em capacidade técnica do Estado (não terceirizar todo o conhecimento)

**FASE D-Gov — Equidade e Inclusão**
- Garantir que benefícios de IA sejam acessíveis a toda a população (não apenas usuários digitais)
- Programas de literacia digital e de IA em escolas públicas
- Acesso equitativo a ferramentas de IA educacional (não criar nova dimensão de desigualdade)
- Monitoramento de viés nos sistemas de IA do Estado: avaliação periódica obrigatória

**FASE E-Gov — Soberania e Inovação**
- Investimento em capacidade de IA nacional (evitar dependência total de fornecedores estrangeiros)
- Política de dados abertos de governo para treinar modelos nacionais
- Parcerias público-privadas com salvaguardas de interesse público
- Participação em fóruns internacionais de governança de IA (ONU, G20, OCDE)

#### KPIs de Política Pública

| KPI | Meta | Prazo |
|---|---|---|
| Regulação de IA de alto risco em vigor | 100% dos sistemas identificados regulados | 24 meses |
| Literacia digital da população | Índice nacional de literacia digital: +20% | 36 meses |
| Acesso a ferramentas IA educacionais em escolas públicas | >80% das escolas | 36 meses |
| Auditoria de sistemas IA públicos | 100% dos sistemas de alto risco auditados | 12 meses |
| Participação da sociedade civil em regulação | Consultas públicas para cada regulação | Contínuo |

---

## FERRAMENTAS DE SUPORTE À IMPLEMENTAÇÃO

### Templates e Instrumentos Prontos para Uso

#### Template 1: Survey de Diagnóstico de Literacia Digital (Academia)
```
1. Com que frequência você usa ferramentas de IA em sua pesquisa?
   □ Diariamente  □ Semanalmente  □ Raramente  □ Nunca
   
2. Quais ferramentas você usa? (selecione todas que aplicam)
   □ ChatGPT/GPT-4  □ Claude  □ Elicit  □ Consensus  □ Scite.ai
   □ Research Rabbit  □ Monica.im  □ Perplexity  □ Outras: ___
   
3. Para quais tarefas você usa IA? (selecione todas que aplicam)
   □ Busca de literatura  □ Escrita de artigos  □ Revisão gramatical
   □ Análise de dados  □ Geração de ideias  □ Resumo de artigos
   □ Tradução  □ Outras: ___
   
4. Qual é seu nível de confiança nos outputs de IA? (1-5)
   1 = Nunca confio  5 = Confio sempre
   
5. Você declara o uso de IA nas suas publicações?
   □ Sempre  □ Às vezes  □ Nunca  □ Não sabia que devia
   
6. Qual seria sua necessidade prioritária de treinamento?
   □ Como usar ferramentas de busca IA  □ Como verificar outputs de IA
   □ Como citar uso de IA  □ Política de integridade com IA
   □ Análise de dados com IA  □ Escrita assistida por IA
```

#### Template 2: Política de Uso de IA — Estrutura Mínima

```
POLÍTICA DE USO RESPONSÁVEL DE INTELIGÊNCIA ARTIFICIAL EM PESQUISA
[Nome da Instituição] | Versão X.X | Data de aprovação: __/__/____

1. ESCOPO: Esta política aplica-se a todos os pesquisadores, docentes e 
   estudantes de pós-graduação da [Instituição] que utilizem ferramentas 
   de IA em atividades de pesquisa acadêmica.

2. USOS PERMITIDOS:
   - Busca e síntese de literatura (com verificação humana obrigatória)
   - Assistência na redação e revisão de textos (com autoria humana preservada)
   - Análise exploratória de dados (com validação estatística humana)
   - Tradução de textos científicos (com revisão por profissional)

3. USOS RESTRITOS (requerem aprovação do orientador/supervisor):
   - Geração de texto para secções centrais de artigos
   - Análise de dados que constituirão resultados principais
   - Uso em avaliações acadêmicas

4. USOS PROIBIDOS:
   - Apresentar output de IA como trabalho intelectual próprio sem declaração
   - Usar IA para gerar dados ou resultados fictícios
   - Submeter dados de pesquisa confidenciais a plataformas não aprovadas
   - Usar IA para manipular ou falsificar revisões por pares

5. DECLARAÇÃO OBRIGATÓRIA: Todo uso de ferramentas de IA deve ser declarado
   na seção de Métodos ou em Notas do Autor da publicação.

6. CONFORMIDADE COM LGPD: Dados de pesquisa contendo informações pessoais 
   não devem ser submetidos a ferramentas de IA sem anonimização prévia e 
   avaliação jurídica de conformidade.

7. REVISÃO: Esta política será revisada semestralmente pelo Comitê de 
   Ética em IA.
```

#### Template 3: Avaliação de ROI de Iniciativa de IA

```
COMPONENTE | VALOR/CUSTO | OBSERVAÇÃO
────────────────────────────────────────────────────────────
CUSTOS:
  Licença de ferramenta    | R$ ___/mês    | X usuários × preço
  Treinamento inicial      | R$ ___        | Horas × custo hora
  Treinamento contínuo     | R$ ___/ano    | Estimativa
  Suporte técnico          | R$ ___/mês    | Interno ou terceiro
  Auditoria e compliance   | R$ ___/ano    | Estimativa
  TOTAL CUSTO 12 MESES     | R$ ___        |

BENEFÍCIOS QUANTIFICÁVEIS:
  Redução tempo em SLR     | R$ ___        | Horas poupadas × custo hora
  Redução tempo em escrita | R$ ___        | Horas poupadas × custo hora
  Redução erros/retrabalho | R$ ___        | Estimativa de custo de erro
  Aumento de produção      | R$ ___        | Publicações adicionais × valor
  TOTAL BENEFÍCIOS 12 M.   | R$ ___        |

ROI = (Benefícios - Custos) / Custos × 100 = ___%

BENEFÍCIOS INTANGÍVEIS (não quantificados):
  - Melhoria de qualidade das publicações
  - Aumento de satisfação dos pesquisadores
  - Vantagem competitiva em captação de recursos
  - Reputação institucional em inovação responsável
```

---

## CRONOGRAMA CONSOLIDADO — VISUAL DE GANTT

```
MESES:        1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20+
─────────────────────────────────────────────────────────────────────────
FASE A       ████████
  A.1 Audit. ████
  A.2 Survey     ████
  A.3 Infra.        ██
  A.4 Bench.        ██
  MARCO:              ⬛ Relatório Diagnóstico

FASE B              ████████████
  B.1 Config.         ████
  B.2 Formação           ████
  B.3 Ético               ██
  B.4 Dados               ████████
  MARCO:                          ⬛ Relatório Piloto

FASE C                          ████████████████
  C.1 Expansão                    ████
  C.2 Política                       ████████
  C.3 Formação                              ████
  C.4 Monitor.                    ████████████████
  MARCO:                                          ⬛ Política Aprovada

FASE D                                      ████████████
  D.1 Comitê                                  ████
  D.2 Auditoria                                  ████████
  D.3 Avaliação                                      ████
  MARCO:                                              ⬛ Relatório Anual

FASE E                                                      ████████████▶
  E.1 Lab Inovação                                              ████████▶
  E.2 Parcerias                                                   ████▶
  E.3 Publicação                                                      ▶
  MARCO:                                                           ⬛ Continuum
```

---

## CHECKLIST DE PRONTIDÃO PARA IMPLEMENTAÇÃO

### Antes de iniciar (Fase A), confirme:

**Técnico:**
- [ ] Infraestrutura de rede suporta uso de plataformas de IA em cloud
- [ ] Política de firewall permite acesso às ferramentas selecionadas
- [ ] Há suporte de TI disponível para configuração e troubleshooting
- [ ] Dados sensíveis de pesquisa foram mapeados e protegidos

**Organizacional:**
- [ ] Há apoio da liderança (Reitor/Pró-reitor ou equivalente corporativo)
- [ ] Orçamento está aprovado para pelo menos Fases A e B
- [ ] Há campeões de IA identificados (pessoas entusiastas que vão puxar a adoção)
- [ ] Comunicação sobre a iniciativa está planejada (evitar surpresas)

**Jurídico e Ético:**
- [ ] Jurídico revisou contratos das ferramentas candidatas (DPA, ToS)
- [ ] Conformidade LGPD foi avaliada para os casos de uso planejados
- [ ] Comitê de Ética (ou equivalente) foi consultado
- [ ] Política de propriedade intelectual para outputs de IA foi considerada

**Pedagógico/Cultural:**
- [ ] Há consciência de que treinamento é tão importante quanto a ferramenta
- [ ] Há plano para lidar com resistência cultural ("IA vai roubar meu emprego/nota")
- [ ] Há estratégia para evitar dependência excessiva (promover pensamento crítico)
- [ ] Há mecanismo de feedback para melhorar continuamente

---

*Framework desenvolvido como parte do conjunto analítico multidimensional sobre IA e publicação científica.*  
*Versão 1.0 | Maio 2026 | Baseado em: 13 artigos do corpus + estado da arte em gestão de transformação digital*  
*Para uso imediato — adaptar conforme contexto institucional específico*
