# Sistema de Biblioteca

**Aluno:** Handson Francisco Marques da Silva
**Disciplina:** Programação Web II — IFMA Campus Coelho Neto (Trabalho Final 2026.2)

Sistema web para controle de uma biblioteca. O administrador cadastra livros, autores e categorias. Os usuários consultam o acervo, pegam livros emprestados 

## Tecnologias

- **Back-end:** Node.js, Express 5, Sequelize (ORM), JWT (jsonwebtoken), bcryptjs, dotenv, cors
- **Front-end:** HTML, CSS e JavaScript puro (fetch), servido com http-server
- **Banco de dados:** MariaDB

## Pré-requisitos

- Node.js 18 ou mais novo
- MariaDB (ou MySQL) instalado e rodando, com um usuário que possa criar bancos

## Como executar

1. Clonar o repositório:

```
git clone <link-do-repositorio>
cd <pasta-do-repositorio>
```

2. Back-end — instalar dependências e configurar o `.env`:

```
cd backend
npm install
cp .env.example .env
```

Abra o `backend/.env` e coloque a senha do seu MariaDB em `DB_PASSWORD` e um texto grande em `JWT_SECRET`.

3. Criar o banco, as tabelas e os dados de exemplo (o seed apaga as tabelas que já existirem):

```
npm run seed
```

4. Iniciar o back-end:

```
npm start
```

5. Em outro terminal, iniciar o front-end:

```
cd frontend
npm install
npm start
```

## Endereços

- API: http://localhost:3000
- Front-end: http://localhost:5173

## Usuários de teste (criados pelo seed)

| E-mail | Senha | Perfil |
|---|---|---|
| admin@biblioteca.com | admin123 | admin |
| aluno@biblioteca.com | aluno123 | usuario |

Quem se cadastra pela tela de cadastro sempre entra com o perfil `usuario`.

## Perfis

- **admin:** cria, edita e exclui livros, autores e categorias; vê todos os empréstimos.
- **usuario:** consulta livros, autores e categorias; pega livros emprestados; vê e devolve apenas os próprios empréstimos.

## Principais rotas da API

| Método | Caminho | Exige login | Perfil |
|---|---|---|---|
| POST | /auth/cadastro | não | — |
| POST | /auth/login | não | — |
| POST | /auth/logout | sim | qualquer |
| GET | /auth/eu | sim | qualquer |
| GET | /categorias, /categorias/:id | sim | qualquer |
| POST | /categorias | sim | admin |
| PUT | /categorias/:id | sim | admin |
| DELETE | /categorias/:id | sim | admin |
| GET | /autores, /autores/:id | sim | qualquer |
| POST | /autores | sim | admin |
| PUT | /autores/:id | sim | admin |
| DELETE | /autores/:id | sim | admin |
| GET | /livros, /livros/:id | sim | qualquer |
| POST | /livros | sim | admin |
| PUT | /livros/:id | sim | admin |
| DELETE | /livros/:id | sim | admin |
| GET | /emprestimos | sim | admin vê todos, usuario vê os seus |
| POST | /emprestimos | sim | qualquer |
| PUT | /emprestimos/:id/devolver | sim | admin ou dono do empréstimo |

As rotas protegidas esperam o cabeçalho `Authorization: Bearer <token>`, obtido no login.

## DER

![DER do sistema](docs/der.png)

Relacionamentos 1:N: categorias-livros, usuarios-emprestimos e livros-emprestimos. Relacionamento N:N: livros-autores, pela tabela associativa `livro_autor`.

## Estrutura

```
backend/   API (src/routes, controllers, models, middlewares) e database/seed.js
frontend/  telas HTML, css/ e js/
docs/      DER (der.png e der.dbml)
```
