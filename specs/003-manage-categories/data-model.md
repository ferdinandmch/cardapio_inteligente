# Data Model: Gerenciamento de Categorias

## Overview

A feature opera diretamente sobre entidades ja existentes no sistema:

- `restaurant`: contexto dono da lista administrativa
- `category`: entidade principal gerenciada nesta feature
- `menu_item`: entidade dependente afetada pela exclusao em cascata

Relacoes:

- um `restaurant` possui muitas `category`
- uma `category` possui muitos `menu_item`

## Entity: category

### Purpose

Representa uma secao do cardapio gerenciada pelo admin e exibida ao cliente final no cardapio publico quando as regras de exibicao publica forem satisfeitas.

### Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | chave primaria |
| `restaurant_id` | `bigint` | yes | foreign key para `restaurant.id` |
| `name` | `text` | yes | nome exibido no admin e no cardapio publico |
| `sort_order` | `integer` | yes | ordem operacional de exibicao |
| `is_active` | `boolean` | yes | preservado para compatibilidade com leitura publica |
| `created_at` | `timestamptz` | yes | auditoria |
| `updated_at` | `timestamptz` | yes | auditoria |

### Validation Rules

- `name` e obrigatorio
- `name` nao pode ser vazio
- `name` nao pode conter apenas espacos
- `name` deve ser comparado de forma normalizada para regra de duplicidade:
  - trim nas extremidades
  - case-insensitive
- edicao sem mudanca real no nome nao deve gerar mutacao efetiva

### Uniqueness Rule

- A unicidade deve ser scoped por restaurante
- Regra tecnica alvo:
  - uma categoria por restaurante nao pode compartilhar o mesmo nome normalizado com outra categoria
- Forma recomendada para v1:
  - unique index funcional sobre `(restaurant_id, lower(btrim(name)))`

### Ordering Rule

- `sort_order` representa a ordem de adicao
- novas categorias entram no final da lista do restaurante
- edicao de nome nao altera `sort_order`
- exclusao nao exige reindexacao completa na v1

## Entity: menu_item

### Purpose

Representa o item do cardapio vinculado a uma categoria. Nao e gerenciado por esta feature, mas participa do impacto de exclusao.

### Relevant Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | chave primaria |
| `category_id` | `bigint` | yes | foreign key para `category.id` |
| `name` | `text` | yes | nao alterado por esta feature |
| `is_active` | `boolean` | yes | segue afetando o cardapio publico |

### Relationship Rule

- `menu_items.category_id` referencia `categories.id` com `on delete cascade`
- quando uma categoria e removida, todos os itens vinculados sao removidos junto

## Entity: restaurant

### Purpose

Fornece o escopo logico da lista administrativa e do cardapio publico.

### Relevant Fields

| Field | Type | Required | Notes |
|-------|------|----------|-------|
| `id` | `bigint identity` | yes | chave primaria |
| `name` | `text` | yes | contexto administrativo |
| `slug` | `text` | yes | usado para refletir alteracoes no cardapio publico |

## Administrative View Model

O payload da tela de categorias deve ser normalizado para:

### CategoryListItem

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string or number | yes | identificador estavel |
| `name` | string | yes | nome legivel da categoria |
| `sortOrder` | number | yes | ordem de exibicao |
| `linkedItemsCount` | number | yes | quantidade de itens vinculados |
| `createdAtLabel` | string | no | opcional se a UI precisar de contexto adicional |

### CategoryListViewModel

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `restaurantId` | string or number | yes | escopo logico da lista |
| `restaurantSlug` | string | yes | usado para consistencia com o publico |
| `categories` | `CategoryListItem[]` | yes | lista ordenada pronta para renderizacao |
| `state` | `"ready" \| "empty"` | yes | estado da tela apos leitura inicial |

## Mutation Result Model

Todas as mutacoes da feature devem retornar um resultado de dominio consistente:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `status` | `"success" \| "validation_error" \| "conflict" \| "error" \| "no_change"` | yes | resultado principal |
| `message` | string | yes | texto curto para feedback da interface |
| `fieldErrors` | record | no | erros por campo em criacao/edicao |
| `categoryId` | string or number | no | categoria afetada quando aplicavel |

## Index and Constraint Guidance

- manter indice em `categories.restaurant_id`
- manter indice em `menu_items.category_id`
- adicionar ou ajustar indice composto de leitura administrativa por restaurante e ordenacao estavel
- adicionar garantia persistente para unicidade normalizada por restaurante
- manter restricoes via migrations idempotentes

## State Mapping Rules

### Screen-level states

- `loading`: leitura inicial em andamento
- `empty`: nenhuma categoria cadastrada
- `ready`: pelo menos uma categoria disponivel na listagem
- `error`: falha inesperada ao carregar ou mutar

### Operation-level states

- `create_success`
- `edit_success`
- `delete_success`
- `create_error`
- `edit_error`
- `delete_error`
- `delete_confirmation`
- `no_change`

## Consistency Notes

- O admin pode exibir categorias vazias; o cardapio publico nao as exibe se nao houver itens publicos associados
- a exclusao de categoria deve impactar imediatamente o cardapio publico porque remove tambem os itens vinculados
- a criacao e a edicao alteram diretamente a estrutura percebida no cardapio publico assim que a leitura publica for revalidada
