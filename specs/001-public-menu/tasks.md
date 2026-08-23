# Tasks: Cardapio Publico

**Input**: Design documents from `/specs/001-public-menu/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Nenhuma task automatizada de teste foi adicionada nesta fase porque a spec nao exige TDD nem suite automatizada para a v1. A validacao manual obrigatoria fica concentrada no fechamento.

**Organization**: Tasks agrupadas por fase e por user story para permitir implementacao incremental, com cobertura de dados, backend e frontend.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo
- **[Story]**: Mapeia a task para a user story correspondente
- Cada task inclui o caminho exato do arquivo principal a ser criado ou alterado

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Criar a estrutura inicial da feature e os arquivos-base previstos no plano.

- [X] T001 Create the public menu feature structure in `app/(public)/[slug]/page.tsx`, `app/(public)/[slug]/loading.tsx`, `app/(public)/[slug]/error.tsx`, `app/(public)/[slug]/not-found.tsx`, `components/public-menu/`, `features/public-menu/`, `lib/supabase/`, and `services/public-menu/`
- [X] T002 [P] Create the database workspace for the feature in `supabase/migrations/001_public_menu_schema.sql`
- [X] T003 [P] Create the feature module entry files in `features/public-menu/types/public-menu.ts`, `features/public-menu/mappers/public-menu-mapper.ts`, and `features/public-menu/validation/public-menu-schema.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Entregar a base compartilhada de dados, leitura server-side e contratos internos antes das user stories.

**CRITICAL**: Nenhuma user story deve comecar antes desta fase.

- [X] T004 Define the `restaurant`, `category`, and `menu_item` schema, constraints, and indexes in `supabase/migrations/001_public_menu_schema.sql`
- [X] T005 [P] Configure the shared Supabase server/client access for the feature in `lib/supabase/server.ts` and `lib/supabase/client.ts`
- [X] T006 [P] Define the public menu domain and view model types in `features/public-menu/types/public-menu.ts`
- [X] T007 [P] Implement raw-to-view-model normalization rules for ordering, filtering, and page state mapping in `features/public-menu/mappers/public-menu-mapper.ts`
- [X] T008 Create the public menu payload validation helpers in `features/public-menu/validation/public-menu-schema.ts`
- [X] T009 Implement the shared public menu read service interface and error/state contract in `services/public-menu/get-public-menu.ts`
- [X] T010 Implement the shared normalization orchestration for service output in `services/public-menu/normalize-public-menu.ts`

**Checkpoint**: Dados, acesso server-side e contrato interno prontos para suportar as user stories.

---

## Phase 3: User Story 1 - Explorar o cardapio com rapidez (Priority: P1) MVP

**Goal**: Permitir que o cliente abra o link publico e visualize o cardapio organizado por categorias, com nome, preco, descricao e imagem quando existirem.

**Independent Test**: Acessar `/{slug}` com restaurante publicado e itens ativos; validar leitura rapida, categorias em sequencia, itens ordenados e layout consistente com e sem descricao/imagem.

### Implementation for User Story 1

- [X] T011 [US1] Implement the server-rendered public route using the shared read service in `app/(public)/[slug]/page.tsx`
- [X] T012 [P] [US1] Build the public menu page shell and content composition in `components/public-menu/menu-page-shell.tsx`
- [X] T013 [P] [US1] Build the restaurant header block for the public page in `components/public-menu/restaurant-header.tsx`
- [X] T014 [P] [US1] Build the category section renderer with ordered item grouping in `components/public-menu/category-section.tsx`
- [X] T015 [P] [US1] Build the menu item card with optional description and optional image handling in `components/public-menu/menu-item-card.tsx`
- [X] T016 [US1] Integrate the route with the page shell, header, categories, and item cards in `app/(public)/[slug]/page.tsx`

**Checkpoint**: User Story 1 funcional e validavel isoladamente como MVP.

---

## Phase 4: User Story 2 - Entender disponibilidade sem duvida (Priority: P2)

**Goal**: Diferenciar com clareza itens indisponiveis e estados da pagina sem confundir vazio, erro, indisponibilidade temporaria ou nao encontrado.

**Independent Test**: Validar item indisponivel, cardapio vazio, cardapio temporariamente indisponivel, slug inexistente e falha inesperada sem perder clareza de estado.

### Implementation for User Story 2

- [X] T017 [US2] Extend the read service to resolve `ready`, `empty`, `temporarily_unavailable`, and `not_found` states from the data source in `services/public-menu/get-public-menu.ts`
- [X] T018 [P] [US2] Build the loading state UI for the public route in `app/(public)/[slug]/loading.tsx`
- [X] T019 [P] [US2] Build the reusable loading state component for the public menu in `components/public-menu/states/menu-loading-state.tsx`
- [X] T020 [P] [US2] Build the route-level error boundary UI in `app/(public)/[slug]/error.tsx`
- [X] T021 [P] [US2] Build the route-level not found UI in `app/(public)/[slug]/not-found.tsx`
- [X] T022 [P] [US2] Build the empty state component in `components/public-menu/states/menu-empty-state.tsx`
- [X] T023 [P] [US2] Build the temporarily unavailable state component in `components/public-menu/states/menu-unavailable-state.tsx`
- [X] T024 [P] [US2] Update the menu item card to show item-level unavailability treatment in `components/public-menu/menu-item-card.tsx`
- [X] T025 [US2] Integrate page-level state switching for loading, empty, and temporarily unavailable flows in `app/(public)/[slug]/page.tsx` and `app/(public)/[slug]/loading.tsx`

