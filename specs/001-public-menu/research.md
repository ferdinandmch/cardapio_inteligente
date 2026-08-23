# Research: Cardapio Publico

## Decision 1: Use a dynamic public slug route

- **Decision**: adotar rota publica por `slug` do restaurante em vez de pagina fixa unica.
- **Rationale**: preserva simplicidade de uma unica pagina publica, atende o requisito de acesso por link direto e evita retrabalho na URL quando houver evolucao para mais restaurantes.
- **Alternatives considered**:
  - rota fixa unica como `/cardapio`: mais simples agora, mas exige mudanca de URL e de estrategia de resolucao quando o sistema evoluir
  - query string com identificador: menos legivel e pior para compartilhamento do link

## Decision 2: Read data directly in a Server Component

- **Decision**: fazer a leitura do cardapio no servidor, a partir do `page.tsx`, sem criar API interna dedicada para o frontend.
- **Rationale**: segue a recomendacao do Next.js para reads internos, evita round-trip extra, mantem acesso ao banco no servidor e simplifica o fluxo da v1.
- **Alternatives considered**:
  - Route Handler para o proprio frontend: adiciona manutencao e camada sem necessidade imediata
  - client-side fetch: piora loading inicial, aumenta waterfall e exporia mais detalhes no cliente

## Decision 3: Model restaurant as the aggregate root

- **Decision**: estruturar o dominio com `restaurant -> category -> menu_item`.
- **Rationale**: `restaurant` concentra identidade publica, estado geral do cardapio e canal de contato. Isso prepara a base para futura evolucao sem impor `restaurant_id` redundante em todas as tabelas agora.
- **Alternatives considered**:
  - comecar apenas por `category` e `menu_item`: simples demais para evolucao futura e sem lugar claro para `slug`, WhatsApp e status geral do cardapio
  - duplicar `restaurant_id` em `menu_item`: facilita alguns filtros, mas aumenta redundancia e vai contra a diretriz pragmatica da constituicao

## Decision 4: Distinguish empty, error, and temporary unavailability explicitly

- **Decision**: modelar estados da pagina separando `empty`, `temporarily_unavailable`, `error` e `not_found`.
- **Rationale**: a spec exige clareza desses estados, e cada um representa uma causa diferente com resposta de UI diferente.
- **Alternatives considered**:
  - tratar tudo como vazio: simplifica demais, mas cria ambiguidade para o cliente
  - tratar indisponibilidade como erro: conflita com a experiencia esperada e dificulta comunicacao clara

## Decision 5: Keep ordering explicit in the data model

- **Decision**: adicionar `sort_order` em `category` e `menu_item`.
- **Rationale**: a ordem da pagina e parte da experiencia. Ordenacao explicita evita depender de ordem de criacao e facilita manutencao futura na area admin.
- **Alternatives considered**:
  - ordenar apenas por nome: previsivel, mas limita controle editorial do restaurante
  - ordenar apenas por data de criacao: comportamento pouco intencional para cardapio

## Decision 6: Prepare schema for future RLS, but do not enable it in this feature

- **Decision**: manter a modelagem compativel com RLS futura, mas sem introduzir politicas nesta feature publica.
- **Rationale**: nao existe area autenticada nesta entrega e a feature e publica. Adicionar politicas agora aumentaria complexidade sem ganho funcional imediato.
- **Alternatives considered**:
  - ativar RLS agora em todas as tabelas: valido para fases autenticadas, mas prematuro na v1 publica
  - ignorar totalmente preparacao para isolamento futuro: economiza pouco agora e aumenta retrabalho depois

## Decision 7: Favor simple relational reads with targeted indexes

- **Decision**: usar leitura relacional com filtros previsiveis e indices compostos/parciais alinhados aos filtros da pagina publica.
- **Rationale**: as consultas da feature sao bem definidas e repetitivas. Um schema relacional simples com indices apropriados entrega boa performance sem introduzir views complexas ou busca especializada.
- **Alternatives considered**:
  - view materializada ou cache dedicado: desnecessario para a v1
  - consultas separadas por categoria e item: aumenta risco de N+1 e complica a pagina
