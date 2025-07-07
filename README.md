# Far County Character Manager v0.0.4

This repository now hosts two projects:

Comprehensive project documentation lives in `docs-src` and can be generated with `npm run build:docs`. The static site will be created in `docs/`.

- **frontend/** – the React/TypeScript web application.
- **backend/** – a Node.js API server.
- **docs-src/** – documentation site built with VitePress.

Visit [far-county.netlify.app](https://far-county.netlify.app) for the live app and [far-county-docs.netlify.app](https://far-county-docs.netlify.app) for the docs.

Run `nvm use` to activate the Node version defined in `.nvmrc` before installing dependencies in any project.


The **backend** exposes a REST API for persisting data.

## Backend Setup

From the `backend` directory copy `.env.example` to `.env`, deploy the
database schema with `npx prisma migrate deploy`, and start the server:

```bash
cd backend
npm install
cp .env.example .env
npx prisma migrate deploy
npm run dev
```

See [backend/README.md](backend/README.md) for full instructions. The frontend
can then send HTTP requests to store or load characters.

### API Base URL

The frontend uses the `VITE_API_BASE_URL` environment variable to prefix all API
requests. Copy `frontend/.env.example` to `frontend/.env` and set
`VITE_API_BASE_URL` if the API runs on a different origin. Leave it unset to send
requests to the same origin as the site.

Run the development server with a custom API location like so:

```bash
cd frontend
npm install
cp .env.example .env # optional
VITE_API_BASE_URL=http://localhost:4000 npm run dev
```


## Features

- Create new characters following the basic rules from _Far County_.
- Track character skills and automatically calculate HP, Guard, and Dodge.
- Mark successes and failures for each skill and improve them according to the rules.
- Maintain multiple characters and switch between them.

## Testing

Install dependencies in both projects and run the linter and test suites from the repository root:

```bash
cd frontend && npm install
cd ../backend && npm install
cd ..
```

Then execute the tests:

```bash
npm test
```

`npm test` runs ESLint and unit tests across `frontend` and `backend`.
It is equivalent to running `npm run lint && npm test` inside `frontend` and then inside `backend`.
Run just the linters without tests:

```bash
npm run lint
```

This executes `npm --prefix frontend run lint && npm --prefix backend run lint && npm run lint:scripts`.
The equivalent commands are:

```bash
cd frontend && npm run lint && npm test
cd ../backend && npm run lint && npm test
```

Version checks run automatically during `npm test`, or you can manually run:

```bash
npm run check-version
```

Use the bump script to update every version string at once:

```bash
node scripts/bump-version.js 1.2.3
```

## Versioning

The helper scripts in `scripts/` synchronize version numbers across the
frontend, backend and documentation. Verify that all files share the same
version:

```bash
npm run check-version
```

To update every version string at once, run:

```bash
node scripts/bump-version.js <newVersion>
```

## Formatting

Run Prettier across both the frontend and backend projects:

```bash
npm run format
```

This executes `npm --prefix frontend run format` and `npm --prefix backend run format`.



## Continuous Integration

All pull requests run the test suite via GitHub Actions. Tests must pass before changes can be merged.

## Netlify Deployment

Deployments are handled by Netlify. The workflow builds and deploys whenever changes are pushed to `master`. Netlify runs `npm run build` and serves the `dist` directory.

## License

Licensed under the [ISC License](LICENSE).
