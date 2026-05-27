# PLANILHA ESTRUTURADA — FERRAMENTAS E ABORDAGENS DE IA
## Análise Comparativa Completa: Domínios × Métricas × Riscos × Monica × Adoção

**Corpus de base:** 13 artigos científicos + estado da arte tecnológico (maio 2026)  
**Legenda de Scoring:** ⭐⭐⭐⭐⭐ Excelente | ⭐⭐⭐⭐ Bom | ⭐⭐⭐ Adequado | ⭐⭐ Limitado | ⭐ Insuficiente  

---

## TABELA 1 — FERRAMENTAS PARA PUBLICAÇÃO ACADÊMICA E PESQUISA

| # | Ferramenta | Domínio | Métricas de Eficácia | Riscos Críticos | Diferencial vs. Monica | Adoção | TRL | Custo | Rec. de Uso |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **GPT-4o** (OpenAI) | Geral — Escrita e Síntese | Top benchmarks MMLU; 40% redução tempo de escrita (casos); 100M+ usuários | Alucinações 3-8%; integridade acadêmica; LGPD | Monica USA GPT-4o como motor — capacidades similares, Monica adiciona UX | Consolidado | 8 | Médio | Uso geral com supervisão crítica |
| 2 | **Claude 3.5/4.x** (Anthropic) | Análise e Síntese Avançada | 200K tokens de contexto; menor taxa de alucinação; excelência em análise de documentos longos | Dependência de API; custo; sem integração acadêmica nativa | Monica usa Claude como opção — Claude raw oferece mais controle e janela maior | Crescente | 8 | Médio | Análise de documentos científicos extensos |
| 3 | **Elicit** (elicit.org) | SLR e Revisão Sistemática | 200M+ artigos; 70-80% redução de triagem (estimativa usuários); extração PICO automática | Cobertura parcial PT; inglês predominante; custo Pro | Monica é generalista — Elicit é especialista em SLR. Elicit supera Monica para SLR formal | Crescente | 7 | Baixo-Médio | **Ferramenta primária para SLR** |
| 4 | **Consensus** (consensus.app) | Síntese de Evidências Científicas | Respostas baseadas em peer-reviewed; indicador de nível de evidência (forte/mod/fraco) | Super-simplificação; limited Yes/No; cobertura parcial | Para verificar fatos científicos, Consensus é superior a Monica — rastreabilidade primária | Crescente | 7 | Baixo | Checagem de consenso científico |
| 5 | **Scite.ai** (scite.ai) | Citações Inteligentes | Distinção suporte/contraste/menção; análise de retratações; adoção em revistas líderes | Custo institucional alto; interface complexa | Monica NÃO tem equivalente — Scite faz o que Monica não consegue: tipologia de citações | Crescente | 8 | Alto | **Essencial para avaliação de literatura** |
| 6 | **Research Rabbit** | Mapeamento de Redes de Pesquisa | Visualização de redes; descoberta por similaridade semântica; alertas de novos artigos | Sem síntese textual; exploração visual apenas | Monica sintetiza — Research Rabbit mapeia. São complementares, não concorrentes | Crescente | 6 | Muito Baixo | Exploração inicial de campo desconhecido |
| 7 | **Semantic Scholar** | Indexação e Metadados | 203M+ artigos; embeddings SPECTER; API pública gratuita; SPECTER2 para similaridade | Qualidade de metadados inconsistente; UX básica | Monica pode usar via web search — Sem Sch é a infraestrutura que viabiliza Elicit e Res. Rabbit | Consolidado | 8 | Muito Baixo | **Infraestrutura para desenvolvedores** |
| 8 | **Perplexity AI** | Busca em Tempo Real + Síntese | Respostas com citações web; superior ao Google para perguntas complexas; atualizado 2024-2026 | Mistura fontes acadêmicas e não-acadêmicas; alucinações possíveis | Monica e Perplexity são concorrentes diretos generalistas — Perplexity > Monica em busca web em tempo real | Crescente | 8 | Baixo | Atualização sobre novidades científicas |
| 9 | **Scholarcy** | Sumarização e Extração | Sumários estruturados; extração de achados-chave; estimativa: 80% redução tempo de leitura | Qualidade inferior a LLMs avançados em artigos complexos; custo | Monica+Claude faz sumarização similar; Scholarcy tem estruturação pré-definida (achados, limitações) | Crescente | 7 | Baixo-Médio | Triagem rápida de alto volume de artigos |
| 10 | **Trinka** (trinka.ai) | Escrita Científica em Inglês | Correção específica para inglês científico; verificação por área; normas APA/AMA | Foco exclusivo em inglês; sem PT-BR | Monica pode revisar em PT-BR — Trinka é superior em inglês científico. Usar os dois juntos | Crescente | 8 | Baixo-Médio | **Pesquisadores BR submetendo em inglês** |
| 11 | **Monica.im** | Assistente Geral Multimodal | 40 queries/dia gratuitas; multi-modelo; leitura PDF; tradução; extensão navegador | Sem integração acadêmica nativa; alucinações herdadas; privacidade não auditada | Referência central desta análise (ver arquivo 06) | Crescente | 7 | Baixo-Médio | Produtividade cotidiana e leitura de PDFs |

