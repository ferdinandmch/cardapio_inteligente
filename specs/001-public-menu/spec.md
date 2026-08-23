# Feature Specification: Cardapio Publico

**Feature Branch**: `001-public-menu`  
**Created**: 2026-03-21  
**Status**: Draft  
**Input**: User description: "Pagina publica de cardapio para um unico restaurante, acessivel por link direto, com foco em navegacao simples, rapida e otimizada para mobile."

## User Scenarios & Testing

### User Story 1 - Explorar o cardapio com rapidez (Priority: P1)

Como cliente do restaurante, quero abrir o cardapio por um link direto e entender rapidamente o que esta disponivel para decidir o que pedir sem friccao.

**Why this priority**: Esta e a jornada principal da feature. Sem isso, o cardapio nao cumpre seu papel central.

**Independent Test**: Pode ser testada de forma independente ao abrir a pagina em um celular e validar se categorias e itens sao compreendidos com rolagem simples e leitura rapida.

**Acceptance Scenarios**:

1. **Given** que o cardapio possui categorias com itens, **When** o cliente acessa a pagina, **Then** ele visualiza as categorias em sequencia vertical e os itens organizados abaixo de cada uma.
2. **Given** que um item possui nome e preco, **When** o item e exibido, **Then** essas informacoes permanecem visiveis sem depender de interacao adicional.
3. **Given** que um item possui descricao e imagem, **When** o item e exibido, **Then** essas informacoes complementam a leitura sem competir visualmente com nome e preco.
4. **Given** que a pagina ainda esta carregando, **When** o cliente acessa o cardapio, **Then** ele visualiza um estado de carregamento claro, temporario e coerente com a estrutura da pagina.

---

### User Story 2 - Entender disponibilidade sem duvida (Priority: P2)

Como cliente, quero identificar de forma imediata quando um item nao esta disponivel para evitar expectativa errada e perda de tempo.

**Why this priority**: Disponibilidade afeta decisao de compra e confianca. A interface precisa eliminar ambiguidade.

**Independent Test**: Pode ser testada exibindo itens disponiveis e indisponiveis na mesma categoria e verificando se a diferenca e percebida com rapidez no mobile.

**Acceptance Scenarios**:

1. **Given** que um item esta indisponivel, **When** o cliente visualiza a lista, **Then** o item e identificado de forma clara e nao e confundido com itens disponiveis.
2. **Given** que todos os itens de uma categoria estao indisponiveis, **When** a categoria e exibida, **Then** o cliente entende esse estado sem interpretar como falha de carregamento.
3. **Given** que o cardapio esta temporariamente indisponivel, **When** o cliente acessa a pagina, **Then** ele visualiza uma mensagem amigavel explicando a indisponibilidade.

---

### User Story 3 - Entrar em contato sem procurar demais (Priority: P3)

Como cliente, quero encontrar rapidamente a opcao de contato via WhatsApp para tirar duvidas ou seguir para atendimento sem ter de procurar pela pagina.

**Why this priority**: O contato e uma acao secundaria importante, especialmente quando o cliente precisa confirmar detalhes antes de pedir.

**Independent Test**: Pode ser testada abrindo a pagina em diferentes alturas de tela e validando se a acao de WhatsApp continua facil de localizar e acionar.

**Acceptance Scenarios**:

1. **Given** que o cliente esta no topo da pagina, **When** ele procura uma forma de contato, **Then** a acao de WhatsApp e facilmente identificavel.
2. **Given** que o cliente esta navegando por uma lista longa, **When** ele decide entrar em contato, **Then** a acao de WhatsApp continua acessivel sem exigir busca excessiva.
3. **Given** que ocorre um erro ao carregar o cardapio, **When** a pagina exibe o estado de erro, **Then** a opcao de WhatsApp continua disponivel como alternativa de contato.

### Edge Cases

