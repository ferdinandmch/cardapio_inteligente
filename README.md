# Cardápio Inteligente

Sistema de cardápio digital para restaurante — permite que clientes visualizem o menu online e que o proprietário gerencie categorias e itens pelo painel administrativo.

## Funcionalidades

### Menu Público
- Página de cardápio acessível por link direto (slug do restaurante)
- Design mobile-first otimizado para smartphones
- Exibição de categorias, itens, preços e disponibilidade
- Carregamento rápido com Server Components

### Painel Administrativo
- Login seguro com Supabase Auth
- Gerenciamento de categorias (criar, editar, reordenar, excluir)
- Interface produtiva com shadcn/ui
- Rotas protegidas via middleware

## Stack Tecnológica

| Camada | Tecnologia |
|--------|-----------|
| Framework | Next.js 16 (App Router) |
| Linguagem | TypeScript 5 (strict) |
| Styling | Tailwind CSS 4 |
| Componentes | shadcn/ui + Lucide React |
| Backend/DB | Supabase (PostgreSQL + Auth + SSR) |
| Forms | React Hook Form + Zod |
| Testes E2E | Playwright |
| Package Manager | pnpm |
| Deploy | Vercel + Supabase |

## Estrutura do Projeto

```
app/
  (public)/        → Rotas públicas (cardápio do cliente)
  (auth)/          → Rotas de autenticação (login admin)
  (admin)/         → Rotas do painel administrativo (protegidas)
components/
  ui/              → Componentes base (shadcn/ui)
  admin-auth/      → UI de autenticação
  admin-categories/→ UI de gerenciamento de categorias
  public-menu/     → UI do cardápio público
features/          → Lógica de apresentação por domínio
services/          → Camada de acesso a dados (Supabase)
lib/
  supabase/        → Clientes Supabase (server/client/middleware)
supabase/
  migrations/      → Migrations SQL do banco de dados
specs/             → Especificações de features (spec-driven)
```

## Pré-requisitos

- [Node.js](https://nodejs.org/) 18+
- [pnpm](https://pnpm.io/) 10+
- Conta no [Supabase](https://supabase.com/) com projeto configurado

## Instalação e Configuração

1. Clone o repositório:

```bash
git clone https://github.com/ferdinandmch/cardapio_inteligente.git
cd cardapio_inteligente
```

2. Instale as dependências:

```bash
pnpm install
```

3. Configure as variáveis de ambiente:

```bash
cp .env.local.example .env.local
```

Edite `.env.local` com as credenciais do seu projeto Supabase:

| Variável | Descrição |
|----------|-----------|
| `NEXT_PUBLIC_SUPABASE_URL` | URL do seu projeto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Chave anônima (pública) do Supabase |
| `SUPABASE_PROJECT_REF` | Referência do projeto (para migrations) |
| `SUPABASE_DATABASE_URL` | String de conexão direta ao PostgreSQL |

4. Execute as migrations no Supabase (se necessário):

```bash
npx supabase db push
```

5. Inicie o servidor de desenvolvimento:

```bash
pnpm dev
```

O app estará disponível em `http://localhost:3000`.

## Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `pnpm dev` | Inicia servidor de desenvolvimento |
| `pnpm build` | Gera build de produção |
| `pnpm start` | Inicia servidor de produção |
| `pnpm lint` | Executa ESLint |
| `pnpm validate:public-menu <url>` | Validação E2E do cardápio público |

## Deploy

### Vercel

1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente no painel do Vercel
3. Deploy automático a cada push na `main`

### Supabase

1. Crie um projeto no Supabase Dashboard
2. Execute as migrations SQL em `supabase/migrations/`
3. Configure Row Level Security (RLS) conforme necessário

## Arquitetura

O projeto segue separação clara de responsabilidades:

- **`app/`** — Rotas e layouts (Next.js App Router)
- **`components/`** — Componentes de UI reutilizáveis
- **`features/`** — Lógica de apresentação (hooks, estados)
- **`services/`** — Acesso a dados e comunicação com Supabase
- **`lib/`** — Utilitários e configurações compartilhadas

Mutações são feitas via Server Actions com validação Zod no servidor. Leitura de dados usa Server Components para performance otimizada.

## Licença

Este projeto é de uso privado.
