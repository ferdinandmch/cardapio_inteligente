# Research: Gerenciamento de Categorias

## Decision 1: Read Categories Directly in Server Component

- **Decision**: A leitura da tela administrativa de categorias sera feita diretamente no servidor, na rota `/admin/categories`, sem Route Handler intermediario.
- **Rationale**: As regras do App Router favorecem Server Components para leituras internas do proprio app, reduzindo round-trips, evitando waterfalls e mantendo acesso a credenciais no servidor.
- **Alternatives considered**:
  - Route Handler interno para a propria UI: rejeitado por adicionar camada sem ganho real nesta feature.
  - Fetch client-side da lista: rejeitado por piorar o estado inicial, aumentar complexidade de loading e introduzir mais transicoes desnecessarias.

## Decision 2: Use Server Actions for Create, Update, and Delete

- **Decision**: Criacao, edicao e exclusao serao mutacoes internas via Server Actions.
- **Rationale**: Para mutacoes disparadas pelo proprio frontend administrativo, Server Actions mantem tipagem ponta a ponta, integram melhor com formularios e evitam expor uma API interna desnecessaria.
- **Alternatives considered**:
  - Route Handlers REST para mutacoes internas: rejeitados por aumentar manutencao sem beneficiar a v1.
  - Mutacoes puramente client-side: rejeitadas por deslocar validacao sensivel para fora do servidor.

## Decision 3: Preserve Display Order Through `sort_order`

- **Decision**: A ordem operacional das categorias sera preservada por `sort_order`, com append ao final na criacao.
- **Rationale**: A spec pede ordem de adicao, e `sort_order` oferece estabilidade melhor do que depender apenas de `created_at`, inclusive para empates e futuros ajustes internos.
- **Alternatives considered**:
  - Ordenar somente por `created_at`: rejeitado por ser menos explicito como contrato de ordenacao.
  - Introduzir reordenacao manual agora: rejeitado por estar fora de escopo.

## Decision 4: Enforce Unique Category Name Per Restaurant Using Normalized Comparison

- **Decision**: A unicidade de nome sera por restaurante, usando comparacao normalizada com trim e case-insensitive.
- **Rationale**: Isso elimina duplicidades cosmeticas como `Bebidas`, ` bebidas ` e `BEBIDAS`, reduzindo erro operacional sem exigir coluna adicional na v1.
- **Alternatives considered**:
  - Unicidade global: rejeitada por conflitar com a evolucao futura por restaurante.
  - Validacao apenas na UI: rejeitada por nao garantir integridade persistente.
  - Coluna `normalized_name`: considerada viavel, mas rejeitada para a v1 por adicionar campo operacional sem necessidade imediata.

## Decision 5: Keep Delete Cascade from Category to Menu Items

- **Decision**: A relacao `menu_items.category_id -> categories.id` permanece com `on delete cascade`.
- **Rationale**: A spec exige que a exclusao da categoria remova tambem os itens vinculados. Como esse comportamento ja existe no schema base, a feature deve explicitamente se apoiar nele.
- **Alternatives considered**:
  - Soft delete para categorias e itens: rejeitado por expandir escopo e estados fora da v1.
  - Bloquear exclusao quando houver itens: rejeitado por contradizer a spec.

## Decision 6: Show Deletion Impact Using Item Count in the Admin View Model

- **Decision**: A listagem administrativa deve carregar contagem de itens por categoria para apoiar o dialogo de confirmacao de exclusao.
- **Rationale**: A exclusao precisa comunicar impacto real de forma clara. Ter essa contagem no view model reduz ambiguidades sem transformar a feature em gerenciamento de itens.
- **Alternatives considered**:
  - Exibir apenas um aviso generico: aceito como fallback, mas inferior para clareza de UX.
  - Carregar itens completos na tela de categorias: rejeitado por ampliar demais a responsabilidade da feature.

## Decision 7: Revalidate Admin and Public Paths After Successful Mutations

- **Decision**: Apos criacao, edicao ou exclusao bem-sucedida, o caminho administrativo de categorias e o cardapio publico do restaurante correspondente devem ser invalidados/recarregados.
- **Rationale**: A consistencia com o cardapio publico e requisito funcional. Como as duas experiencias compartilham a mesma origem de dados, a mutacao precisa refletir logo nas leituras seguintes.
- **Alternatives considered**:
  - Atualizacao apenas otimista no admin: rejeitada por nao garantir reflexo imediato no publico.
  - Sincronizacao assincrona posterior: rejeitada por introduzir defasagem desnecessaria na v1.

## Decision 8: Respect Existing Admin Auth Boundary Without Adding New Roles

- **Decision**: A feature reutiliza a protecao administrativa ja definida para `/admin`, sem introduzir novos niveis de permissao.
- **Rationale**: A spec fala de dono autenticado e a v1 continua operando com um unico administrador. Adicionar ACL ou papéis agora seria antecipacao indevida.
- **Alternatives considered**:
  - Permissoes por acao: rejeitadas por estarem fora de escopo.
  - Area publica parcial para categorias: rejeitada por conflitar com a natureza administrativa da feature.
