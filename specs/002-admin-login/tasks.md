# Tasks: Login Admin

**Input**: Design documents from `/specs/002-admin-login/`
**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/, quickstart.md

**Tests**: Nenhuma task automatizada de teste foi adicionada nesta fase porque a spec nao exige TDD nem suite automatizada para a v1. A validacao obrigatoria fica concentrada no fechamento manual da feature.

**Organization**: Tasks agrupadas por fase e por user story para permitir implementacao incremental, com separacao clara entre autenticacao, interface de login e protecao de rotas.

## Format: `[ID] [P?] [Story] Description`

- **[P]**: Pode rodar em paralelo
- **[Story]**: Mapeia a task para a user story correspondente
- Cada task inclui o caminho exato do arquivo principal a ser criado ou alterado

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Criar a estrutura inicial da feature de autenticacao administrativa e os arquivos-base previstos no plano.

- [x] T001 Create the admin auth feature structure in `app/(auth)/admin/login/page.tsx`, `app/(auth)/admin/login/loading.tsx`, `app/(auth)/admin/login/error.tsx`, `app/(admin)/admin/layout.tsx`, `app/(admin)/admin/page.tsx`, `components/admin-auth/`, `features/admin-auth/`, `services/admin-auth/`, and `proxy.ts`
- [x] T002 [P] Create the admin auth feature module entry files in `features/admin-auth/types/` and `features/admin-auth/validation/`
- [x] T003 [P] Prepare the auth service entry files in `services/admin-auth/get-admin-session.ts`, `services/admin-auth/require-admin-session.ts`, `services/admin-auth/sign-in-admin.ts`, and `services/admin-auth/sign-out-admin.ts`

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Entregar a base compartilhada de sessao, validacao, protecao e contrato interno antes das user stories.

**CRITICAL**: Nenhuma user story deve comecar antes desta fase.

- [x] T004 Configure the shared Supabase auth environment access for the admin flow in `lib/supabase/shared.ts`, `lib/supabase/server.ts`, and `lib/supabase/client.ts`
- [x] T005 [P] Define the admin auth domain and UI state types in `features/admin-auth/types/`
- [x] T006 [P] Implement the login payload validation rules and `next` sanitization helpers in `features/admin-auth/validation/`
- [x] T007 Implement the shared admin session read contract in `services/admin-auth/get-admin-session.ts`
- [x] T008 Implement the shared protected-route session guard in `services/admin-auth/require-admin-session.ts`
- [x] T009 Implement the perimeter route protection for `/admin` in `proxy.ts`
- [x] T010 Consolidate the admin auth route, session, and UI state contract types in `features/admin-auth/types/`

**Checkpoint**: Sessao, validacao, protecao de rotas e contratos internos prontos para suportar as user stories.

---

## Phase 3: User Story 1 - Entrar no Painel Sem Friccao (Priority: P1) MVP

**Goal**: Permitir que o dono do restaurante acesse `/admin/login`, envie email e senha validos e entre no painel administrativo com redirecionamento coerente.

**Independent Test**: Acessar `/admin/login` sem sessao, preencher credenciais validas, enviar o formulario e confirmar redirecionamento para `/admin` ou para a rota protegida original informada por `next`.

### Implementation for User Story 1

- [x] T011 [US1] Implement the server-rendered admin login route with session-aware redirects in `app/(auth)/admin/login/page.tsx`
- [x] T012 [P] [US1] Build the admin login page shell in `components/admin-auth/login-shell.tsx`
- [x] T013 [P] [US1] Build the login form with email and password fields using `shadcn/ui` primitives in `components/admin-auth/login-form.tsx`
- [x] T014 [P] [US1] Build the login loading state for form submission and route loading in `components/admin-auth/states/login-loading-state.tsx` and `app/(auth)/admin/login/loading.tsx`
- [x] T015 [US1] Implement the Server Action entrypoint and Supabase sign-in flow with success redirect handling in `app/(auth)/admin/login/page.tsx` and `services/admin-auth/sign-in-admin.ts`
- [x] T016 [US1] Integrate the login route, form state, validation feedback, and successful admin redirect in `app/(auth)/admin/login/page.tsx` and `components/admin-auth/login-form.tsx`
- [x] T017 [US1] Implement the initial protected admin landing page and authenticated layout in `app/(admin)/admin/page.tsx` and `app/(admin)/admin/layout.tsx`

