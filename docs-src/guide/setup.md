# Getting Started

Use Node.js 20 with nvm:

```bash
nvm install
nvm use
```

Run `nvm use` whenever you open a new shell before installing dependencies.
Install dependencies and start the dev server:

```bash
cd frontend
npm install
npm run dev
```

The site is served at `http://localhost:5173`.

### API Base URL

Set `VITE_API_BASE_URL` to prepend a base path to API requests. Leave it unset
to call the backend on the same origin.

## Testing

Install dependencies in both the frontend and backend before running the tests:

```bash
cd frontend && npm install
cd ../backend && npm install
cd ..
```

Run all linters and tests from the repository root:

```bash
npm test
```

`npm test` executes ESLint and unit tests across both projects.

### End-to-End Tests

Run the Playwright tests from the `frontend` directory:

```bash
cd frontend
npm run test:e2e
```

This command starts the dev server and verifies navigation between pages.

To lint without running tests:

```bash
npm run lint
```

## Deployment

Deployments are handled by Netlify. Pushing to `master` triggers the build and deploy workflow which runs `npm run build` and serves the generated `dist` directory.
For single page application routes to work when reloading or navigating directly to a URL, Netlify rewrites all requests to `index.html`. This repository provides a `_redirects` file and a `[[redirects]]` rule in `netlify.toml` for that purpose.
