# API de Usuários - NestJS

API REST desenvolvida com [NestJS](https://nestjs.com/) para gerenciamento de usuários.

## 📋 Sobre o Projeto

Este projeto é uma API RESTful construída com NestJS e TypeScript que implementa operações CRUD básicas para gerenciamento de usuários. O projeto utiliza as melhores práticas do framework NestJS, incluindo módulos, controladores, serviços e DTOs.

## 🚀 Tecnologias

- **NestJS** - Framework progressivo para Node.js
- **TypeScript** - Linguagem de programação
- **Jest** - Framework de testes
- **ESLint** - Linter para código
- **Prettier** - Formatador de código

## 📁 Estrutura do Projeto

```
src/
├── users/
│   ├── dto/
│   │   └── create-user.dto.ts    # DTO para criação de usuário
│   ├── users.controller.ts       # Controlador de rotas
│   ├── users.service.ts          # Lógica de negócios
│   ├── users.module.ts           # Módulo de usuários
│   └── *.spec.ts                 # Testes unitários
├── app.module.ts                 # Módulo principal
├── app.controller.ts             # Controlador principal
├── app.service.ts                # Serviço principal
└── main.ts                       # Arquivo de entrada
```

## 🔧 Instalação

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre na pasta do projeto
cd aula-javascript-seed

# Instale as dependências
npm install
```

## ▶️ Executando o Projeto

```bash
# Modo desenvolvimento
npm run start

# Modo desenvolvimento com watch
npm run start:dev

# Modo debug
npm run start:debug

# Modo produção
npm run start:prod
```

A aplicação estará disponível em `http://localhost:3000`

## 🔌 Endpoints da API

### Usuários

#### Listar todos os usuários
```http
GET /users
```

**Resposta:**
```json
[
  {
    "id": 1,
    "nome": "Jonas",
    "idade": 22
  },
  {
    "id": 2,
    "nome": "Ana",
    "idade": 25
  }
]
```

#### Criar novo usuário
```http
POST /users
Content-Type: application/json

{
  "nome": "João",
  "idade": 30
}
```

**Resposta:**
```json
{
  "id": 3,
  "nome": "João",
  "idade": 30
}
```

### Rota Principal

#### Hello World
```http
GET /
```

**Resposta:**
```
Hello World!
```

## 🧪 Testes

```bash
# Testes unitários
npm run test

# Testes em modo watch
npm run test:watch

# Testes com cobertura
npm run test:cov

# Testes e2e
npm run test:e2e
```

## 🎨 Formatação e Linting

```bash
# Formatar código
npm run format

# Executar linter
npm run lint
```

## 📦 Build

```bash
# Compilar o projeto
npm run build
```

Os arquivos compilados estarão na pasta `dist/`

## 🌐 CORS

O CORS está habilitado por padrão para permitir requisições de qualquer origem.

