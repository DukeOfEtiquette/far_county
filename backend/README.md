# API Server v0.0.4

## Overview

A containerizable Node.js & TypeScript API server exposing a PostgreSQL database with domain-based request whitelisting. Includes OpenAPI documentation, ESLint/Prettier linting, and Jest unit tests.

## Tech Stack

- **Runtime**: Node.js (LTS)
- **Framework**: Express + TypeScript
- **ORM**: Prisma (PostgreSQL)
- **Docs**: OpenAPI via `swagger-ui-express`
- **Security**: Helmet
- **CORS**: cors
- **Linting**: ESLint + Prettier
- **Testing**: Jest + Supertest
- **Container**: Docker

## Prerequisites

- Docker
- Use Node.js 20 with [nvm](https://github.com/nvm-sh/nvm). The `.nvmrc` file pins this version so running `nvm use` automatically selects the correct Node.
- Yarn or npm for local development

## Configuration

Copy `.env.example` to `.env` in project root:

```env
POSTGRES_USER=user
POSTGRES_PASSWORD=password
POSTGRES_DB=mydb
DATABASE_URL="postgresql://user:password@db:5432/mydb?schema=public"
PORT=4000
WHITELISTED_DOMAINS="example.com,api.myapp.com"
```

## Installation & Local Setup

```bash
# Run `nvm use` to read `.nvmrc` before installing deps
# Install deps
npm install

# Generate Prisma client and apply migrations
npx prisma generate
npx prisma migrate deploy
# Populate the database with seed data
npx prisma db seed

# Start dev server
npm run dev
```

Use `npx prisma migrate dev` during development to create new migrations.

## Docker

**Build & Run**

```bash
docker-compose up --build
```

- **db**: PostgreSQL
- **app**: API server on `$PORT`
- **env_file**: both services load variables from `.env`
- **WHITELISTED_DOMAINS**: passed to the `app` container to restrict allowed hostnames

## Documentation

- Swagger UI is available at `http://localhost:4000/docs` when the server is running.
- The default `.env.example` now includes `localhost` in `WHITELISTED_DOMAINS` so the docs are accessible without custom headers.
- Define routes and schemas in `src/routes` and `src/openapi.yaml`
- The `info.version` field in `src/openapi.yaml` matches the version in
  `package.json`. Run `npm run check-version` (see `scripts/check-version.js`) to
  verify all sources stay in sync.

## Linting

Format and lint the codebase using Prettier:

```bash
# Check code style
npm run lint
# Auto-format with Prettier
npm run format
```

## Testing

```bash
# Install dependencies if you haven't already
npm install
# Run unit & integration tests
npm test
# Watch mode
npm run test:watch
```

## Example API Usage

Use `curl` to check the server and exercise the CRUD routes. When using the
provided `docker-compose` setup, add the `Host` header because
`WHITELISTED_DOMAINS` defaults to `example.com`.

```bash
# Health check
curl -v http://localhost:4000/health -H "Host: example.com"

# List all items
curl -v http://localhost:4000/items -H "Host: example.com"

# Create an item
curl -v -X POST http://localhost:4000/items \
  -H "Content-Type: application/json" \
  -H "Host: example.com" \
  -d '{"name": "Example Item"}'

# Retrieve a single item by id
curl -v http://localhost:4000/items/<id> -H "Host: example.com"

# Update an item
curl -v -X PUT http://localhost:4000/items/<id> \
  -H "Content-Type: application/json" \
  -H "Host: example.com" \
  -d '{"name": "Updated Name"}'

# Delete an item
curl -v -X DELETE http://localhost:4000/items/<id> -H "Host: example.com"
```

If running via `docker-compose`, the default `WHITELISTED_DOMAINS` is
`example.com`. Include `-H "Host: example.com"` in the commands above or add
`localhost` to the whitelist.

## Whitelist Middleware

Requests are allowed only if the request hostname matches one of the
`WHITELISTED_DOMAINS`. The middleware first checks the `X-Forwarded-Host`
header—commonly set by reverse proxies—and falls back to `req.hostname` if that
header is missing. Implemented in `src/middleware/domainWhitelist.ts`.

## Contributing

1. Fork & branch: `feat/your-feature`
2. Commit & lint: `npm run lint && npm test`
3. Open a PR with description and passing CI checks.

## Deployment on Render

This project is deployed on [Render](https://render.com). Render is configured to automatically build and deploy the Docker containers whenever new commits are pushed to the `master` branch. Ensure your Dockerfile and environment variables (`DATABASE_URL`, `PORT`, `WHITELISTED_DOMAINS`) are up to date in the repository for seamless deployments.

## License

This project is licensed under the [ISC License](../LICENSE).
