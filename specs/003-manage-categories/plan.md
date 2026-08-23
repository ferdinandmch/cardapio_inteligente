# Implementation Plan: Gerenciamento de Categorias

**Branch**: `003-manage-categories` | **Date**: 2026-03-23 | **Spec**: [spec.md](C:/Users/Ferdinand/Desktop/Projetos/sistema-cardapio/specs/003-manage-categories/spec.md)
**Input**: Feature specification from `/specs/003-manage-categories/spec.md`

## Summary

Implementar o gerenciamento administrativo de categorias sobre a base de dados ja existente do cardapio publico, usando leitura server-side para a listagem e mutacoes internas para criar, editar e excluir. A feature permanece enxuta na v1: um unico restaurante operacional, uma unica tela administrativa, exclusao destrutiva com confirmacao explicita e consistencia imediata entre admin e cardapio publico.

## Technical Context

**Language/Version**: TypeScript on Next.js App Router  
**Primary Dependencies**: Next.js, React, Supabase SSR client, Supabase Auth, PostgreSQL  
**Storage**: Supabase PostgreSQL (`restaurants`, `categories`, `menu_items`)  
**Testing**: `pnpm lint`, `pnpm build` e validacao manual guiada por `quickstart.md`  
**Target Platform**: Web app responsiva para navegadores modernos  
**Project Type**: Web application  
**Performance Goals**: leitura inicial da tela administrativa sem waterfalls; criacao, edicao e exclusao percebidas como imediatas; reflexo consistente no cardapio publico apos cada mutacao concluida  
**Constraints**: sem backend separado; sem API REST interna para uso do proprio frontend; sem reordenacao manual na v1; sem funcionalidades fora da gestao de categorias; manter compatibilidade com autenticacao administrativa existente  
**Scale/Scope**: 1 tela administrativa de categorias, 1 restaurante na v1, lista pequena a moderada de categorias, base preparada para expansao futura do painel

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

- **I. Simplicidade para um unico restaurante**: PASS. O plano modela a feature para um restaurante operacional por vez, sem antecipar multi-tenant na UI ou na camada de servico.
- **II. Separacao clara de responsabilidades**: PASS. A estrutura separa rota administrativa, componentes de interface, servicos de leitura/mutacao e validacao de dominio sem criar camadas extras.
- **III. Experiencia mobile-first e design intencional**: PASS. A tela administrativa prioriza leitura rapida, acoes poucas e claras, estados distintos e uso consistente dos blocos do admin.
- **IV. Backend integrado e dados pragmaticos**: PASS. O desenho permanece dentro do App Router, com uso do ecossistema Next.js e Supabase/PostgreSQL sem backend separado.
- **V. Qualidade, seguranca e operacao enxuta**: PASS. A feature depende da protecao administrativa ja planejada, usa validacao server-side para regras sensiveis e mantem escopo operacional enxuto.

## Project Structure

### Documentation (this feature)

```text
specs/003-manage-categories/
|-- plan.md
|-- research.md
|-- data-model.md
|-- quickstart.md
`-- contracts/
    `-- admin-categories-contract.md
```

### Source Code (repository root)

```text
app/
|-- (admin)/
|   `-- admin/
|       `-- categories/
|           |-- page.tsx
|           |-- loading.tsx
|           `-- error.tsx
`-- ...

components/
|-- admin-categories/
|   |-- category-list.tsx
|   |-- category-row.tsx
|   |-- create-category-form.tsx
|   |-- edit-category-dialog.tsx
|   |-- delete-category-dialog.tsx
|   `-- states/
|       |-- categories-empty-state.tsx
|       |-- categories-loading-state.tsx
|       `-- category-feedback-alert.tsx
`-- ui/

features/
`-- admin-categories/
    |-- types/
    |-- validation/
    `-- formatters/

services/
`-- admin-categories/
    |-- list-categories.ts
    |-- create-category.ts
    |-- update-category.ts
    `-- delete-category.ts

supabase/
`-- migrations/
    `-- 003_admin_categories_constraints.sql
