# Implementation Plan: Login Admin

**Branch**: `002-admin-login` | **Date**: 2026-03-22 | **Spec**: [spec.md](C:/Users/Ferdinand/Desktop/Projetos/sistema-cardapio/specs/002-admin-login/spec.md)
**Input**: Feature specification from `/specs/002-admin-login/spec.md`

## Summary

Implementar a base tecnica de autenticacao administrativa usando Supabase Auth dentro do App Router do Next.js, com login por email e senha, sessao persistente por cookies, protecao centralizada das rotas administrativas e redirecionamentos coerentes entre login, area protegida e logout. A v1 permanece simples: um unico dono do restaurante, sem cadastro publico, sem niveis de permissao e sem novas camadas de backend fora do ecossistema atual.

## Technical Context

**Language/Version**: TypeScript on Next.js App Router  
**Primary Dependencies**: Next.js, React, Supabase SSR client, Supabase Auth, PostgreSQL  
**Storage**: Supabase Auth + Supabase PostgreSQL  
**Testing**: `pnpm lint`, `pnpm build` e validacao manual guiada por `quickstart.md`  
**Target Platform**: Web app responsiva para navegadores modernos  
**Project Type**: Web application  
**Performance Goals**: submissao de login com feedback imediato; verificacao de sessao sem waterfalls desnecessarios; navegacao protegida com redirecionamento percebido como imediato  
**Constraints**: sem backend separado; sem API interna redundante para o proprio frontend; sem multiplos usuarios na v1; sem signup, recuperacao de senha ou niveis de permissao; manter solucao compativel com futura expansao do admin  
**Scale/Scope**: 1 area administrativa, 1 usuario administrador operacional na v1, poucas rotas protegidas iniciais, base preparada para crescer com novas telas do painel

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Simplicidade para um unico restaurante**: PASS. O plano trata apenas um dono autenticado e evita modelagem multi-tenant, multiplos perfis ou permissao granular.
- **II. Separacao clara de responsabilidades**: PASS. O desenho separa rotas, componentes de autenticacao, servicos de sessao e integracao com Supabase sem criar abstrações extras.
- **III. Experiencia mobile-first e design intencional**: PASS. O login e os estados de sessao sao planejados para clareza imediata em mobile e desktop, com mensagens e transicoes explicitas e uso consistente de `shadcn/ui` na area administrativa.
- **IV. Backend integrado e dados pragmaticos**: PASS. O fluxo usa App Router, Server Actions, `proxy.ts` e Supabase Auth no proprio ecossistema Next.js, sem backend externo.
- **V. Qualidade, seguranca e operacao enxuta**: PASS. O plano usa autenticacao do Supabase, verifica sessao no servidor, protege rotas administrativas e mantem validacao sensivel fora do cliente.

## Project Structure

### Documentation (this feature)

```text
specs/002-admin-login/
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
`-- contracts/
    `-- admin-auth-contract.md
```

### Source Code (repository root)

```text
app/
|-- (auth)/
|   `-- admin/
|       `-- login/
|           |-- page.tsx
|           |-- loading.tsx
|           `-- error.tsx
|-- (admin)/
|   `-- admin/
|       |-- layout.tsx
|       `-- page.tsx
`-- ...

components/
`-- admin-auth/
    |-- login-form.tsx
    |-- login-shell.tsx
    |-- session-expired-banner.tsx
    `-- states/
        |-- login-loading-state.tsx
        `-- login-error-message.tsx

features/
`-- admin-auth/
    |-- types/
    `-- validation/

lib/
`-- supabase/
    |-- client.ts
    |-- server.ts
    `-- shared.ts

services/
`-- admin-auth/
    |-- get-admin-session.ts
    |-- require-admin-session.ts
    |-- sign-in-admin.ts
    `-- sign-out-admin.ts