- Categoria sem itens nao deve ser exibida.
- Item sem imagem deve manter alinhamento, hierarquia visual e densidade consistentes.
- Item sem descricao nao deve gerar espacos vazios nem quebrar o ritmo da leitura.
- Nomes, descricoes e categorias longas devem permanecer legiveis sem sobrepor elementos ou comprometer a navegacao.
- Grande volume de categorias ou itens deve continuar navegavel por rolagem vertical simples no mobile.
- Cardapio vazio deve exibir mensagem amigavel, explicar que nao ha itens disponiveis no momento e manter a pagina funcional.
- Falha de carregamento deve exibir mensagem clara, sem termos tecnicos, com orientacao objetiva para tentar novamente ou entrar em contato.
- Estado de indisponibilidade temporaria do cardapio nao deve ser confundido com pagina vazia ou erro.
- Ausencia simultanea de imagem e descricao em um item nao deve degradar a clareza do bloco de informacoes.

## Requirements

### Functional Requirements

- **FR-001**: A pagina MUST ser publica e acessivel por link direto, sem exigir passos adicionais para visualizar o cardapio.
- **FR-002**: A experiencia MUST priorizar navegacao mobile-first com rolagem vertical simples e leitura confortavel em telas pequenas.
- **FR-003**: A pagina MUST exibir apenas categorias que possuam ao menos um item visivel no cardapio.
- **FR-004**: A pagina MUST apresentar os itens agrupados por categoria, mantendo uma ordem visual clara entre secoes e conteudo.
- **FR-005**: Cada item MUST exibir nome e preco como informacoes principais e sempre visiveis.
- **FR-006**: A descricao do item MUST ser exibida apenas quando existir, sem criar lacunas visuais quando estiver ausente.
- **FR-007**: A imagem do item MUST ser exibida apenas quando existir, sem quebrar o layout quando estiver ausente.
- **FR-008**: Itens indisponiveis MUST ser identificados de maneira clara, consistente e imediatamente compreensivel.
- **FR-009**: A interface MUST diferenciar claramente os estados de carregamento, vazio, erro e indisponibilidade temporaria.
- **FR-010**: O estado de carregamento MUST indicar que o conteudo esta sendo preparado sem parecer travamento ou pagina quebrada.
- **FR-011**: O estado vazio MUST informar de forma amigavel que nao ha itens disponiveis no momento.
- **FR-012**: O estado de erro MUST comunicar que houve uma falha ao exibir o cardapio e orientar o cliente com proximo passo simples.
- **FR-013**: O estado de indisponibilidade temporaria MUST explicar que o cardapio nao esta disponivel naquele momento, diferenciando-se de erro e de cardapio vazio.
- **FR-014**: A acao de contato via WhatsApp MUST permanecer visivel e facil de acessar ao longo da jornada.
- **FR-015**: A organizacao visual MUST destacar primeiro o que ajuda a decisao do cliente: categoria, nome do item, preco, disponibilidade e, por ultimo, informacoes complementares.
- **FR-016**: A interface MUST permanecer legivel, coerente e utilizavel com textos curtos, medios ou longos.

### Key Entities

- **Cardapio Publico**: Conjunto de categorias e itens visiveis ao cliente em uma unica pagina.
- **Categoria**: Agrupador visual de itens do cardapio com titulo proprio.
- **Item do Cardapio**: Entrada exibida ao cliente com nome, preco e, quando houver, descricao, imagem e indicacao de disponibilidade.
- **Acao de Contato**: Atalho visivel para iniciar contato pelo WhatsApp a partir da pagina do cardapio.

## Success Criteria

### Measurable Outcomes

- **SC-001**: Em teste de uso mobile, o cliente consegue identificar uma categoria e localizar um item em ate 10 segundos apos abrir a pagina.
- **SC-002**: Em teste de uso mobile, ao menos 90% dos clientes conseguem distinguir corretamente um item disponivel de um indisponivel na primeira tentativa.
- **SC-003**: Em teste de leitura, ao menos 90% dos clientes conseguem identificar nome e preco de um item sem tocar ou expandir elementos.
- **SC-004**: Em cenarios de carregamento, vazio, erro e indisponibilidade, o cliente consegue entender o estado atual da pagina sem depender de explicacao externa.
- **SC-005**: Em uma lista longa, o cliente consegue localizar a acao de WhatsApp em ate 5 segundos quando decide entrar em contato.

## Assumptions

- A feature cobre um unico restaurante e uma unica pagina publica de cardapio.
- O objetivo da pagina e consulta e contato, nao conclusao de pedido.
- A experiencia deve permanecer simples e enxuta, sem elementos que desviem da leitura do cardapio.
