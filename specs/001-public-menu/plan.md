# Implementation Plan: Cardapio Publico

**Branch**: `001-public-menu` | **Date**: 2026-03-21 | **Spec**: [spec.md](C:/Users/Ferdinand/Desktop/Projetos/sistema-cardapio/specs/001-public-menu/spec.md)
**Input**: Feature specification from `/specs/001-public-menu/spec.md`

## Summary

Implementar uma pagina publica de cardapio mobile-first no App Router do Next.js, renderizada no servidor, com leitura unica do cardapio publicado no Supabase/PostgreSQL e mapeamento claro dos estados de interface. A modelagem da v1 permanece simples para um unico restaurante, mas ja define a entidade `restaurant` como raiz do dominio e organiza `category` e `menu_item` de forma compativel com futura evolucao para SaaS sem duplicar complexidade agora.

## Technical Context

**Language/Version**: TypeScript on Next.js App Router  
**Primary Dependencies**: Next.js, React, Supabase client, PostgreSQL  
**Storage**: Supabase PostgreSQL  
**Testing**: Validacao manual guiada por quickstart na v1; testes automatizados definidos em fase posterior  
**Target Platform**: Web mobile-first, navegadores modernos  
**Project Type**: Web application  
**Performance Goals**: primeira leitura do cardapio percebida como imediata em rede comum; uma unica carga de pagina deve resolver a leitura principal do cardapio  
**Constraints**: sem backend separado; sem API interna desnecessaria; interface precisa manter clareza em loading, vazio, erro e indisponibilidade; foco em simplicidade para um restaurante  
**Scale/Scope**: 1 restaurante na v1, 1 pagina publica, dezenas de categorias e centenas de itens sem quebrar navegacao

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Simplicidade para um unico restaurante**: PASS. O plano modela `restaurant`, `category` e `menu_item`, mas evita camada multi-tenant completa, painel admin ou abstracoes de SaaS nesta feature.
- **II. Separacao clara de responsabilidades**: PASS. A estrutura separa rota `app/`, componentes visuais, servico de leitura do cardapio e integracao com Supabase.
- **III. Experiencia mobile-first e design intencional**: PASS. A pagina publica e planejada com hierarquia visual orientada a leitura rapida, rolagem vertical e estados explicitos.
- **IV. Backend integrado e dados pragmaticos**: PASS. A leitura publica acontece dentro do ecossistema Next.js com acesso server-side ao Supabase/PostgreSQL, sem backend separado.
- **V. Qualidade, seguranca e operacao enxuta**: PASS. O plano define validacao server-side de dados lidos, estados previsiveis de erro e base compativel com futuras politicas de acesso.

## Project Structure

### Documentation (this feature)

```text
specs/001-public-menu/
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
`-- contracts/
    `-- public-menu-contract.md
```

### Source Code (repository root)

```text
app/
`-- (public)/
    `-- [slug]/
        |-- page.tsx
        |-- loading.tsx
        |-- error.tsx
        `-- not-found.tsx

components/
`-- public-menu/
    |-- menu-page-shell.tsx
    |-- restaurant-header.tsx
    |-- category-section.tsx
    |-- menu-item-card.tsx
    |-- whatsapp-cta.tsx
    `-- states/
        |-- menu-loading-state.tsx
        |-- menu-empty-state.tsx
        |-- menu-error-state.tsx
        `-- menu-unavailable-state.tsx

features/
`-- public-menu/
    |-- types/
    |-- mappers/
    `-- validation/

lib/
`-- supabase/
    |-- client.ts
    `-- server.ts

services/
`-- public-menu/
    |-- get-public-menu.ts
    `-- normalize-public-menu.ts
```

**Structure Decision**: usar App Router com rota publica dinamica por `slug`, componentes focados na experiencia do cardapio e um servico unico de leitura server-side. A estrutura preserva os diretorios orientados pela constituicao e evita criar camadas extras como API interna, repository pattern ou backend separado.

## Architecture Decisions

### 1. Public Route Strategy

- A rota publica sera resolvida por `slug` em `app/(public)/[slug]/page.tsx`.
- Na v1 existe apenas um restaurante operacional, mas o `slug` permite link direto estavel e prepara a URL publica para crescimento futuro sem exigir remodelagem da pagina.
- `not-found.tsx` cobre `slug` inexistente ou restaurante nao publicado.

### 2. Server Rendering and Data Access

