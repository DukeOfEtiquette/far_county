# Far County Character Manager v0.0.3

This project provides a small React/TypeScript web application for creating and managing characters for the *Far County* tabletop role‑playing game. All data is stored in the browser using `localStorage` so you can manage a stable of characters without a backend.

## Features

- Create new characters following the basic rules from *Far County*.
- Track character skills and automatically calculate HP, Guard, and Dodge.
- Mark successes and failures for each skill and improve them according to the rules.
- Maintain multiple characters and switch between them.
- Switch between **dark**, **light**, and **weird-west** themes by clicking the header.

## Development

```bash
npm install
npm run dev
```

The site will be available at `http://localhost:5173`.

## Testing

Run the Jest test suite with:

```bash
npm test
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

The `public/pdfs` directory holds several PDFs for Far County. A viewer page is available at `/rules` which embeds each document for quick viewing.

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
