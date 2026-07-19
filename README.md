# NestJS API

Backend base em NestJS, TypeScript, Prisma e PostgreSQL, organizado com Clean Architecture para servir como ponto de partida de APIs escaláveis.

## Stack

- NestJS 11
- TypeScript
- Prisma ORM 7
- PostgreSQL
- JWT Authentication com refresh token
- bcrypt para hash de senha
- class-validator e class-transformer
- Swagger
- Jest e Supertest
- Docker e docker-compose

## Arquitetura

```text
src
├── common
│   ├── config
│   ├── decorators
│   ├── filters
│   ├── interceptors
│   └── logger
├── database
└── modules
    ├── auth
    │   ├── application
    │   ├── domain
    │   ├── infrastructure
    │   └── presentation
    ├── health
    └── users
        ├── application
        ├── domain
        ├── infrastructure
        └── presentation
```

Cada módulo separa regras de domínio, casos de uso/serviços de aplicação, detalhes de infraestrutura e camada HTTP. Repositórios são expostos por contratos no domínio e implementados com Prisma na infraestrutura.

## Setup

```bash
npm install
cp .env.example .env
docker compose up -d
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
npm run start:dev
```

Swagger fica disponível em:

```text
http://localhost:3000/docs
```

## Endpoints

- `POST /v1/auth/register`
- `POST /v1/auth/login`
- `POST /v1/auth/refresh`
- `POST /v1/auth/logout`
- `GET /v1/users/me`
- `GET /v1/users`
- `GET /v1/users/:id`
- `POST /v1/users`
- `GET /v1/health`

O seed cria um usuário administrador:

```text
email: admin@example.com
password: Admin@123456
```

## Scripts

```bash
npm run start:dev
npm run build
npm run lint
npm test
npm run test:e2e
npm run prisma:migrate
npm run prisma:deploy
npm run prisma:seed
```

## Docker

```bash
docker compose up -d
docker build -t nestjs-api .
```

## Qualidade

A aplicação possui:

- `ValidationPipe` global com whitelist e transformação
- filtro global de exceções
- interceptor global de resposta
- logger centralizado
- CORS habilitado
- versionamento URI em `/v1`
- autenticação JWT e refresh token
- guards de autenticação e RBAC
- DTOs separados da camada de domínio
- mapeamento explícito entre Prisma e entidades
- migration inicial e seed
