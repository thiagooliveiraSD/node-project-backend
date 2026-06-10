# 👨‍💻 Autor
Desenvolvido por Thiago Souza De Oliveira.

# 🚀 Backend - User Management API

Backend desenvolvido com **Node.js**, utilizando **Fastify**, **PostgreSQL** e autenticação com **JWT**.

Este projeto implementa um CRUD completo de usuários com autenticação e proteção de rotas.

---

## 📌 Tecnologias utilizadas

- Node.js
- Fastify
- PostgreSQL
- JWT (jsonwebtoken)
- bcrypt
- dotenv

---

## 📦 Funcionalidades

✅ Registro de usuário  
✅ Login com geração de token JWT  
✅ CRUD completo de usuários  
✅ Proteção de rotas com middleware  
✅ Logs de sistema e acesso  
✅ Estrutura organizada por camadas (controllers, models, routes)

---

## 🔐 Autenticação

A autenticação é feita via **JWT (JSON Web Token)**.

Após o login, o token deve ser enviado no header das requisições:

Rotas protegidas:
- `/users`

---

## ⚙️ Pré-requisitos

- Node.js (versão LTS)
- npm (versão LTS)
- PostgreSQL

---

## ✅ Script de criação completo

Execute o script abaixo no PostgreSQL para criar todas as tabelas do sistema:

```sql
-- ================================
-- TABELA: usuario
-- ================================
CREATE TABLE public.usuario (
  id SERIAL PRIMARY KEY,
  nome VARCHAR(200),
  email VARCHAR(200) UNIQUE,
  senha VARCHAR(500)
);

-- ================================
-- TABELA: log_acesso
-- ================================
CREATE TABLE public.log_acesso (
  id SERIAL PRIMARY KEY,
  usuario VARCHAR(200),
  data TIMESTAMP DEFAULT NOW()
);

-- ================================
-- TABELA: log_processamento
-- ================================
CREATE TABLE public.log_processamento (
  id SERIAL PRIMARY KEY,
  rota VARCHAR(500),
  mensagem VARCHAR(500),
  status INT,
  metodo VARCHAR(50),
  data TIMESTAMP DEFAULT NOW()
);

```
## 🛠️ Instalação

Clone o repositório utilizando uma das opções abaixo:

**Via SSH:**

git clone git@github.com:thiagooliveiraSD/node-project-backend.git

**Via HTTPS:**

git clone https://github.com/thiagooliveiraSD/node-project-backend

## ⚙️ Configuração (.env)

Crie um arquivo `.env` na raiz do projeto:

``=env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=sua_senha
DB_NAME=postgres
PORT=3333
SECRET=sua_chave_secreta_jwt

## ▶️ Executando o projeto

- npm run start
- Servidor disponível em: http://localhost:3333