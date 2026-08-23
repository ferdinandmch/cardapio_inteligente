# Public Menu Contract

## Route Contract

- **Public URL**: `/{slug}`
- **Route responsibility**: entregar uma unica pagina publica de cardapio para um restaurante publicado
- **Primary input**: `slug`
- **Primary outputs**:
  - pagina de cardapio pronta
  - estado vazio
  - estado de indisponibilidade temporaria
  - pagina nao encontrada
  - estado de erro em boundary

## View Model Contract

### Restaurant

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `name` | string | yes | nome exibido no topo da pagina |
| `slug` | string | yes | identificador da rota |
| `whatsappPhone` | string | yes | usado pela CTA de contato |
| `menuStatus` | `"published" \| "temporarily_unavailable"` | yes | define estado global do cardapio |

### Category

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string or number | yes | identificador estavel para renderizacao |
| `name` | string | yes | titulo da secao |
| `sortOrder` | number | yes | ordem da categoria |
| `items` | `MenuItem[]` | yes | itens ja filtrados e ordenados |

### MenuItem

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | string or number | yes | identificador estavel |
| `name` | string | yes | nome do item |
| `price` | string | yes | valor pronto para exibicao |
| `description` | string | no | texto complementar |
| `imageUrl` | string | no | imagem do item |
| `isAvailable` | boolean | yes | define marcador de indisponibilidade |

## Page State Contract

| State | Trigger | Expected UI Behavior |
|-------|---------|----------------------|
| `loading` | leitura inicial em andamento | mostrar estrutura temporaria coerente com o layout final |
| `ready` | restaurante publicado com categorias e itens visiveis | mostrar pagina completa do cardapio |
| `empty` | restaurante publicado sem itens visiveis | mostrar mensagem amigavel e manter CTA de WhatsApp |
| `temporarily_unavailable` | restaurante publicado com cardapio indisponivel | mostrar mensagem de indisponibilidade e manter CTA de WhatsApp |
| `not_found` | slug invalido ou restaurante inativo | mostrar pagina de nao encontrado |
| `error` | falha inesperada na leitura ou transformacao | mostrar mensagem amigavel e opcao de contato |

## Rendering Rules Contract

- categorias sem itens nao entram no view model final
- `name` e `price` sempre precisam existir em `MenuItem`
- `description` e `imageUrl` sao opcionais e nunca podem gerar bloco vazio no layout
- itens com `isAvailable = false` permanecem na lista e recebem tratamento visual de indisponibilidade
- a CTA de WhatsApp deve existir em `ready`, `empty`, `temporarily_unavailable` e `error`

## Error Boundary Contract

- erros de dominio esperados devem ser convertidos em estados conhecidos (`not_found`, `empty`, `temporarily_unavailable`)
- excecoes inesperadas sobem para a boundary da rota
- a boundary nao deve expor detalhes tecnicos ao usuario final