---

## TABELA 2 — FERRAMENTAS PARA EDUCAÇÃO E APRENDIZADO

| # | Ferramenta | Domínio | Métricas de Eficácia | Riscos Críticos | Diferencial vs. Monica | Adoção | TRL | Custo | Rec. de Uso |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **ALEKS** (McGraw-Hill) | Tutoria Adaptativa — Matemática/Ciências | 25M+ estudantes; eficácia comprovada; mapeamento de knowledge space individual | Custo alto; limitado a exatas; coleta intensiva de dados | Monica responde dúvidas de matemática — ALEKS tem rigor pedagógico de sequenciamento que Monica não tem | Consolidado | 8 | Alto | Instituições de ensino em exatas |
| 2 | **Moodle + Chatbot IA** | LMS com IA Integrada | Automação FAQ; disponibilidade 24/7; custo incremental baixo sobre infraestrutura existente | Qualidade depende da base alimentada; manutenção constante | Monica como chatbot genérico — Moodle+chatbot tem vantagem de contexto institucional específico | Crescente | 6 | Médio | Instituições com Moodle já implantado |
| 3 | **Khanmigo** (Khan Academy) | Tutoria Socrática IA | Metodologia socrática; disponível em Khan Academy; foco em desenvolvimento de raciocínio, não respostas diretas | Limitado ao currículo Khan; dependência de plataforma; custo institucional | Monica dá respostas diretas — Khanmigo usa método socrático para desenvolver raciocínio. Objetivos pedagógicos diferentes | Crescente | 7 | Baixo-Médio | Educação K-12 e ensino superior básico |
| 4 | **Duolingo IA** | Aprendizado de Idiomas | 500M+ usuários; retenção comprovada; gamificação; evidências de proficiência | Superficialidade em níveis avançados; dependência da plataforma | Monica pode ajudar com idiomas — Duolingo tem sistema pedagógico gamificado muito superior para idiomas | Consolidado | 9 | Baixo | Aprendizado inicial e intermediário de idiomas |
| 5 | **Gamma.app IA** | Apresentações e Comunicação Acadêmica | Geração automática de slides a partir de texto; design profissional sem expertise; integração com Markdown | Qualidade de design pode ser genérica; dependência de templates | Monica pode sugerir estrutura de apresentação — Gamma.app executa a criação automaticamente | Crescente | 7 | Baixo | Pesquisadores criando apresentações de resultados |

---

## TABELA 3 — FERRAMENTAS PARA MERCADO, TRABALHO E ORGANIZAÇÕES

| # | Ferramenta | Domínio | Métricas de Eficácia | Riscos Críticos | Diferencial vs. Monica | Adoção | TRL | Custo | Rec. de Uso |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **ChatGPT Enterprise** | Assistente Corporativo Geral | Segurança de dados corporativos; sem treinamento com dados da empresa; auditoria de uso; 100K token context | Custo elevado; dependência OpenAI; mudanças de política | Monica é versão consumer — ChatGPT Enterprise tem conformidade corporativa que Monica não garante | Crescente | 9 | Alto | Grandes empresas com requisitos de conformidade |
| 2 | **Microsoft Copilot 365** | Produtividade Integrada ao Office | Integração nativa Office; análise de emails; geração de documentos; reuniões automatizadas (Teams) | Dependência do ecossistema Microsoft; custo adicional; privacidade | Monica funciona no navegador — Copilot funciona dentro do Word/Excel/Teams. Integração profunda vs. sobreposição lateral | Crescente | 8 | Alto | Organizações com ecossistema Microsoft 365 |
| 3 | **IBM Watson Assistant** (Bancário) | Atendimento ao Cliente — Setor Financeiro | Resolução de 60-80% consultas sem humano; NPS comparável; disponibilidade 24/7; multilíngue | Conformidade regulatória; custo de implementação; desconfiança cultural | Monica é assistente generalista — Watson é sistema de atendimento configurado para fluxos bancários regulamentados | Consolidado | 9 | Alto | Grandes instituições financeiras |
| 4 | **Julius AI** | Análise de Dados e Visualização | Análise de datasets via linguagem natural; geração de gráficos; integração Python/R | Limitado em datasets muito complexos; custo | Monica pode discutir análise de dados — Julius executa análise diretamente. Diferença entre consultoria e execução | Crescente | 7 | Médio | Pesquisadores e analistas sem expertise em programação |
| 5 | **Notion AI** | Produtividade e Organização de Pesquisa | Integração nativa no Notion; geração de conteúdo contextual; síntese de notas; templates | Qualidade inferior a modelos especializados; custo adicional | Monica é extensão de navegador — Notion AI vive dentro da base de conhecimento do usuário. Contexto profundo vs. acesso ubíquo | Crescente | 7 | Médio | Pesquisadores que usam Notion como PKM |

---

## TABELA 4 — SCORING COMPARATIVO UNIFICADO (1-5)

