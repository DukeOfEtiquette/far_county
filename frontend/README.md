# Far County Character Manager v0.0.3

This project provides a small React/TypeScript web application for creating and managing characters for the _Far County_ tabletop role‑playing game. All data is stored in the browser using `localStorage` so you can manage a stable of characters without a backend.

## Features

- Create new characters following the basic rules from _Far County_.
- Track character skills and automatically calculate HP, Guard, and Dodge.
- Mark successes and failures for each skill and improve them according to the rules.
- Maintain multiple characters and switch between them.
- Click the header to cycle through dark, western, and light themes.

## Development

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

## Testing

Run ESLint and the Jest test suite:

```bash
npm run lint && npm test
```

`npm test` also executes `npm run check-version` to confirm all version strings
match across the repo. You can run the check manually with:

```bash
npm run check-version
```

## Formatting

Run Prettier to automatically format the codebase:

```bash
npm run format
```

## Docker Setup

When running the project inside a Docker container you can use the provided
`setup.sh` script. The script installs Node.js when needed, installs all npm
dependencies, runs the test suite, and builds the production bundle.

```bash
./setup.sh
```

You can also build a Docker image using the included `Dockerfile`:

```bash
docker build -t farcounty .
docker run -p 4173:4173 farcounty
```

After the container starts, visit `http://localhost:4173` to view the app.

## Rules

The `/rules` page now displays text scraped from the rulebook and shopping list PDFs. The original files remain in `public/pdfs` for reference. A sortable, filterable spell table appears beneath the rules.

## Classes

The `/classes` page lists all available classes with their abilities and spell lists.

## Continuous Integration

All pull requests run the test suite via GitHub Actions. Tests must pass before changes can be merged.

## Netlify Deployment

Deployments are handled by Netlify. A GitHub Actions workflow builds and deploys
the project whenever changes are pushed to the `master` branch. To enable
deployment you must add the `NETLIFY_AUTH_TOKEN` and `NETLIFY_SITE_ID` secrets to
the repository. Netlify runs `npm run build` and serves the contents of the
`dist` directory.

## License

This project is licensed under the [ISC License](../LICENSE).