- A leitura do cardapio sera feita em Server Component, seguindo a recomendacao do Next.js para reads internos.
- Nao sera criada Route Handler apenas para o frontend interno, evitando round-trip extra e mantendo segredos no servidor.
- O page-level fetch chama um unico servico de dominio (`get-public-menu`) que centraliza consulta, normalizacao e decisao do estado da tela.
- O retorno do servico entrega um view model pronto para renderizacao, reduzindo logica condicional espalhada nos componentes.

### 3. UI Composition

- `menu-page-shell`: organiza as secoes da pagina e a experiencia mobile-first.
- `restaurant-header`: contexto minimo do restaurante e ponto de entrada visual do cardapio.
- `category-section`: renderiza titulo da categoria e a lista ordenada de itens.
- `menu-item-card`: bloco base com nome, preco, descricao opcional, imagem opcional e marcador de indisponibilidade.
- `whatsapp-cta`: acao persistente e facil de localizar ao longo da rolagem.
- Componentes de estado ficam isolados em `components/public-menu/states` para garantir mensagens e layouts consistentes.

### 4. UI State Strategy

- **Loading**: resolvido por `loading.tsx`, exibindo estrutura esqueletica consistente com categorias e cards.
- **Error**: resolvido por `error.tsx`, com mensagem amigavel e CTA de WhatsApp ainda disponivel.
- **Not found**: usado para `slug` invalido ou restaurante nao publicado.
- **Empty**: tratado no fluxo normal da pagina quando nao houver itens visiveis no cardapio.
- **Temporarily unavailable**: tratado no fluxo normal da pagina quando o restaurante existir, mas o cardapio estiver marcado como indisponivel.
- **Item unavailable**: tratado no card do item, sem remover o item da lista.

### 5. Display Rules

- Exibir apenas categorias com pelo menos um item ativo e visivel.
- Ordenar categorias por `sort_order`, depois `name`, para estabilidade mesmo com empates.
- Ordenar itens por `sort_order`, depois `name`, dentro da categoria.
- Nome e preco sao obrigatorios no contrato de exibicao.
- Descricao e imagem sao opcionais e nao devem gerar espacos vazios quando ausentes.
- Itens indisponiveis continuam visiveis, mas com tratamento visual e sem competirem com itens disponiveis.

### 6. Data Flow

1. O cliente acessa `/{slug}`.
2. O Server Component da rota solicita o cardapio publico ao servico `get-public-menu`.
3. O servico consulta o restaurante pelo `slug` e carrega categorias e itens publicos em uma leitura otimizada para a pagina.
4. O servico normaliza o resultado em um view model unico com:
   - dados do restaurante
   - categorias ja filtradas e ordenadas
   - itens ja filtrados e ordenados
   - estado da pagina: `ready`, `empty`, `temporarily_unavailable`, `not_found`
5. A rota renderiza o componente de estado apropriado ou a pagina completa.
6. Excecoes inesperadas sobem para `error.tsx`.

### 7. Future Evolution Guardrails

- A entidade `restaurant` existe desde a v1 para evitar retrabalho estrutural.
- `category` referencia `restaurant`; `menu_item` referencia `category` e nao duplica `restaurant_id`, reduzindo redundancia agora.
- `slug` e unico no nivel de restaurante para suportar links publicos estaveis.
- O plano nao inclui RLS, area admin ou multi-restaurante operacional nesta feature, mas a modelagem permanece compativel com essas evolucoes.

## Data Design Summary

- `restaurant` define identidade publica e estado geral de publicacao do cardapio.
- `category` define agrupamento e ordenacao visual dentro do restaurante.
- `menu_item` define conteudo exibido ao cliente e disponibilidade no nivel do item.
- Campos de ordenacao sao explicitamente modelados para evitar ordenacao implicita por criacao.
- Tipos, constraints e indices seguem praticas de Postgres/Supabase para leitura rapida e crescimento controlado.

## Operational Decisions

- Runtime padrao: Node.js, sem uso de Edge na v1.
- Imagens de itens devem ser tratadas via `next/image`, com dimensoes e estrategia de fallback definidas no componente.
- Metadados da pagina publica devem viver no segmento server-side da rota.
- A feature nao cria endpoint REST publico nesta fase; o contrato exposto e a propria pagina publica.

## Complexity Tracking

Nenhuma violacao da constituicao identificada nesta fase.