| Critério | Monica.im | Elicit | Consensus | Scite.ai | Res.Rabbit | Sem.Scholar | Perplexity | GPT-4o | Claude 4 | Trinka |
|---|---|---|---|---|---|---|---|---|---|---|
| Busca semântica acadêmica | 2 | 5 | 4 | 5 | 4 | 5 | 3 | 2 | 2 | 1 |
| Rastreabilidade de fontes | 2 | 5 | 5 | 5 | 4 | 5 | 3 | 2 | 2 | 5 |
| Suporte a SLR formal | 1 | 5 | 3 | 3 | 3 | 3 | 1 | 2 | 2 | 1 |
| Interface/UX (acessibilidade) | 5 | 3 | 4 | 3 | 4 | 2 | 5 | 5 | 3 | 4 |
| Suporte PT-BR | 5 | 2 | 1 | 1 | 2 | 3 | 4 | 5 | 5 | 1 |
| Mitigação de alucinações | 3 | 5 | 5 | 5 | 4 | 4 | 3 | 3 | 4 | 5 |
| Custo-benefício (gratuito) | 3 | 3 | 3 | 2 | 5 | 5 | 3 | 2 | 2 | 3 |
| Versatilidade de uso | 5 | 2 | 2 | 2 | 2 | 2 | 4 | 5 | 5 | 1 |
| Integração com bases acadêmicas | 1 | 5 | 4 | 5 | 4 | 5 | 2 | 1 | 1 | 1 |
| Escalabilidade institucional | 3 | 3 | 3 | 4 | 4 | 5 | 3 | 5 | 5 | 3 |
| **TOTAL (máx. 50)** | **30** | **38** | **34** | **35** | **36** | **39** | **31** | **32** | **31** | **24** |
| **% do Máximo** | **60%** | **76%** | **68%** | **70%** | **72%** | **78%** | **62%** | **64%** | **62%** | **48%** |

> **Leitura do Scoring**: Semantic Scholar lidera por ser infraestrutura aberta e verificável. Elicit e Research Rabbit são superiores em contexto acadêmico puro. Monica.im lidera em versatilidade e UX, tornando-a a opção mais indicada para adoção inicial e usuários não técnicos — mas deve ser complementada por ferramentas especializadas para uso acadêmico rigoroso.

---

## TABELA 5 — MATRIZ DE RISCO E GOVERNANÇA POR FERRAMENTA

| Ferramenta | Risco de Alucinação | Risco de Privacidade | Risco de Viés | Risco de Integridade Acadêmica | Conformidade LGPD/GDPR | Necessidade de Treinamento |
|---|---|---|---|---|---|---|
| GPT-4o | Alto | Médio | Médio | Alto | Médio (opção Enterprise) | Médio |
| Claude 4.x | Médio-Alto | Médio | Médio | Alto | Médio (via API) | Médio |
| Elicit | Baixo | Baixo | Baixo-Médio | Baixo | Médio | Baixo |
| Consensus | Baixo | Baixo | Baixo | Baixo | Médio | Muito Baixo |
| Scite.ai | Muito Baixo | Baixo | Baixo | Muito Baixo | Médio | Baixo |
| Research Rabbit | Muito Baixo | Baixo | Baixo | Muito Baixo | Médio | Baixo |
| Semantic Scholar | Muito Baixo | Muito Baixo | Baixo | Muito Baixo | Alto (open) | Baixo |
| Perplexity | Médio | Médio | Médio | Médio | Médio | Baixo |
| **Monica.im** | **Médio-Alto** | **Médio (não auditado)** | **Médio** | **Alto** | **⚠️ Não documentado** | **Baixo** |
| ALEKS | Muito Baixo | Médio-Alto (dados pedagógicos) | Médio | Muito Baixo | Médio | Médio |
| IBM Watson | Baixo | Baixo (enterprise) | Médio | N/A | Alto (enterprise) | Alto |
| Trinka | Muito Baixo | Médio | Baixo | Baixo | Médio | Muito Baixo |

---

## NOTAS METODOLÓGICAS DA PLANILHA

1. **TRL (Technology Readiness Level):** Escala NASA/ESA de 1-9. TRL 7+ = sistemas demonstrados em ambiente operacional. TRL 9 = sistema operacional completo.
2. **Status de Adoção:** Emergente (<100K usuários ativos acadêmicos); Crescente (100K-1M); Consolidado (>1M ou integração institucional sistêmica).
3. **Custo:** Muito Baixo (<$5/mês ou gratuito); Baixo ($5-15/mês); Médio ($15-50/mês ou equivalente institucional); Alto (>$50/mês ou licença institucional >$500/ano).
4. **Scoring (Tabela 4):** Avaliação qualitativa baseada em documentação pública, benchmarks disponíveis e análise do corpus de 13 artigos. Não constitui teste empírico controlado.
5. **Conformidade LGPD/GDPR:** Baseada em documentação pública disponível em maio de 2026. Recomenda-se verificação atualizada com os DPA's (Data Processing Agreements) de cada ferramenta antes de uso institucional.

---

*Planilha gerada como parte do conjunto analítico multidimensional sobre IA e publicação científica.*  
*Para versão CSV (importável em Excel/Google Sheets), ver arquivo: 03_planilha_estruturada.csv*
