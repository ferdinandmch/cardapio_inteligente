# Admin Auth Contract

## Route Contract

- **Login URL**: `/admin/login`
- **Protected prefix**: `/admin`
- **Route responsibility**:
  - `/admin/login`: autenticar o dono do restaurante e resolver estados de login
  - `/admin/*`: exibir conteudo administrativo apenas com sessao valida
- **Primary inputs**:
  - credenciais `email` e `password`
  - parametro opcional `next`
  - parametro opcional `reason`
- **Primary outputs**:
  - formulario de login pronto
  - redirecionamento para rota protegida original
  - redirecionamento para home administrativa
  - erro de validacao
  - erro de autenticacao
  - erro temporario
  - redirecionamento por sessao expirada

## Login Input Contract

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `email` | string | yes | email do administrador |
| `password` | string | yes | senha do administrador |
| `next` | string | no | rota protegida interna solicitada antes do login |

## Session Contract

| State | Trigger | Expected Behavior |
|-------|---------|-------------------|
| `unauthenticated` | usuario sem sessao valida | acesso a `/admin/*` redireciona para `/admin/login` |
| `authenticated` | sessao valida do admin | acesso a `/admin/*` liberado |
| `expired` | sessao deixou de ser valida | acesso protegido redireciona para `/admin/login?reason=session-expired&next=...` |

## Login UI State Contract

| State | Trigger | Expected UI Behavior |
|-------|---------|----------------------|
| `idle` | primeira renderizacao sem sessao | mostrar formulario pronto para uso |
| `field_validation_error` | email invalido ou senha ausente | mostrar erros junto aos campos e manter restante do preenchimento |
| `submitting` | envio em andamento | bloquear duplo envio e comunicar processamento |
| `authentication_error` | credenciais recusadas | mostrar mensagem clara sem detalhes sensiveis |
| `temporary_failure` | falha transitória de envio ou servico | mostrar mensagem distinta e orientar nova tentativa |
| `session_expired_notice` | `reason=session-expired` na entrada | informar que e necessario autenticar novamente |
| `authenticated_redirect` | usuario ja autenticado acessa `/admin/login` | redirecionar para `next` valido ou `/admin` |

## Redirection Rules

- usuario nao autenticado tentando acessar `/admin/*` deve ir para `/admin/login?next=<rota-original>`
- usuario com sessao expirada tentando acessar `/admin/*` deve ir para `/admin/login?reason=session-expired&next=<rota-original>`
- login bem-sucedido deve redirecionar para `next` quando ele for interno e valido
- se `next` estiver ausente ou for invalido, o fallback deve ser `/admin`
- logout deve encerrar a sessao e redirecionar para `/admin/login`

## Security Rules

- apenas rotas internas do admin podem ser aceitas em `next`
- conteudo protegido nao deve ser renderizado antes da verificacao de sessao
- erros de autenticacao nao devem revelar se o problema foi email inexistente ou senha incorreta
- a feature nao deve abrir signup, recuperacao de senha ou criacao de novos administradores
