# Quickstart: Login Admin

## Purpose

Validar manualmente, apos a implementacao, se a autenticacao administrativa atende a spec e o plano tecnico sem regressao nos estados principais de login, sessao e protecao de rotas.

## Validation Scenarios

### 1. Login com credenciais validas

- acessar `/admin/login` sem sessao ativa
- preencher email e senha validos
- enviar o formulario
- confirmar redirecionamento para `/admin` quando nao houver destino anterior

### 2. Retorno para rota protegida original

- acessar uma rota protegida como `/admin/cardapio` sem sessao
- confirmar redirecionamento para `/admin/login`
- concluir login com sucesso
- confirmar retorno para a rota protegida originalmente solicitada

### 3. Validacao de campo

- tentar enviar formulario com email invalido
- tentar enviar formulario sem senha
- confirmar mensagens contextuais por campo
- confirmar que o email digitado nao e perdido

### 4. Erro de autenticacao

- tentar login com senha incorreta
- confirmar mensagem clara e segura
- confirmar que o erro nao se confunde com validacao de campo

### 5. Falha temporaria

- simular indisponibilidade de rede ou falha transitória no envio
- confirmar mensagem distinta de credencial invalida
- confirmar possibilidade clara de nova tentativa

### 6. Usuario autenticado acessando login

- autenticar no admin
- acessar `/admin/login`
- confirmar redirecionamento automatico para `/admin` ou para a rota `next` valida recebida

### 7. Protecao de rota sem sessao

- acessar diretamente `/admin`
- acessar diretamente uma rota protegida mais profunda
- confirmar que nenhum conteudo administrativo aparece antes do redirecionamento para login

### 8. Logout

- autenticar no painel
- executar logout
- confirmar retorno ao estado nao autenticado
- tentar acessar novamente uma rota protegida e confirmar exigencia de novo login

### 9. Sessao expirada

- simular expiracao de sessao durante uso do admin
- acessar ou atualizar uma rota protegida
- confirmar redirecionamento para `/admin/login` com mensagem de sessao expirada

## Technical Checks

- a verificacao principal de sessao deve ocorrer no servidor
- a protecao do prefixo `/admin` deve acontecer antes da renderizacao do conteudo protegido
- login e logout nao devem depender de API REST interna dedicada para o proprio frontend
- o parametro `next` deve aceitar apenas destinos internos seguros
- estados de `field_validation`, `invalid_credentials`, `temporary_failure` e `session_expired` devem ser distintos na interface
