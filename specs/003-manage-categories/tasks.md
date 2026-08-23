# Tasks: Gerenciamento de Categorias

**Input**: Design documents from `/specs/003-manage-categories/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/, quickstart.md

**Tests**: Nenhuma task automatizada de teste foi adicionada nesta fase porque a spec nao exige TDD nem suite automatizada para a v1. A validacao manual obrigatoria fica concentrada no fechamento.

**Organization**: Tasks agrupadas por fase e por user story para permitir implementacao incremental, com cobertura de dados, backend e frontend.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo (arquivos diferentes, sem dependencia direta)
- **[Story]**: Mapeia a task para a user story correspondente
- Cada task inclui o caminho exato do arquivo principal a ser criado ou alterado

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Criar a estrutura inicial da feature e os arquivos-base previstos no plano.

- [X] T001 Create the admin categories feature structure in `app/(admin)/admin/categories/page.tsx`, `app/(admin)/admin/categories/loading.tsx`, `app/(admin)/admin/categories/error.tsx`, `components/admin-categories/`, `features/admin-categories/`, and `services/admin-categories/`
- [X] T002 [P] Create the database migration workspace for category constraints in `supabase/migrations/003_admin_categories_constraints.sql`
- [X] T003 [P] Create the feature module entry files in `features/admin-categories/types/`, `features/admin-categories/validation/`, and `features/admin-categories/formatters/`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Entregar a base compartilhada de dados, validacao, leitura administrativa e contratos internos antes das user stories.

**CRITICAL**: Nenhuma user story deve comecar antes desta fase.

- [X] T004 Define the category uniqueness constraint, normalized name rule, and supporting indexes in `supabase/migrations/003_admin_categories_constraints.sql`
- [X] T005 [P] Define the admin categories domain, list view model, and mutation result types in `features/admin-categories/types/admin-categories.ts`
- [X] T006 [P] Implement category input normalization and validation rules in `features/admin-categories/validation/category-input.ts`
- [X] T007 [P] Implement admin-facing labels and operation feedback formatters in `features/admin-categories/formatters/category-feedback.ts`
- [X] T008 Implement the shared category list read service with ordering and linked item counts in `services/admin-categories/list-categories.ts`
- [X] T009 Implement the shared create category service contract with duplicate-name protection and append-at-end ordering in `services/admin-categories/create-category.ts`
- [X] T010 Implement the shared update category service contract with no-change detection and duplicate-name protection in `services/admin-categories/update-category.ts`
- [X] T011 Implement the shared delete category service contract with confirmation preconditions and cascade-aware behavior in `services/admin-categories/delete-category.ts`

**Checkpoint**: Dados, leitura administrativa, validacao e contratos internos prontos para suportar as user stories.

---

## Phase 3: User Story 1 - Visualizar e Criar Categorias com Clareza (Priority: P1) MVP

**Goal**: Permitir que o admin visualize a lista de categorias ou o estado vazio e crie novas categorias de forma simples, clara e ordenada.

**Independent Test**: Acessar `/admin/categories`, validar listagem ou estado vazio, criar categoria com nome valido e confirmar que ela aparece ao final da lista com feedback de sucesso.

### Implementation for User Story 1

- [X] T012 [US1] Implement the server-rendered admin categories route using the shared read service in `app/(admin)/admin/categories/page.tsx`
- [X] T013 [P] [US1] Build the categories page shell and top-level composition in `components/admin-categories/category-list.tsx`
- [X] T014 [P] [US1] Build the create category form with inline validation messaging in `components/admin-categories/create-category-form.tsx`
- [X] T015 [P] [US1] Build the reusable category row structure for ordered list rendering in `components/admin-categories/category-row.tsx`
- [X] T016 [P] [US1] Build the empty state UI for categories management in `components/admin-categories/states/categories-empty-state.tsx`
- [X] T017 [P] [US1] Build the shared loading state UI for the categories route in `components/admin-categories/states/categories-loading-state.tsx`
- [X] T018 [P] [US1] Build the shared operation feedback alert for success and non-destructive errors in `components/admin-categories/states/category-feedback-alert.tsx`
- [X] T019 [US1] Implement the route loading state in `app/(admin)/admin/categories/loading.tsx`
- [X] T020 [US1] Build the route-level error boundary for unexpected categories page failures in `app/(admin)/admin/categories/error.tsx`
- [X] T021 [US1] Integrate ordered list, empty state, create flow, and feedback handling into `app/(admin)/admin/categories/page.tsx`
- [X] T022 [US1] Validate the `/admin/categories` route inside the existing protected admin boundary in `app/(admin)/admin/categories/page.tsx` and `app/(admin)/admin/layout.tsx`

**Checkpoint**: User Story 1 funcional e validavel isoladamente como MVP.

---

## Phase 4: User Story 2 - Editar Sem Ambiguidade (Priority: P2)

**Goal**: Permitir que o admin edite o nome de uma categoria existente com clareza, bloqueando nomes invalidos, duplicados ou sem alteracao real.

**Independent Test**: Selecionar categoria existente, editar para nome valido, validar sucesso, e repetir o fluxo com nome invalido, duplicado e sem mudanca real.

### Implementation for User Story 2

- [X] T023 [P] [US2] Build the category edit dialog with contextual validation and no-change handling in `components/admin-categories/edit-category-dialog.tsx`
- [X] T024 [US2] Integrate the edit action into each category row in `components/admin-categories/category-row.tsx`
- [X] T025 [US2] Connect the edit dialog to the shared update service result states in `components/admin-categories/edit-category-dialog.tsx`
- [X] T026 [US2] Integrate edit success, edit conflict, and no-change feedback into `app/(admin)/admin/categories/page.tsx`
- [X] T027 [US2] Refine the route-level error boundary for unexpected edit-flow failures in `app/(admin)/admin/categories/error.tsx`

**Checkpoint**: User Stories 1 and 2 funcionam, com criacao e edicao claras e sem ambiguidades.

---

## Phase 5: User Story 3 - Excluir com Seguranca e Contexto (Priority: P3)

**Goal**: Permitir que o admin exclua categorias somente apos confirmacao explicita e com entendimento claro do impacto sobre itens vinculados.

**Independent Test**: Solicitar exclusao, revisar confirmacao com impacto, cancelar sem alterar nada e confirmar a exclusao validando a remocao da categoria e dos itens vinculados.

### Implementation for User Story 3

- [X] T028 [P] [US3] Build the delete confirmation dialog with impact messaging and cancel path in `components/admin-categories/delete-category-dialog.tsx`
- [X] T029 [US3] Integrate the delete action into each category row in `components/admin-categories/category-row.tsx`
- [X] T030 [US3] Connect the delete confirmation dialog to linked item counts and shared delete service outcomes in `components/admin-categories/delete-category-dialog.tsx`
- [X] T031 [US3] Integrate delete success and delete error feedback into `app/(admin)/admin/categories/page.tsx`
- [X] T032 [US3] Ensure route-level state remains coherent after confirmed deletion or cancellation in `app/(admin)/admin/categories/page.tsx`

**Checkpoint**: Todas as user stories previstas pela spec estao funcionalmente cobertas.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Fechar consistencia, estados finais, reflexo no cardapio publico e validacao manual sem expandir escopo.

- [X] T033 [P] Add final admin page presentation polish tied to list clarity and action hierarchy in `app/(admin)/admin/categories/page.tsx`
- [X] T034 [P] Refine long category names, row readability, focus return after dialogs, and mobile-first resilience in `components/admin-categories/category-row.tsx`, `components/admin-categories/create-category-form.tsx`, `components/admin-categories/edit-category-dialog.tsx`, and `components/admin-categories/delete-category-dialog.tsx`
- [X] T035 Review query efficiency, uniqueness enforcement, foreign-key support, and ordering stability in `services/admin-categories/list-categories.ts`, `services/admin-categories/create-category.ts`, `services/admin-categories/update-category.ts`, `services/admin-categories/delete-category.ts`, and `supabase/migrations/003_admin_categories_constraints.sql`
- [X] T036 Integrate path invalidation or refresh behavior so successful admin changes reflect consistently in the public menu in `services/admin-categories/create-category.ts`, `services/admin-categories/update-category.ts`, and `services/admin-categories/delete-category.ts`
- [ ] T037 Run the manual validation flow from `specs/003-manage-categories/quickstart.md` and explicitly verify list, create, edit, delete, duplicate protection, authenticated access, and public menu consistency scenarios in `specs/003-manage-categories/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup**: pode iniciar imediatamente
- **Phase 2: Foundational**: depende da estrutura inicial e bloqueia todas as user stories
- **Phase 3: US1**: depende da conclusao da fase foundational
- **Phase 4: US2**: depende da conclusao da fase foundational e reutiliza a base de US1
- **Phase 5: US3**: depende da conclusao da fase foundational e integra com os componentes e estados ja entregues
- **Phase 6: Polish**: depende das user stories que entrarem no escopo da entrega

