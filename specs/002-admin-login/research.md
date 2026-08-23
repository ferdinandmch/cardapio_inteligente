# Research: Login Admin

## Decision 1: Use Supabase Auth as the only authentication provider

- **Decision**: usar Supabase Auth com email e senha como unica base de autenticacao administrativa da v1.
- **Rationale**: atende o escopo de um unico dono do restaurante, evita criar gestao propria de senha e reaproveita sessao, cookies e seguranca nativa do ecossistema ja adotado pelo projeto.
- **Alternatives considered**:
  - autenticação customizada no proprio banco: aumenta risco e custo operacional sem necessidade
  - provider externo adicional: adiciona integracao e complexidade desnecessarias para a v1

## Decision 2: Use Server Actions for login and logout mutations

- **Decision**: tratar login e logout como Server Actions em vez de criar Route Handlers dedicadas para o proprio frontend.
- **Rationale**: segue a recomendacao do Next.js para mutacoes internas, reduz camada de manutencao e preserva o fluxo progressivo do formulario.
- **Alternatives considered**:
  - Route Handler para login/logout: valida para APIs externas, mas redundante para o frontend interno
  - autenticar apenas no cliente: piora seguranca percebida e aumenta acoplamento do estado local com a autorizacao real

## Decision 3: Protect `/admin` at the routing perimeter with `proxy.ts`

- **Decision**: centralizar o gate inicial de acesso administrativo em `proxy.ts`, cobrindo o prefixo `/admin`.
- **Rationale**: no Next.js 16, `proxy.ts` e o ponto adequado para redirecionamento antecipado de rotas protegidas, reduzindo renderizacao indevida e mantendo o comportamento consistente.
- **Alternatives considered**:
  - proteger apenas dentro de cada pagina: gera repeticao e maior risco de inconsistencias
  - proteger apenas por estado client-side: permite flicker e nao e confiavel como fronteira principal

## Decision 4: Keep server-side session checks even with route perimeter protection

- **Decision**: manter verificacao complementar da sessao no servidor dentro de layouts/paginas administrativas, alem do `proxy.ts`.
- **Rationale**: cria defesa em profundidade, protege a consistencia da renderizacao e deixa a base pronta para futuras regras mais especificas de admin.
- **Alternatives considered**:
  - confiar apenas no `proxy.ts`: mais simples, mas fragiliza a consistencia interna do segmento
  - confiar apenas no layout server-side: perde o beneficio do redirecionamento antecipado

## Decision 5: Use a validated internal `next` parameter for post-login return

- **Decision**: transportar a intencao de retorno em um parametro `next` validado e restrito a rotas internas do admin.
- **Rationale**: atende a clarificacao da spec, leva o usuario para a rota protegida originalmente solicitada e evita redirecionamento aberto.
- **Alternatives considered**:
  - sempre redirecionar para `/admin`: mais simples, mas ignora o fluxo aprovado
  - armazenar destino apenas em estado client-side: menos confiavel em refresh e acesso direto por URL

## Decision 6: Model the v1 as single-admin without app-level roles

- **Decision**: nao criar tabela de roles, ACL ou perfil administrativo adicional nesta feature.
- **Rationale**: a spec cobre um unico dono do restaurante e a constituicao prioriza simplicidade. O usuario administrador sera provisionado no Supabase Auth e a aplicacao nao abrira onboarding para novos admins.
- **Alternatives considered**:
  - criar `admin_users` agora: prepara futuro, mas aumenta modelagem antes da necessidade real
  - abrir qualquer usuario autenticado como admin: simples, porem inseguro para a v1

## Decision 7: Treat session-expired as a first-class auth state

- **Decision**: modelar sessao expirada como estado proprio de fluxo e UI, redirecionando para o login com contexto.
- **Rationale**: a spec exige diferenciar expiracao de sessao de credencial incorreta e falha temporaria, melhorando clareza e recuperacao do fluxo.
- **Alternatives considered**:
  - tratar expiracao como erro generico: cria ambiguidade para o usuario
  - manter o usuario na pagina protegida com alerta local: aumenta risco de estado quebrado e inconsistencias

## Decision 8: Defer RLS rollout for admin domain data, but design for it now

- **Decision**: esta feature nao introduzira politicas RLS novas apenas para viabilizar o login, mas o plano tecnico mantera toda futura area admin compatível com RLS.
- **Rationale**: o escopo atual e autenticacao e protecao de rotas. Antecipar politicas completas de dados nesta fase elevaria complexidade sem entregar valor imediato.
- **Alternatives considered**:
  - habilitar RLS de forma ampla ja nesta feature: seguro, mas prematuro para o escopo atual
  - ignorar totalmente o tema: aumentaria retrabalho e risco nas features administrativas seguintes

## Decision 9: Follow Supabase/Postgres index discipline for future protected data

- **Decision**: qualquer tabela administrativa futura devera alinhar filtros frequentes de RLS e consultas a indices apropriados, incluindo indices parciais quando o filtro recorrente justificar.
- **Rationale**: as recomendacoes do Supabase mostram que politicas RLS e queries filtradas degradam sem indices alinhados; planejar isso desde ja evita desenho ineficiente do admin.
- **Alternatives considered**:
  - deixar indices para ajuste posterior sem criterio: aumenta risco de performance ruim ao crescer o painel
  - superindexar desde a primeira migration: adiciona custo de escrita e complexidade desnecessaria
