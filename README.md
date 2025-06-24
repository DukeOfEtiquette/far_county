# Far County Character Manager v0.0.3

This repository now hosts two projects:

Comprehensive project documentation can be generated with `npm run build:docs`. The static site will be created in `docs/`.

- **frontend/** – the React/TypeScript web application.
- **backend/** – a Node.js API server.

The **backend** exposes a REST API for persisting data. Start it by following
`backend/README.md` and the frontend can send HTTP requests to store or load
characters.

The sections below describe working with the front-end.

## Features

- Create new characters following the basic rules from _Far County_.
- Track character skills and automatically calculate HP, Guard, and Dodge.
- Mark successes and failures for each skill and improve them according to the rules.
- Maintain multiple characters and switch between them.

## Development

Use Node.js 20 with [nvm](https://github.com/nvm-sh/nvm). The `.nvmrc`
file pins this version so running `nvm use` automatically selects the
correct Node:

```bash
nvm install
nvm use
cd frontend
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

## Testing

Run the linter and test suites for both projects from the repository root:

```bash
npm test
```

This executes `npm run lint && npm test` inside `frontend` and then in `backend`.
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

## Formatting

Run Prettier across both the frontend and backend projects:

```bash
npm run format
```

This executes `npm --prefix frontend run format` and `npm --prefix backend run format`.

## Docker Setup

Use the provided script inside `frontend/`:

```bash
./frontend/setup.sh
```

Build an image with the `frontend/Dockerfile`:

```bash
docker build -t farcounty frontend
docker run -p 4173:4173 farcounty
```

After the container starts, visit `http://localhost:4173`.

## Rules

The `frontend/public/pdfs` directory holds several PDFs for Far County. A viewer page is available at `/rules` which embeds each document for quick viewing.

## Classes

A reference page at `/classes` lists all available classes with their abilities and spell lists.

## Continuous Integration

All pull requests run the test suite via GitHub Actions. Tests must pass before changes can be merged.

## Netlify Deployment

Deployments are handled by Netlify. The workflow builds and deploys whenever changes are pushed to `master`. Netlify runs `npm run build` and serves the `dist` directory.

## License

Licensed under the [ISC License](LICENSE).
