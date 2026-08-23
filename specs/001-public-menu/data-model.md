# Data Model: Cardapio Publico

## Overview

O modelo da feature e centrado em tres entidades:

- `restaurant`: raiz publica do cardapio
- `category`: agrupamento visual de itens
- `menu_item`: item exibido ao cliente

Relacoes:

- um `restaurant` possui muitas `category`
- uma `category` possui muitos `menu_item`

## Entity: restaurant

### Purpose

Representa o restaurante dono da pagina publica e concentra identidade, contato e estado global do cardapio.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | primary key sequencial |
| `name` | `text` | yes | nome exibido ao cliente |
| `slug` | `text` | yes | identificador unico da URL publica |
| `whatsapp_phone` | `text` | yes | destino da acao de contato |
| `menu_status` | `text` | yes | valores permitidos: `published`, `temporarily_unavailable` |
| `is_active` | `boolean` | yes | controla publicacao do restaurante |
| `created_at` | `timestamptz` | yes | auditoria |
| `updated_at` | `timestamptz` | yes | auditoria |

### Constraints

- primary key em `id`
- unique em `slug`
- check para `menu_status` limitado aos estados validos
- `name`, `slug` e `whatsapp_phone` nao nulos

### Indexes

- unique index em `slug`
- indice parcial para restaurante ativo e publicado quando o padrao de leitura usar `is_active = true`

## Entity: category

### Purpose

Organiza a apresentacao do cardapio em secoes navegaveis.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | primary key |
| `restaurant_id` | `bigint` | yes | foreign key para `restaurant.id` |
| `name` | `text` | yes | titulo da categoria |
| `sort_order` | `integer` | yes | controla ordem visual |
| `is_active` | `boolean` | yes | controla exibicao |
| `created_at` | `timestamptz` | yes | auditoria |
| `updated_at` | `timestamptz` | yes | auditoria |

### Constraints

- primary key em `id`
- foreign key `restaurant_id -> restaurant.id` com delete cascade
- `name` nao nulo
- `sort_order` com default `0`
- `is_active` com default `true`
- unique opcional por restaurante em `(restaurant_id, name)` pode ser adicionada depois se a operacao exigir nomes unicos; nao e necessaria para a v1

### Indexes

- index em `restaurant_id` por ser foreign key
- composite index em `(restaurant_id, is_active, sort_order, name)` para leitura das categorias publicas em ordem estavel

## Entity: menu_item

### Purpose

Representa cada entrada exibida no cardapio para decisao do cliente.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | primary key |
| `category_id` | `bigint` | yes | foreign key para `category.id` |
| `name` | `text` | yes | titulo principal do item |
| `description` | `text` | no | exibida apenas quando existir |
| `price` | `numeric(10,2)` | yes | valor monetario exato |
| `image_url` | `text` | no | referencia da imagem quando houver |
| `is_available` | `boolean` | yes | controla marcacao de indisponibilidade |
| `is_active` | `boolean` | yes | controla exibicao publica |
| `sort_order` | `integer` | yes | controla ordem visual dentro da categoria |
| `created_at` | `timestamptz` | yes | auditoria |
| `updated_at` | `timestamptz` | yes | auditoria |

### Constraints

- primary key em `id`
- foreign key `category_id -> category.id` com delete cascade
- `name` e `price` nao nulos
- check `price >= 0`
- `is_available` com default `true`
- `is_active` com default `true`
- `sort_order` com default `0`

### Indexes

- index em `category_id` por ser foreign key
- composite index em `(category_id, is_active, sort_order, name)` para leitura dos itens por categoria
- partial index em `(category_id, sort_order, name)` onde `is_active = true` se esse for o filtro predominante de publicacao

## Relationship Diagram

```text
restaurant (1)
  |
  +--< category (N)
          |
          +--< menu_item (N)
```

## Public Read Model

O payload usado pela pagina publica deve ser normalizado para:

- `restaurant`: `name`, `slug`, `whatsapp_phone`, `menu_status`
- `categories[]`
- cada categoria contendo `id`, `name`, `sort_order`, `items[]`
- cada item contendo `id`, `name`, `price`, `description?`, `image_url?`, `is_available`

## State Mapping Rules

### Page-level states

- `not_found`: restaurante inexistente ou inativo
- `temporarily_unavailable`: restaurante encontrado, mas `menu_status = temporarily_unavailable`
- `empty`: restaurante publicado, mas sem categorias com itens ativos visiveis
- `ready`: ao menos uma categoria com ao menos um item ativo visivel

### Item-level state

- `available`: `is_active = true` e `is_available = true`
- `unavailable`: `is_active = true` e `is_available = false`
- `hidden`: `is_active = false` e nao entra no payload publico

## Query Shape Guidance

- filtrar restaurante por `slug` e `is_active = true`
- carregar categorias do restaurante com `is_active = true`
- carregar apenas itens `is_active = true`
- manter itens indisponiveis no resultado para exibicao clara ao cliente
- evitar consultas por categoria em loop; a leitura da pagina deve buscar o conjunto do cardapio de uma vez

## Evolution Notes

- A modelagem suporta futuro multi-restaurante sem exigir remodelagem das relacoes principais.
- Se a evolucao para SaaS tornar frequente o filtro por restaurante diretamente em `menu_item`, `restaurant_id` pode ser adicionado depois por necessidade real, nao agora.
- RLS pode ser introduzida depois no nivel de `restaurant` e tabelas dependentes quando houver autenticacao e area administrativa.