**Checkpoint**: User Story 1 funcional e validavel isoladamente como MVP.

---

## Phase 4: User Story 2 - Entender Bloqueios e Recuperar o Fluxo (Priority: P2)

**Goal**: Diferenciar validacao de campo, credencial invalida, falha temporaria e outros bloqueios sem confundir o usuario durante o login.

**Independent Test**: Tentar login com email invalido, campos vazios, senha incorreta e falha temporaria de conexao; validar se cada estado apresenta mensagem clara e distinta sem perder o email digitado.

### Implementation for User Story 2

- [x] T018 [P] [US2] Build the reusable login error message component in `components/admin-auth/states/login-error-message.tsx`
- [x] T019 [P] [US2] Build the session expired notice component in `components/admin-auth/session-expired-banner.tsx`
- [x] T020 [US2] Extend the sign-in service to resolve `field_validation`, `authentication_error`, and `temporary_failure` outcomes in `services/admin-auth/sign-in-admin.ts`
- [x] T021 [US2] Integrate field-level validation, repeated failed-attempt stability, and recoverable error preservation in `components/admin-auth/login-form.tsx` and `features/admin-auth/validation/`
- [x] T022 [US2] Integrate distinct UI messaging for invalid credentials, temporary failure, and session expiration in `app/(auth)/admin/login/page.tsx`, `components/admin-auth/login-form.tsx`, and `components/admin-auth/session-expired-banner.tsx`
- [x] T023 [P] [US2] Build the route-level auth error boundary in `app/(auth)/admin/login/error.tsx`

**Checkpoint**: User Stories 1 and 2 funcionam com estados de login claramente diferenciados.

---

## Phase 5: User Story 3 - Permanecer na Area Certa Durante a Sessao (Priority: P3)

**Goal**: Garantir protecao consistente das rotas administrativas, persistencia de sessao, redirecionamento correto e logout completo.

**Independent Test**: Acessar `/admin` sem sessao, acessar `/admin/login` autenticado, navegar com sessao ativa, executar logout e simular sessao expirada confirmando os redirecionamentos corretos.

### Implementation for User Story 3

- [x] T024 [US3] Integrate protected-route redirect behavior with validated `next` propagation in `proxy.ts` and `services/admin-auth/require-admin-session.ts`
- [x] T025 [US3] Integrate authenticated-user redirect away from `/admin/login` in `app/(auth)/admin/login/page.tsx` and `services/admin-auth/get-admin-session.ts`
- [x] T026 [US3] Implement the admin logout Server Action and post-logout redirect in `app/(admin)/admin/layout.tsx` and `services/admin-auth/sign-out-admin.ts`
- [x] T027 [US3] Integrate logout entry point into the protected admin layout in `app/(admin)/admin/layout.tsx`
- [x] T028 [US3] Implement session-expired redirect handling for protected routes in `proxy.ts` and `app/(auth)/admin/login/page.tsx`
- [x] T029 [US3] Review session persistence and non-authenticated access removal across `services/admin-auth/`, `proxy.ts`, and `app/(admin)/admin/`

**Checkpoint**: Todas as user stories previstas pela spec estao funcionalmente cobertas.

---

## Phase 6: Polish & Cross-Cutting Concerns

**Purpose**: Fechar consistencia, clareza de UX, seguranca basica e validacao manual da feature sem expandir escopo.