### User Story Dependencies

- **US1 (P1)**: inicia primeiro e entrega o MVP funcional
- **US2 (P2)**: depende da base de leitura e criacao, mas adiciona valor proprio com o fluxo de edicao
- **US3 (P3)**: depende da base de leitura e das acoes por linha, mas adiciona valor proprio com a exclusao confirmada

### Within Each User Story

- Servicos e validacao compartilhados antes da composicao final da UI
- Componentes paralelizaveis primeiro, integracao da rota depois
- Validacao manual ao final de cada checkpoint relevante

### Parallel Opportunities

- **Phase 1**: T002 e T003 podem rodar em paralelo apos T001
- **Phase 2**: T005-T007 podem rodar em paralelo; T008-T011 dependem da base de tipos e validacao
- **US1**: T013-T018 podem rodar em paralelo apos T012 estar preparado para integrar o contrato
- **US2**: T023 e T024 podem rodar em paralelo antes da integracao final em T025-T027
- **US3**: T028 e T029 podem rodar em paralelo antes de T030-T032
- **Polish**: T033 e T034 podem rodar em paralelo; T035-T037 fecham a validacao cruzada

---

## Parallel Example: User Story 1

```bash
Task: "Build the categories page shell in components/admin-categories/category-list.tsx"
Task: "Build the create category form in components/admin-categories/create-category-form.tsx"
Task: "Build the category row renderer in components/admin-categories/category-row.tsx"
Task: "Build the empty, loading, and feedback states in components/admin-categories/states/"
```

---

## Parallel Example: User Story 3

```bash
Task: "Build the delete confirmation dialog in components/admin-categories/delete-category-dialog.tsx"
Task: "Integrate delete actions into category rows in components/admin-categories/category-row.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational
3. Completar Phase 3: User Story 1
4. Validar a jornada de listagem e criacao de categorias

### Incremental Delivery

1. Base compartilhada de dados, leitura e mutacoes de categorias
2. MVP de listagem, estado vazio e criacao
3. Fluxo de edicao com validacao e no-change
4. Fluxo de exclusao com confirmacao e reflexo no cardapio publico
5. Refinamentos finais e validacao manual

### Coverage Check

- **Dados**: cobertos por T002, T004 e T035
- **Backend/Server-side**: cobertos por T008-T012, T022, T035 e T036
- **Frontend/UI**: cobertos por T013-T034
- **Validacao final**: coberta por T037

## Notes

- Nenhuma nova funcionalidade foi adicionada fora da spec e do plano
- A decomposicao separa claramente dados, regras de negocio e interface
- T037 existe para garantir revisao final contra `quickstart.md` e evitar lacunas na entrega
