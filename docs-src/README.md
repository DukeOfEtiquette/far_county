# Far County Documentation

This directory contains the VitePress source for the project documentation.

## Local development

Run the dev server with:

```bash
npx vitepress dev docs-src
```

Build the static site with:

```bash
npm run build:docs
```

The generated files will appear in the `docs/` directory.

## Continuous deployment

A GitHub Actions workflow builds the docs on every push to `master` and deploys
it to Netlify. To enable deployment you must provide the `NETLIFY_DOCS_TOKEN`
and `NETLIFY_DOCS_SITE_ID` secrets in the repository settings.
