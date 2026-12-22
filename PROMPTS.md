# PROMPTS.md — uso de IA no trabalho

Ferramenta usada em todo o projeto: **Claude Code**
Aluno: Handson Francisco Marques da Silva


## Prompt 1 — Middleware de autenticação

- Ferramenta: Claude
- Arquivo(s) afetado(s): backend/src/middlewares/auth.js

**Prompt:**

> Crie dois middlewares Express para minha API com JWT. O primeiro lê o cabeçalho Authorization: Bearer <token>, valida o token com o JWT_SECRET do .env, guarda os dados do usuário em req.usuario e devolve 401 em português se o token faltar ou for inválido. O segundo só deixa passar quem tem perfil admin e devolve 403 caso contrário.

**Para que serviu:**
Gerar o middleware que lê o token JWT do cabeçalho `Authorization: Bearer <token>`, valida com `JWT_SECRET` e devolve 401 se faltar ou for inválido (`autenticar`), e a verificação de perfil que devolve 403 para quem não é admin (`soAdmin`).

## Prompt 2 — Leitura do projeto
s
- Ferramenta: Claude Code
- Arquivo(s) afetado(s): nenhum (só leitura)

**Prompt:**
> leia todo o projeto

**O que aproveitei / alterei:**
Usei o resumo da estrutura, das rotas e das regras de negócio do back-end, e a lista de pontos de atenção (checagem de disponibilidade sem transação, ano 0 tratado como vazio).

## Prompt 3 — Análise do enunciado

- Ferramenta: Claude Code
- Arquivo(s) afetado(s): nenhum (só leitura)

**Prompt:**
> leia os detalhes do trabalho e o que já fiz ate aqui veja o que esta faltando fazer do pdf e me ajude a terminar o trabalho me explicando cada passo

**O que aproveitei / alterei:**
Usei a comparação entre o enunciado e o que já existia, que mostrou o que faltava: front-end, DER em imagem, README e PROMPTS.md.

## Prompt 4 — Criação do que faltava (front-end, DER, README e PROMPTS)

- Ferramenta: Claude Code
- Arquivo(s) afetado(s): frontend/ (package.json, index.html, cadastro.html, livros.html, autores.html, categorias.html, emprestimos.html, css/estilo.css, js/*.js), docs/der.png, README.md, PROMPTS.md

**Prompt:**
> sim e crie tudo que pedi no trabalho

**O que aproveitei / alterei:**
Usei o front-end em HTML, CSS e JavaScript puro (login, cadastro, CRUD de livros, autores e categorias, empréstimos, token enviado nas requisições, menus por perfil), a imagem do DER gerada a partir do modelo e os textos do README e deste arquivo.
