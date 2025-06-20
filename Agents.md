# Far County Agents Guide

This document provides guidelines for developing and maintaining the **Far County Character Manager**. The project is a small React and TypeScript application built with Vite.

## File Structure

- `/src` – main application source
  - `/components` – React components
  - `/types` – TypeScript type definitions
  - `/utils` – helper functions for local storage
- `/public` – static assets and reference PDFs
- `/index.html` – entry HTML page
- `tailwind.config.js`, `postcss.config.js` – styling configuration
- `tsconfig.json`, `tsconfig.node.json` – TypeScript configuration
- `vite.config.ts` – Vite build setup

## Coding Conventions

- Use **TypeScript** for all code.
- Prefer functional React components and hooks.
- Keep components small and focused.
- Style with **Tailwind CSS** utility classes.
- Provide clear variable and function names and add comments for complex logic.

## Pull Request Guidelines

When opening a PR:

1. Describe the purpose of the change.
2. Reference any related issues if applicable.
3. Ensure `npm run lint` and `npm run build` succeed.
4. Keep the PR focused on a single concern.

## Programmatic Checks

Run the following commands before submitting changes:

```bash
npm run lint
npm run build
```

Both commands must pass before merging.
