# Quickstart: Gerenciamento de Categorias

## Goal

Validar manualmente a feature administrativa de categorias com foco em leitura, criacao, edicao, exclusao e consistencia com o cardapio publico.

## Preconditions

- admin autenticado e com acesso a `/admin/categories`
- existe um restaurante operacional associado ao contexto do admin
- o cardapio publico do restaurante pode ser aberto para confirmacao visual do reflexo das alteracoes

## Scenario 1: List Existing Categories

1. Acesse `/admin/categories`.
2. Confirme que a tela carrega sem ambiguidade.
3. Verifique se todas as categorias aparecem em ordem de adicao.
4. Confirme que cada linha permite identificar nome e acoes principais rapidamente.

## Scenario 2: Empty State

1. Acesse a tela em um contexto sem categorias cadastradas.
2. Confirme exibicao de estado vazio amigavel.
3. Verifique se a acao para criar a primeira categoria esta clara.

## Scenario 3: Create Category

1. Informe um nome valido.
2. Confirme a criacao.
3. Verifique feedback de sucesso.
4. Confirme que a categoria aparece ao final da lista.
5. Abra o cardapio publico correspondente e confirme que a estrutura refletiu conforme esperado.

## Scenario 4: Validation Errors on Create

1. Tente criar com nome vazio.
2. Tente criar com apenas espacos.
3. Tente criar com nome duplicado em relacao a outra categoria existente.
4. Confirme que cada bloqueio e comunicado de forma clara e sem mensagens contraditorias.

## Scenario 5: Edit Category

1. Escolha uma categoria existente.
2. Edite para um novo nome valido.
3. Confirme sucesso.
4. Verifique que a ordem da lista nao mudou.
5. Abra o cardapio publico correspondente e confirme o novo nome.

## Scenario 6: No-op Edit

1. Abra a edicao de uma categoria.
2. Tente salvar sem alterar efetivamente o nome.
3. Confirme que a interface nao apresenta sucesso enganoso.

## Scenario 7: Delete Confirmation

1. Solicite excluir uma categoria com itens vinculados.
2. Confirme que o dialogo explica claramente o impacto sobre os itens.
3. Cancele a exclusao.
4. Verifique que nada foi removido.

## Scenario 8: Delete Success

1. Solicite excluir uma categoria.
2. Confirme a acao.
3. Verifique feedback de sucesso.
4. Confirme que a categoria some da lista.
5. Confirme no cardapio publico que a categoria e os itens vinculados nao aparecem mais.

## Scenario 9: Delete Category Without Items

1. Exclua uma categoria sem itens vinculados.
2. Confirme que a operacao continua simples e coerente.

## Scenario 10: Error Recovery

1. Force ou simule uma falha de criacao, edicao e exclusao.
2. Confirme que cada erro aparece no contexto correto.
3. Verifique que a tela continua estavel e permite nova tentativa.

## Acceptance Focus

- o admin entende rapidamente o estado atual da tela
- a criacao e a edicao exigem poucos cliques
- a exclusao destrutiva nao surpreende o usuario
- nomes duplicados e entradas invalidas sao bloqueados com clareza
- o cardapio publico permanece consistente com as alteracoes aprovadas no admin