```

**Structure Decision**: reaproveitar a area administrativa protegida ja existente em `app/(admin)/admin`, criar um segmento dedicado para `/admin/categories` e concentrar a regra de negocio em `services/admin-categories/`. Leituras da tela seguem o padrao recomendado do App Router com Server Components; mutacoes internas seguem o padrao de Server Actions do Next.js, sem introduzir Route Handlers para uso exclusivo da propria UI administrativa.

## Architecture Decisions

### 1. Administrative Route Strategy

- A feature vivera em `/admin/categories` dentro do grupo administrativo protegido ja definido pela Feature 002.
- O segmento tera `page.tsx`, `loading.tsx` e `error.tsx` proprios para explicitar estados da funcionalidade sem contaminar o restante do admin.
- A rota sera tratada como tela unica de operacao, sem subrotas para criar ou editar, mantendo a v1 enxuta e com baixo custo cognitivo.

### 2. Read Pattern Strategy

- A listagem de categorias sera carregada no servidor, diretamente na rota administrativa, sem API intermediaria.
- O carregamento inicial deve buscar em uma unica leitura:
  - categorias do restaurante
  - metadados minimos necessarios para a tela
  - contagem de itens vinculados por categoria para apoiar contexto de exclusao
- O resultado entregue a UI sera um view model proprio da feature, ja ordenado e pronto para renderizacao.
- Como a leitura e interna ao app, Server Component e o padrao preferido por evitar round-trip desnecessario e manter segredos no servidor.

### 3. Mutation Strategy

- Criacao, edicao e exclusao serao tratadas como mutacoes internas do app e, por isso, seguirao o padrao de Server Actions.
- Nao sera criada uma API REST interna para essas operacoes na v1.
- Cada mutacao retornara um resultado estruturado de dominio para a interface distinguir:
  - sucesso
  - erro de validacao
  - conflito por nome duplicado
  - falha inesperada
- Redirecionamento nao e necessario para o fluxo normal desta feature; a prioridade e manter o admin na mesma tela com feedback claro e estado coerente.

### 4. Data Model Strategy

- A entidade principal continua sendo `category`, ja existente no schema do cardapio publico.
- A relacao `category -> menu_item` permanece de um para muitos.
- A exclusao de categoria continuara com comportamento em cascata sobre `menu_items`, preservando consistencia entre admin e cardapio publico sem limpeza manual adicional.
- Como a feature opera sobre o mesmo modelo consumido pela pagina publica, nao sera introduzida tabela espelho nem camada de sincronizacao separada.

### 5. Category Ordering Strategy

- A ordem de exibicao da feature deve refletir a ordem de adicao, conforme a spec.
- Para garantir ordem estavel e independente de empates de timestamp, `sort_order` sera tratado como coluna operacional primaria para ordenacao.
- Na criacao de uma nova categoria, o valor atribuido deve representar append ao final da lista do restaurante.
- Na edicao, o `sort_order` nao muda.
- Na exclusao, a v1 nao precisa recompactar nem reordenar manualmente a sequencia; a listagem continua ordenando pelos valores existentes.

### 6. Name Uniqueness and Validation Strategy

- O nome da categoria e obrigatorio e deve ser validado em duas camadas:
  - validacao de entrada para vazio, espacos e ausencia de mudanca real
  - garantia persistente de unicidade no banco
- A unicidade deve ser por restaurante, nao global.
- Para evitar duplicidades cosmeticas, a regra de comparacao deve considerar nome normalizado:
  - trim nas extremidades
  - comparacao case-insensitive
- A forma tecnica preferida na v1 e um unique index funcional por restaurante sobre o nome normalizado, evitando a necessidade de coluna extra apenas para suporte a essa regra.

### 7. Deletion Safety Strategy

- Exclusao sera sempre uma acao em dois passos:
  - intencao de excluir
  - confirmacao explicita
- A confirmacao deve receber contexto suficiente para o admin entender o impacto:
  - nome da categoria
  - se existem itens vinculados
  - aviso de que os itens vinculados tambem serao removidos
- O cancelamento da exclusao nao deve provocar mutacao nem limpeza prematura do estado da tela alem do necessario para fechar o dialogo e retornar o foco ao contexto original.

### 8. Interface Composition Strategy

- A tela administrativa sera composta por poucos blocos principais:
  - cabecalho da pagina com titulo, descricao curta e acao primaria
  - area de feedback para sucesso e erro operacional
  - formulario de criacao enxuto
  - listagem de categorias
  - dialogos leves de edicao e confirmacao de exclusao
- O desenho favorece poucos cliques e leitura escaneavel: acoes no contexto da linha e criacao visivel sem exigir navegacao paralela.
- O layout deve continuar funcional em mobile e desktop, com prioridade para clareza das acoes e do contexto de cada categoria.

### 9. Interface State Strategy

- **Loading list**: skeleton ou estado temporario coerente com a lista final.
- **Empty**: bloco amigavel com orientacao e CTA para criar a primeira categoria.
- **Create error**: erro localizado no formulario de criacao ou em alerta contextual sem apagar entrada valida.
- **Edit error**: erro contextual no fluxo de edicao, mantendo referencia visivel da categoria afetada.
- **Delete error**: erro claro apos tentativa frustrada de exclusao, mantendo a categoria na lista.
- **Delete confirmation**: dialogo/modal de confirmacao explicita antes da mutacao destrutiva.
- **Success**: feedback curto e claro apos criacao, edicao ou exclusao, sem duplicidade de mensagens concorrentes.
- **No-op edit**: estado tratado como nenhuma alteracao efetiva, sem exibir sucesso enganoso.

### 10. Public Menu Consistency Strategy

- A consistencia com o cardapio publico sera garantida por compartilhamento direto da mesma origem de dados.
- Apos qualquer mutacao bem-sucedida em categorias, o caminho administrativo e o caminho publico correspondente devem ser invalidados/recarregados para evitar UI obsoleta.
- Como categorias vazias nao aparecem no cardapio publico, a feature administrativa continua permitindo que elas existam e sejam geridas no admin; a diferenca de exibicao entre admin e publico e intencional e deve permanecer clara no plano.

### 11. Authentication and Authorization Boundary

- O acesso a `/admin/categories` depende da fronteira de autenticacao administrativa ja definida na Feature 002.
- Nenhuma regra nova de perfil ou permissao granular sera introduzida aqui.
- Os servicos de categoria assumem sessao administrativa valida no servidor antes de processar mutacoes.

### 12. Database Guardrails

- `categories.restaurant_id` deve permanecer indexado por ser foreign key e por participar das leituras administrativas e publicas.
- `menu_items.category_id` deve permanecer indexado para suportar delete cascade e consultas agregadas por categoria com bom desempenho.
- Para leituras administrativas ordenadas e filtradas por restaurante, o indice composto deve privilegiar a ordem de uso predominante: `restaurant_id` + ordenacao estavel.
- Restricoes e indices adicionados nesta feature devem ser aplicados por migration idempotente, sem usar sintaxe invalida de `add constraint if not exists`.

## Categories Flow

1. O admin autenticado acessa `/admin/categories`.
2. A rota carrega a lista server-side do restaurante autenticado, ordenada por `sort_order` e enriquecida com contexto minimo para operacao.
3. Se nao houver categorias, a tela entra em estado vazio com CTA primaria de criacao.
4. Ao criar:
   - o admin informa um nome
   - a mutacao valida vazio, espacos e duplicidade normalizada
   - em sucesso, a nova categoria entra ao final da lista e a tela recebe feedback positivo
5. Ao editar:
   - o admin inicia a acao na linha da categoria
   - a mutacao valida no-op, vazio, espacos e duplicidade normalizada
   - em sucesso, o nome e atualizado mantendo a ordem da lista
6. Ao excluir:
   - o admin abre a confirmacao
   - a UI informa o impacto sobre itens vinculados
   - ao confirmar, a categoria e seus itens vinculados sao removidos
   - em sucesso, a linha desaparece da lista e a tela mostra feedback claro
7. Em qualquer falha:
   - a interface deve refletir erro distinto do sucesso
   - a lista deve permanecer coerente
   - a acao deve permitir recuperacao simples sem recarregar o fluxo inteiro

## Data Design Summary

- A feature depende diretamente de tres entidades:
  - `restaurant` como dono logico da lista
  - `category` como entidade administrada
  - `menu_item` como dependente afetado pela exclusao
- O foco operacional desta feature esta em `category`, mas o comportamento de exclusao precisa considerar `menu_item` como dependente direto.
- A estrategia de unicidade e scoped por restaurante para manter compatibilidade com evolucao futura sem comprometer a simplicidade atual.

## Operational Decisions

- Runtime padrao: Node.js.
- Leituras internas da tela de categorias devem permanecer no servidor e sem Route Handler intermediario.
- Mutacoes internas devem usar Server Actions por serem interacoes do proprio frontend administrativo.
- O modelo deve continuar compatível com `proxy.ts` e com a sessao administrativa ja estabelecida.
- O plano assume restaurante unico operacional na v1, mas mantem `restaurant_id` como parte legitima da relacao de categorias por coerencia com o cardapio publico e futura evolucao.

## Complexity Tracking

Nenhuma violacao da constituicao identificada nesta fase.
