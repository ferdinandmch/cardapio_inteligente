# Data Model: Login Admin

## Overview

O modelo tecnico da feature e centrado em autenticacao e navegacao protegida, sem introduzir novas entidades de dominio de negocio para a v1.

Conceitos principais:

- `auth user`: identidade autenticada mantida pelo Supabase Auth
- `admin session`: estado de sessao valido para acessar o painel
- `login attempt`: submissao do formulario de autenticacao
- `return intent`: destino protegido originalmente solicitado pelo usuario

## Entity: auth user

### Purpose

Representa o dono do restaurante autenticado pelo Supabase Auth.

### Source

- entidade gerenciada pelo proprio Supabase Auth
- nao requer tabela adicional de aplicacao nesta feature

### Relevant Attributes

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `uuid` | yes | identificador do usuario no provedor de auth |
| `email` | `text` | yes | credencial principal de entrada |
| `email_confirmed` | `boolean` | provider-managed | comportamento dependente do provisionamento do usuario |
| `created_at` | `timestamptz` | provider-managed | auditoria do provedor |

### Rules

- a v1 assume provisionamento manual do usuario administrador no Supabase Auth
- nao existe signup publico nem criacao de conta pelo frontend
- nao ha multiplos administradores nesta fase

## Entity: admin session

### Purpose

Representa o estado autenticado que autoriza o acesso ao prefixo `/admin`.

### Source

- sessao mantida pelo Supabase Auth e exposta ao app por cookies de sessao compativeis com SSR

### Relevant Attributes

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `user_id` | `uuid` | yes | referencia ao usuario autenticado |
| `access_state` | enum | yes | `authenticated` ou `unauthenticated` |
| `expires_at` | `timestamp` | provider-managed | base para detectar sessao invalida |
| `refreshable` | `boolean` | implicit | indica se a sessao ainda pode ser renovada pelo provedor |

### State Transitions

```text
unauthenticated
  -> authenticating
  -> authenticated
  -> expired
  -> unauthenticated
```

### Rules

- apenas sessao valida permite acesso a `/admin`
- logout move o estado para `unauthenticated`
- expiracao move o usuario para novo login antes de qualquer acesso protegido

## Entity: login attempt

### Purpose

Representa cada tentativa de acesso feita no formulario administrativo.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `email` | `string` | yes | precisa ter formato valido |
| `password` | `string` | yes | obrigatoria |
| `submission_state` | enum | yes | `idle`, `validating`, `submitting`, `success`, `error` |
| `error_type` | enum | no | `field_validation`, `invalid_credentials`, `temporary_failure`, `session_expired` |

### Rules

- erros de campo sao locais ao formulario
- erro de credencial nao deve expor detalhes sensiveis
- falha temporaria deve ser tratada separadamente de erro de credencial
- o email digitado deve permanecer disponivel em erros recuperaveis

## Entity: return intent

### Purpose

Representa a rota protegida que o usuario pretendia acessar antes de autenticar.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `next` | `string` | no | caminho interno desejado apos login |
| `reason` | enum | no | `unauthenticated` ou `session_expired` |

### Rules

- `next` deve apontar apenas para rotas internas validas do admin
- se `next` for ausente ou invalido, o fallback e `/admin`
- `reason=session-expired` ativa mensagem contextual no login

## Route State Mapping

### Login Route

- `guest_ready`: usuario sem sessao, formulario exibido
- `guest_submitting`: tentativa de login em andamento
- `guest_error`: erro de validacao, credencial ou falha temporaria
- `already_authenticated`: redireciona para `next` ou `/admin`
- `session_expired_notice`: login exibido com mensagem de expiracao

### Protected Admin Route

- `authorized`: sessao valida, conteudo administrativo liberado
- `unauthenticated_redirect`: sem sessao, redireciona para `/admin/login?next=...`
- `expired_redirect`: sessao expirada, redireciona para `/admin/login?reason=session-expired&next=...`

## Database Notes

- a feature nao exige nova tabela de dominio em PostgreSQL para a v1
- o armazenamento principal desta feature e a camada de Auth do Supabase
- futuras tabelas do painel administrativo devem nascer com:
  - chaves primarias explicitas
  - constraints de integridade
  - compatibilidade com RLS
  - indices alinhados a filtros frequentes e politicas de acesso

## Evolution Notes

- uma futura expansao para multiplos administradores pode introduzir tabela dedicada de perfis/roles, mas isso nao e necessario agora
- caso o sistema precise distinguir identidade de auth e perfil administrativo, essa separacao pode ser adicionada sem invalidar o fluxo base desta feature
