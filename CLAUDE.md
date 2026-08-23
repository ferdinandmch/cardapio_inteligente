# Sistema de Cardápio Digital — Claude Code Guidelines

## Visão Geral

Sistema de cardápio digital para **um único restaurante**. Possui página pública de
menu e painel administrativo para gerenciamento de conteúdo. Projeto gerido com
metodologia spec-driven via **Speckit** (`.agents/skills/speckit-*/`).

## Constituição do Projeto

A constituição em [`.specify/memory/constitution.md`](.specify/memory/constitution.md)
prevalece sobre qualquer preferência local. Princípios essenciais:

1. **Simplicidade** — projetado para um único restaurante; complexidade multi-tenant
   só entra com requisito concreto comprovado.
2. **Separação de responsabilidades** — `app/` (rotas), `components/` (UI),
   `features/` (lógica de apresentação), `services/` (acesso a dados), `lib/`
   (utilitários). Não mesclar camadas.
3. **Mobile-first** — toda UI pública começa pelo mobile; admin prioriza
   produtividade com `shadcn/ui`.
4. **Backend integrado** — Server Actions / Route Handlers dentro do Next.js;
   nenhum backend separado sem justificativa documentada.
5. **Qualidade** — TypeScript sem `any`, Zod + React Hook Form para validação,
   validações sensíveis sempre no servidor, `pnpm` como único gerenciador.

## Stack

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript 5 (strict, sem `any`) |
| Styling | Tailwind CSS 4 |
| Componentes | shadcn/ui + lucide-react |
| Animações | Framer Motion |
| Backend/DB | Supabase (PostgreSQL + Auth + SSR) |
| Forms | react-hook-form + zod |
| Testes E2E | Playwright |
| Package manager | pnpm (exclusivo) |
| Deploy alvo | Vercel + Supabase |

## Estrutura de Pastas

```
app/
  (admin)/         # Rotas do painel administrativo (protegidas)
  (auth)/          # Rotas de autenticação
  (public)/        # Rotas públicas (cardápio)
components/
  admin-auth/      # Componentes de autenticação admin
  admin-categories/# Componentes de categorias admin
  public-menu/     # Componentes do cardápio público
  ui/              # shadcn/ui components
features/
  admin-auth/
  admin-categories/
  public-menu/
lib/
  supabase/        # Clientes Supabase (server/client/middleware)
services/
  admin-auth/
  admin-categories/
  public-menu/
specs/
  001-public-menu/
  002-admin-login/
  003-manage-categories/
supabase/
  migrations/      # Migrations SQL
```

## Comandos

```bash
pnpm dev                              # Servidor de desenvolvimento
pnpm build                            # Build de produção
pnpm lint                             # ESLint
pnpm validate:public-menu <base-url>  # Validação E2E do cardápio público
```

## Features Ativas

| # | Branch | Spec | Status |
|---|--------|------|--------|
| 001 | `001-public-menu` | [spec](specs/001-public-menu/spec.md) | Draft |
| 002 | `002-admin-login` | [spec](specs/002-admin-login/spec.md) | Draft |
| 003 | `003-manage-categories` | [spec](specs/003-manage-categories/spec.md) | Draft / Em implementação |

Branch atual: `003-manage-categories`

## Padrões de Implementação

- **Leitura de dados** → Server Components (sem `use client` desnecessário)
- **Mutações** → Server Actions com validação Zod no servidor
- **Erros** → mensagens contextuais em português, sem expor detalhes internos
- **Auth** → Supabase Auth; rotas admin protegidas via middleware
- **DB** → PostgreSQL via Supabase; sem `restaurant_id` forçado ainda (escopo único)
- **Commits** → pequenos e incrementais; MVP antes de expansões

## Workflow Speckit com Claude Code

Este projeto usa a metodologia **Speckit** para spec-driven development.
Os skills estão disponíveis em `.agents/skills/` e são invocados como slash commands:

| Skill | Quando usar |
|-------|-------------|
| `/speckit-specify` | Iniciar nova feature: gera spec.md com user stories e requisitos |
| `/speckit-clarify` | Resolver ambiguidades antes do planejamento |
| `/speckit-plan` | Gerar plan.md com arquitetura e stack técnica |
| `/speckit-tasks` | Decompor plan.md em tasks.md executáveis |
| `/speckit-implement` | Executar tasks.md para implementar a feature |
| `/speckit-checklist` | Criar checklists de requisitos |
| `/speckit-analyze` | Analisar estado atual do projeto ou feature |
| `/speckit-constitution` | Criar ou atualizar a constituição do projeto |

**Fluxo típico de nova feature:**
```
/speckit-specify <descrição>  →  /speckit-plan  →  /speckit-tasks  →  /speckit-implement
```

Cada spec vive em `specs/<NNN>-<nome>/` e contém:
`spec.md`, `plan.md`, `tasks.md`, `data-model.md`, `contracts/`, `checklists/`

## Contexto para Atualizações de Agent Files

Ao rodar o script de atualização de contexto de agentes, use sempre `-AgentType claude`
para gerar/atualizar este `CLAUDE.md` automaticamente:

```powershell
.specify/scripts/powershell/update-agent-context.ps1 -AgentType claude
```