- [x] T030 [P] Add metadata and route presentation polish for the login and admin entry routes in `app/(auth)/admin/login/page.tsx` and `app/(admin)/admin/page.tsx`
- [x] T031 [P] Refine mobile-first layout behavior, long error text handling, button state consistency, and `shadcn/ui` composition in `components/admin-auth/login-shell.tsx`, `components/admin-auth/login-form.tsx`, and `components/admin-auth/states/`
- [x] T032 Review redirect safety, `next` validation, and protected-route consistency in `proxy.ts`, `features/admin-auth/validation/`, and `services/admin-auth/`
- [x] T033 Run the manual validation flow from `specs/002-admin-login/quickstart.md`, explicitly verify `SC-001` through `SC-005`, and record final implementation follow-ups in `specs/002-admin-login/tasks.md`

---

## Dependencies & Execution Order

### Phase Dependencies

- **Phase 1: Setup**: pode iniciar imediatamente
- **Phase 2: Foundational**: depende da estrutura inicial e bloqueia todas as user stories
- **Phase 3: US1**: depende da conclusao da fase foundational
- **Phase 4: US2**: depende da base de login da US1
- **Phase 5: US3**: depende da base de login e protecao criada nas fases anteriores
- **Phase 6: Polish**: depende das user stories que entrarem no escopo da entrega

### User Story Dependencies

- **US1 (P1)**: inicia primeiro e entrega o MVP funcional de autenticacao e entrada no painel
- **US2 (P2)**: depende do fluxo basico de login para diferenciar bloqueios e estados de erro
- **US3 (P3)**: depende da existencia do login e da base de sessao para concluir protecao, persistencia e logout

### Within Each User Story

- Validacao e contratos compartilhados antes da integracao da UI
- Componentes paralelizaveis primeiro, integracao da rota depois
- Validacao manual ao final de cada checkpoint relevante

### Parallel Opportunities

- **Phase 1**: T002 e T003 podem rodar em paralelo apos T001
- **Phase 2**: T005 e T006 podem rodar em paralelo apos T004; T007 e T010 podem avancar em paralelo sobre a base tipada; T008 e T009 convergem na protecao final
- **US1**: T012, T013 e T014 podem rodar em paralelo antes da integracao final em T016
- **US2**: T018, T019 e T023 podem rodar em paralelo enquanto T020 fecha os estados do servico
- **US3**: T026 e T028 podem rodar em paralelo antes da revisao final em T029
- **Polish**: T030 e T031 podem rodar em paralelo; T032 e T033 fecham a validacao cruzada

---

## Parallel Example: User Story 1

```bash
Task: "Build the admin login page shell in components/admin-auth/login-shell.tsx"
Task: "Build the login form with email and password fields in components/admin-auth/login-form.tsx"
Task: "Build the login loading state in components/admin-auth/states/login-loading-state.tsx"
```

---

## Parallel Example: User Story 2

```bash
Task: "Build the reusable login error message component in components/admin-auth/states/login-error-message.tsx"
Task: "Build the session expired notice component in components/admin-auth/session-expired-banner.tsx"
Task: "Build the route-level auth error boundary in app/(auth)/admin/login/error.tsx"
```

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Completar Phase 1: Setup
2. Completar Phase 2: Foundational
3. Completar Phase 3: User Story 1
4. Validar a jornada principal de login administrativo

### Incremental Delivery

1. Base compartilhada de sessao, validacao e protecao
2. MVP de login e entrada no admin
3. Estados de erro, falha e expiracao
4. Persistencia, logout e refinamentos finais

### Coverage Check

- **Autenticacao**: coberta por T004-T008, T015, T020, T026 e T029
- **Protecao de rotas**: coberta por T009, T024, T025, T028 e T032
- **Frontend/UI**: coberta por T011-T023, T027, T030 e T031
- **Validacao final**: coberta por T033

## Notes

- Nenhuma nova funcionalidade foi adicionada fora da spec e do plan
- A divisao prioriza independencia por user story sem deixar auth, sessao ou protecao sem dono
- T033 existe para garantir revisao final contra `quickstart.md` e evitar lacunas de implementacao