proxy.ts
```

**Structure Decision**: usar grupos de rota separados para autenticacao e area protegida, `proxy.ts` para gatekeeping no perimetro das rotas administrativas e servicos dedicados para leitura de sessao e mutacoes de auth. Os componentes visuais da area administrativa devem ser compostos com `shadcn/ui`, em aderencia a constituicao. A estrutura reaproveita os diretorios atuais do projeto, segue as convencoes do Next.js 16 e evita criar API REST interna ou camadas de auth paralelas.

## Architecture Decisions

### 1. Authentication Provider Strategy

- A autenticacao administrativa da v1 sera feita com **Supabase Auth** usando email e senha.
- Nao sera criada uma implementacao propria de senha, sessao ou cookie.
- Nao havera fluxo de cadastro publico, convite, recuperacao de senha ou multiplos perfis nesta fase.
- O acesso administrativo sera considerado valido apenas para o usuario administrador previamente provisionado no Supabase Auth para o restaurante.

### 2. Routing Strategy for Auth and Admin

- A tela de entrada administrativa vivera em `/admin/login`.
- A area administrativa protegida vivera sob o prefixo `/admin`.
- O login e a area protegida ficarao em route groups separados para isolar layout e tratamento de estados sem impactar a URL.
- O destino padrao apos autenticacao bem-sucedida sera a rota administrativa originalmente solicitada; na ausencia dela, o fallback sera a home administrativa.

### 3. Session and Persistence Strategy

- A sessao sera gerida pelo proprio Supabase Auth e persistida por cookies HTTP-only compativeis com o fluxo SSR do projeto.
- Leituras de sessao relevantes para protecao e redirecionamento acontecerao no servidor para evitar flicker, acesso indevido temporario ou dependencia de verificacao tardia no cliente.
- O cliente cuidara apenas dos estados transitorios da interface de login, sem se tornar fonte de verdade para autorizacao.
- Quando a sessao expirar, a navegacao protegida sera interrompida e o usuario sera redirecionado para `/admin/login` com contexto explicito de expiracao.

### 4. Route Protection Strategy

- A protecao do prefixo `/admin` sera centralizada em `proxy.ts`, seguindo a convencao do Next.js 16 para interceptar requisicoes antes da renderizacao.
- O `proxy.ts` verificara a existencia de sessao administrativa valida nas rotas protegidas e aplicara redirecionamento imediato para o login quando necessario.
- O redirecionamento transportara a rota original desejada por meio de um parametro de retorno (`next`) para suportar o comportamento aprovado na clarificacao.
- Mesmo com o gate no `proxy.ts`, layouts e paginas administrativas continuarao aptos a validar sessao no servidor como camada complementar de seguranca e consistencia.

### 5. Mutation Strategy for Login and Logout

- O login e o logout serao tratados como **mutacoes internas** e, por isso, seguirao o padrao recomendado do Next.js com **Server Actions**.
- Nao sera criada Route Handler apenas para que o proprio frontend execute login e logout.
- As Server Actions ficarao expostas a partir do segmento de autenticacao e do layout administrativo, orquestrando os servicos de `sign-in-admin` e `sign-out-admin` sem misturar UI com regra de negocio.
- A validacao de email e senha ocorrera antes da chamada ao provedor de autenticacao, com retorno estruturado para o formulario.
- Redirecionamentos de sucesso ocorrerao fora de blocos de captura genericos, preservando o comportamento esperado do App Router.

### 6. UI State Strategy

- **Default**: formulario pronto para interacao, com campos de email e senha e acao principal evidente.
- Os blocos visuais do login e da entrada administrativa devem reutilizar primitives de `shadcn/ui` para campos, cards, mensagens e acoes principais.
- **Field validation error**: erro contextual por campo, sem apagar o email preenchido.
- **Submitting/loading**: bloqueia reenvio acidental e comunica processamento em andamento.
- **Authentication error**: mensagem clara para credencial invalida, sem expor detalhes sensiveis.
- **Temporary failure**: mensagem distinta para indisponibilidade de rede ou falha temporaria.
- **Authenticated redirect**: usuario que chega autenticado em `/admin/login` e redirecionado para a area admin sem repetir o fluxo.
- **Session expired**: usuario enviado ao login com mensagem contextual e possibilidade de retomar o destino protegido original.

### 7. Authorization Boundary for v1

- Como a v1 possui apenas um dono do restaurante, o plano nao introduz tabela de papeis nem ACL interna.
- A fronteira de autorizacao administrativa sera o proprio usuario provisionado no Supabase Auth para esta operacao.
- O plano nao abre signup nem mecanismos para novos usuarios, reduzindo superficie de risco e complexidade.
- A evolucao futura para mais administradores ou permissoes fica aberta, mas nao sera antecipada no modelo desta feature.

### 8. Data and Database Guardrails

- Esta feature depende primariamente de `auth.users` e da sessao do Supabase Auth; nenhuma tabela de dominio extra e obrigatoria para que o login exista na v1.
- Tabelas administrativas futuras devem nascer compativeis com RLS, usando politicas simples e server-side enforcement.
- Ao introduzir RLS em fases futuras, as politicas devem seguir padroes performaticos do Supabase:
  - usar verificacoes auth em subselect quando aplicavel
  - indexar colunas usadas por politicas
  - alinhar filtros frequentes a indices compostos ou parciais
- Nenhuma modelagem multi-restaurante extra sera criada agora apenas para auth.

### 9. Error Handling Strategy

- Erros esperados de dominio no login retornarao para a propria interface como estado controlado.
- Falhas inesperadas do segmento de autenticacao poderao ser tratadas por `error.tsx` no grupo da rota de login.
- Rotas administrativas sem sessao nao devem exibir conteudo protegido antes do redirecionamento.
- Estados de sessao expirada e credencial incorreta serao tratados como situacoes distintas no contrato de UI e no fluxo tecnico.

## Auth Flow

1. O usuario acessa `/admin/login` diretamente ou chega por redirecionamento ao tentar abrir `/admin/...`.
2. Se houver sessao valida, a rota de login redireciona para a rota `next` recebida ou para `/admin`.
3. Se nao houver sessao valida, a tela de login e renderizada.
4. O usuario envia email e senha pelo formulario.
5. A Server Action valida o payload e solicita autenticacao ao Supabase Auth.
6. Em sucesso:
   - a sessao passa a existir nos cookies do Supabase
   - o usuario e redirecionado para a rota `next` original ou para `/admin`
7. Em erro recuperavel:
   - a pagina permanece em `/admin/login`
   - a interface recebe estado de erro coerente com o tipo de falha
8. Em logout:
   - a Server Action encerra a sessao no Supabase
   - os cookies de sessao deixam de garantir acesso
   - o usuario volta ao estado nao autenticado e e redirecionado para `/admin/login`
9. Em expiracao de sessao durante uso:
   - a tentativa de continuar em `/admin/...` falha na verificacao
   - o usuario e levado a `/admin/login?reason=session-expired&next=...`

## Data Design Summary

- A feature introduz dois conceitos centrais de dominio tecnico:
  - **sessao administrativa** como fonte de verdade para acesso ao painel
  - **intencao de retorno** (`next`) como contexto de navegacao para redirecionamento pos-login
- O usuario administrativo da v1 e derivado do cadastro autenticado no Supabase Auth, sem tabela adicional de papeis nesta fase.
- O banco relacional do projeto permanece preparado para futuras politicas de acesso, mas sem criar schema extra so para login.

## Operational Decisions

- Runtime padrao: Node.js.
- O cliente Supabase server-side sera a base para verificacao de sessao em `proxy.ts`, layouts e Server Actions.
- O login inicial nao depende de carregamento client-side para saber se o usuario pode ou nao acessar uma rota protegida.
- O parametro `next` deve aceitar apenas destinos internos validos para evitar redirecionamento aberto.
- O plano assume provisionamento manual do usuario administrador no Supabase durante a v1.
- A feature nao usara `unauthorized.tsx` nesta fase porque o comportamento aprovado para acesso sem sessao e redirecionamento para `/admin/login`.

## Complexity Tracking

Nenhuma violacao da constituicao identificada nesta fase.
