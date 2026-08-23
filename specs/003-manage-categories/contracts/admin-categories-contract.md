# Admin Categories Contract

## Route Contract

- **Administrative URL**: `/admin/categories`
- **Access requirement**: sessao administrativa valida
- **Route responsibility**: permitir visualizar, criar, editar e excluir categorias do cardapio em uma unica tela administrativa

## Read Contract

### Input

- contexto administrativo autenticado
- restaurante operacional associado ao admin da sessao

### Output

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `restaurantId` | string or number | yes | escopo logico da tela |
| `restaurantSlug` | string | yes | referencia ao cardapio publico impactado |
| `state` | `"ready" \| "empty"` | yes | estado da leitura inicial |
| `categories` | `CategoryListItem[]` | yes | lista ordenada pronta para renderizacao |

### CategoryListItem

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string or number | yes | identificador da categoria |
| `name` | string | yes | nome visivel |
| `sortOrder` | number | yes | ordem de exibicao |
| `linkedItemsCount` | number | yes | quantidade de itens vinculados |

## Mutation Contracts

### Create Category

**Input**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | yes | nome informado pelo admin |

**Rules**:

- recusar vazio
- recusar apenas espacos
- recusar duplicidade normalizada dentro do restaurante
- inserir nova categoria ao final da ordem atual

**Result statuses**:

- `success`
- `validation_error`
- `conflict`
- `error`

### Update Category

**Input**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `categoryId` | string or number | yes | categoria a editar |
| `name` | string | yes | novo nome proposto |

**Rules**:

- recusar vazio
- recusar apenas espacos
- recusar duplicidade normalizada dentro do restaurante
- retornar `no_change` quando o nome normalizado nao mudar
- preservar `sortOrder`

**Result statuses**:

- `success`
- `validation_error`
- `conflict`
- `no_change`
- `error`

### Delete Category

**Input**:

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `categoryId` | string or number | yes | categoria a excluir |
| `confirmed` | boolean | yes | confirmacao explicita da acao destrutiva |

**Rules**:

- so concluir quando `confirmed = true`
- comunicar impacto sobre itens vinculados antes da execucao
- excluir categoria e itens vinculados no mesmo fluxo de remocao

**Result statuses**:

- `success`
- `validation_error`
- `error`

## UI State Contract

| State | Trigger | Expected UI Behavior |
|-------|---------|----------------------|
| `loading` | leitura inicial em andamento | mostrar estrutura temporaria da lista |
| `empty` | nenhuma categoria cadastrada | mostrar estado vazio amigavel e CTA de criacao |
| `ready` | categorias carregadas | mostrar lista, criacao e acoes por linha |
| `create_error` | falha na criacao | mostrar erro contextual sem perder o preenchimento relevante |
| `edit_error` | falha na edicao | mostrar erro contextual no fluxo de edicao |
| `delete_error` | falha na exclusao | informar erro e manter a categoria visivel |
| `delete_confirmation` | intencao de excluir | mostrar dialogo de confirmacao com aviso de impacto |
| `success` | mutacao concluida | mostrar feedback curto e claro |
| `no_change` | envio de edicao sem alteracao real | informar que nada foi alterado |

## Consistency Contract with Public Menu

- criacao bem-sucedida deve refletir na proxima leitura administrativa e na proxima leitura publica aplicavel
- edicao bem-sucedida deve refletir o novo nome no cardapio publico correspondente
- exclusao bem-sucedida deve remover do cardapio publico a categoria e quaisquer itens vinculados
- categorias sem itens podem existir no admin mesmo quando nao aparecem no cardapio publico
