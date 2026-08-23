<!--
Sync Impact Report
Version change: template -> 1.0.0
Modified principles:
- [PRINCIPLE_1_NAME] -> I. Simplicidade para um unico restaurante
- [PRINCIPLE_2_NAME] -> II. Separacao clara de responsabilidades
- [PRINCIPLE_3_NAME] -> III. Experiencia mobile-first e design intencional
- [PRINCIPLE_4_NAME] -> IV. Backend integrado e dados pragmaticos
- [PRINCIPLE_5_NAME] -> V. Qualidade, seguranca e operacao enxuta
Added sections:
- Stack e Restricoes Obrigatorias
- Fluxo de Desenvolvimento e Qualidade
Removed sections:
- None
Templates requiring updates:
- ✅ updated: c:\Users\Ferdinand\Desktop\Projetos\sistema-cardapio\.specify\templates\plan-template.md
- ✅ updated: c:\Users\Ferdinand\Desktop\Projetos\sistema-cardapio\.specify\templates\spec-template.md
- ✅ updated: c:\Users\Ferdinand\Desktop\Projetos\sistema-cardapio\.specify\templates\tasks-template.md
- ⚠ pending: c:\Users\Ferdinand\Desktop\Projetos\sistema-cardapio\.specify\templates\commands\*.md (directory not present in repository)
Follow-up TODOs:
- None
-->
# Sistema de Cardapio Digital Constitution

## Core Principles

### I. Simplicidade para um unico restaurante
O sistema MUST ser projetado para atender um unico restaurante neste momento.
Complexidade orientada a multi-restaurante MUST NOT ser introduzida sem necessidade
real comprovada. Evolucao futura e permitida, mas ela MUST acontecer apenas quando
existirem requisitos concretos que justifiquem a mudanca. Quando houver duvida entre
solucao generica e solucao simples, a simples vence.

### II. Separacao clara de responsabilidades
O codigo MUST manter separacao explicita entre UI, logica de negocio e acesso a dados.
As estruturas `app/`, `components/`, `features/`, `lib/` e `services/` SHOULD ser
preservadas como base organizacional do projeto. Abstracoes so podem ser adicionadas
quando melhorarem legibilidade, manutencao ou isolamento de regra de negocio.

### III. Experiencia mobile-first e design intencional
Toda interface publica MUST ser concebida primeiro para mobile. O cardapio MUST
priorizar leitura rapida, navegacao simples e identidade visual forte. A area
administrativa MUST priorizar produtividade, poucos cliques e feedback claro, com
uso consistente de `shadcn/ui`. Decisoes visuais MUST favorecer qualidade percebida
e usabilidade antes de velocidade de entrega.

### IV. Backend integrado e dados pragmaticos
O backend MUST permanecer dentro do ecossistema Next.js por meio de Server Actions
e/ou Route Handlers; um backend separado MUST NOT ser criado sem justificativa
arquitetural documentada. O banco de dados padrao MUST ser PostgreSQL via Supabase.
O uso de `restaurant_id` em todas as tabelas MUST NOT ser imposto agora; a modelagem
deve refletir o escopo real de um unico restaurante.

### V. Qualidade, seguranca e operacao enxuta
Qualidade vence velocidade quando houver conflito. O projeto MUST usar TypeScript sem
`any`, funcoes pequenas, baixa duplicacao e validacao tanto no frontend quanto no
backend com Zod e React Hook Form quando aplicavel. A autenticacao administrativa
MUST usar Supabase Auth, rotas administrativas MUST ser protegidas e toda validacao
sensivel MUST acontecer no servidor. Testes automatizados nao sao obrigatorios no
inicio, mas cada feature MUST permanecer implementavel e verificavel sem degradar a
manutenibilidade. O gerenciador de pacotes MUST ser exclusivamente `pnpm`.

## Stack e Restricoes Obrigatorias

O frontend MUST usar Next.js, TypeScript, Tailwind, shadcn/ui e Framer Motion.
ESLint e Prettier MUST permanecer ativos como padroes de estilo e consistencia.
Deploy MUST considerar Vercel para aplicacao e Supabase para banco e autenticacao.
Consultas e fluxos de renderizacao MUST evitar trabalho desnecessario, com foco em
boa performance no mobile.

## Fluxo de Desenvolvimento e Qualidade

Cada especificacao, plano e conjunto de tarefas gerado pelo Speckit MUST respeitar
o escopo de um unico restaurante e explicitar qualquer aumento de complexidade. O
plano tecnico MUST registrar quando uma decisao introduzir estrutura extra, camada
adicional ou preparacao antecipada para cenarios futuros. O backlog de tarefas MUST
favorecer entregas independentes e incrementais, com MVP funcional antes de expansoes.
Quando testes nao forem criados, a estrategia de verificacao manual MUST ser clara.

## Governance

Esta constituicao prevalece sobre preferencias locais de implementacao. Toda PR,
plano ou conjunto de tarefas MUST verificar aderencia a estes principios durante
revisao. Alteracoes nesta constituicao MUST ser registradas neste arquivo, com
atualizacao do relatorio de impacto e versionamento semantico: MAJOR para mudancas
incompativeis de principios, MINOR para novos principios ou ampliacoes normativas,
e PATCH para clarificacoes sem mudanca de direcao. Revisoes de conformidade SHOULD
ocorrer sempre que uma feature introduzir nova camada arquitetural, mudar a stack
principal ou adicionar complexidade que afete simplicidade, UX, seguranca ou operacao.

**Version**: 1.0.0 | **Ratified**: 2026-03-21 | **Last Amended**: 2026-03-21
