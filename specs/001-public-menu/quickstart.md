# Quickstart: Cardapio Publico

## Purpose

Validar manualmente, apos a implementacao, se a feature atende a spec e o plano tecnico sem regressao nos estados principais da interface.

## Validation Scenarios

### 1. Cardapio pronto para leitura

- acessar a rota publica com um `slug` valido
- confirmar exibicao do restaurante, categorias e itens em ordem estavel
- confirmar nome e preco visiveis em todos os itens

### 2. Item sem descricao

- confirmar que o card nao deixa lacuna visual quando a descricao estiver ausente

### 3. Item sem imagem

- confirmar que o card continua alinhado e legivel quando a imagem estiver ausente

### 4. Item indisponivel

- confirmar que o item continua visivel, mas claramente marcado como indisponivel

### 5. Estado vazio

- usar um restaurante publicado sem itens ativos visiveis
- confirmar mensagem amigavel e CTA de WhatsApp visivel

### 6. Estado de indisponibilidade temporaria

- usar um restaurante ativo com `menu_status = temporarily_unavailable`
- confirmar mensagem distinta de vazio e de erro
- confirmar CTA de WhatsApp visivel

### 7. Estado nao encontrado

- acessar um `slug` inexistente
- confirmar pagina de nao encontrado

### 8. Estado de erro

- simular falha inesperada de leitura
- confirmar mensagem amigavel sem detalhes tecnicos
- confirmar CTA de WhatsApp visivel

### 9. Lista longa

- validar rolagem vertical simples e CTA de contato facil de localizar em pagina longa

## Technical Checks

- a leitura principal da pagina deve acontecer server-side
- nao deve existir chamada extra obrigatoria do cliente para montar o cardapio inicial
- categorias vazias nao devem ser renderizadas
- a ordenacao deve obedecer `sort_order` com desempate estavel por nome
- o payload final da UI deve distinguir `ready`, `empty`, `temporarily_unavailable`, `not_found` e `error`