**Checkpoint**: User Stories 1 and 2 funcionam, com estados de interface claramente diferenciados.

---

## Phase 5: User Story 3 - Entrar em contato sem procurar demais (Priority: P3)

**Goal**: Manter a acao de WhatsApp facil de encontrar durante a jornada principal e nos estados alternativos relevantes.

**Independent Test**: Em pagina curta, longa, vazia e com erro, localizar a CTA de WhatsApp rapidamente sem precisar procurar demais.

### Implementation for User Story 3

- [X] T026 [P] [US3] Build the reusable WhatsApp call-to-action component in `components/public-menu/whatsapp-cta.tsx`
- [X] T027 [US3] Integrate the WhatsApp CTA into the ready state page shell in `components/public-menu/menu-page-shell.tsx`
- [X] T028 [P] [US3] Build the error state component with contact fallback in `components/public-menu/states/menu-error-state.tsx`
- [X] T029 [US3] Integrate the WhatsApp CTA into empty, temporarily unavailable, and error flows in `app/(public)/[slug]/page.tsx` and `app/(public)/[slug]/error.tsx`

**Checkpoint**: Todas as user stories previstas pela spec estao funcionalmente cobertas.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Fechar consistencia, metadata, performance basica e validacao manual da feature sem expandir escopo.

- [X] T030 [P] Add page metadata and public route presentation polish in `app/(public)/[slug]/page.tsx`
- [X] T031 [P] Refine long category titles, long item texts, image fallback, missing description handling, and mobile-first layout resilience in `components/public-menu/menu-item-card.tsx` and `components/public-menu/category-section.tsx`
- [X] T032 Review query efficiency, ordering stability, and category filtering in `services/public-menu/get-public-menu.ts` and `supabase/migrations/001_public_menu_schema.sql`
- [X] T033 Run the manual validation flow from `specs/001-public-menu/quickstart.md`, explicitly verify `SC-001` and `SC-005` timing targets, and record implementation follow-ups in `specs/001-public-menu/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup**: pode iniciar imediatamente
- **Phase 2: Foundational**: depende da estrutura inicial e bloqueia todas as user stories
- **Phase 3: US1**: depende da conclusao da fase foundational
- **Phase 4: US2**: depende da conclusao da fase foundational e reutiliza a base de US1
- **Phase 5: US3**: depende da conclusao da fase foundational e integra com os estados entregues nas fases anteriores
- **Phase 6: Polish**: depende das user stories que entrarem no escopo da entrega

### User Story Dependencies

- **US1 (P1)**: inicia primeiro e entrega o MVP funcional
- **US2 (P2)**: depende da base de leitura e renderizacao da rota publica, mas adiciona valor proprio nos estados e disponibilidade
- **US3 (P3)**: depende da presenca da pagina publica e dos estados onde a CTA sera exibida

### Within Each User Story

- Servico e dados compartilhados antes da composicao final da UI
- Componentes paralelizaveis primeiro, integracao da rota depois
- Validacao manual ao final de cada checkpoint relevante

### Parallel Opportunities

- **Phase 1**: T002 pode rodar em paralelo apos T001
- **Phase 2**: T005, T006, T007 e T019 podem rodar em paralelo; T008 pode comecar apos T006; T009 depende de T004-T008; T010 depende de T007 e T009
- **US1**: T012-T015 podem rodar em paralelo apos T011 estar preparado para integrar o contrato
- **US2**: T018-T024 podem rodar em paralelo enquanto T017 fecha o mapeamento de estados, respeitando a integracao final em T025
- **US3**: T026 e T028 podem rodar em paralelo antes de T027 e T029
- **Polish**: T030 e T031 podem rodar em paralelo; T032 e T033 fecham a validacao cruzada

---

## Parallel Example: User Story 1

```bash
Task: "Build the public menu page shell in components/public-menu/menu-page-shell.tsx"
Task: "Build the restaurant header block in components/public-menu/restaurant-header.tsx"
Task: "Build the category section renderer in components/public-menu/category-section.tsx"
Task: "Build the menu item card in components/public-menu/menu-item-card.tsx"
```

---

## Parallel Example: User Story 2

```bash
Task: "Build loading.tsx for the public route"
Task: "Build menu-loading-state.tsx for the public menu"
Task: "Build error.tsx for the public route"
Task: "Build not-found.tsx for the public route"
Task: "Build menu-empty-state.tsx and menu-unavailable-state.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational
3. Completar Phase 3: User Story 1
4. Validar a jornada principal do cardapio

### Incremental Delivery

1. Base compartilhada de dados e leitura server-side
2. MVP de leitura publica do cardapio
3. Estados e disponibilidade
4. CTA de contato e refinamentos finais

### Coverage Check

- **Dados**: cobertos por T002, T004 e T032
- **Backend/Server-side**: cobertos por T005, T008, T009, T010, T011, T017 e T032
- **Frontend/UI**: cobertos por T012-T031
- **Validacao final**: coberta por T033

## Notes

- Nenhuma nova feature foi adicionada fora da spec e do plano
- A divisao prioriza independencia por user story sem deixar schema, servico ou estados sem dono
- T033 existe para garantir revisao final contra `quickstart.md` e evitar lacunas de implementacao
- Validacao final executada em 2026-03-21 com `pnpm lint`, `pnpm build` e navegacao E2E dos cenarios `demo-restaurante`, `demo-vazio`, `demo-indisponivel`, `demo-erro` e `nao-existe`; nenhum follow-up adicional ficou aberto para esta v1
