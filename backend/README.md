# API Server

## Overview
A containerizable Node.js & TypeScript API server exposing a PostgreSQL database with domain-based request whitelisting. Includes OpenAPI documentation, ESLint/Prettier linting, and Jest unit tests.

## Tech Stack
- **Runtime**: Node.js (LTS)
- **Framework**: Express + TypeScript
- **ORM**: Prisma (PostgreSQL)
- **Docs**: OpenAPI via `swagger-ui-express`
- **Linting**: ESLint + Prettier
- **Testing**: Jest + Supertest
- **Container**: Docker

## Prerequisites
- Docker
- Node.js & Yarn/NPM for local development

## Configuration
Create a `.env` file in project root:
```env
DATABASE_URL="postgresql://user:password@db:5432/mydb?schema=public"
PORT=4000
WHITELISTED_DOMAINS="example.com,api.myapp.com"
```

## Installation & Local Setup
```bash
# Install deps
yarn install

# Generate Prisma client & run migrations
npx prisma generate
npx prisma migrate dev --name init

# Start dev server
yarn dev
```

## Docker
**Build & Run**
```bash
docker-compose up --build
```
- **db**: PostgreSQL
- **app**: API server on `$PORT`
- **.env** is mounted into the `app` service

## Documentation
- Serve OpenAPI docs at `GET /docs`
- Define routes and schemas in `src/routes` and `src/openapi.yaml`

## Linting
```bash
# Check code style
yarn lint
# Auto-format
yarn format
```

## Testing
```bash
# Run unit & integration tests
yarn test
# Watch mode
yarn test:watch
```

## Whitelist Middleware
Requests are allowed only if `req.hostname` matches one of the `WHITELISTED_DOMAINS`. Implement in `src/middleware/domainWhitelist.ts`.

## Contributing
1. Fork & branch: `feat/your-feature`
2. Commit & lint: `yarn lint && yarn test`
3. Open a PR with description and passing CI checks.

## Deployment on Render

This project is deployed on [Render](https://render.com). Render is configured to automatically build and deploy the Docker containers whenever new commits are pushed to the `master` branch. Ensure your Dockerfile and environment variables (`DATABASE_URL`, `PORT`, `WHITELISTED_DOMAINS`) are up to date in the repository for seamless deployments.

```
