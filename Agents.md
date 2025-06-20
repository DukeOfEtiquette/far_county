# Far County Agents Guide

This document provides guidelines for developing and maintaining the **Far County Character Manager**. The project is a small React and TypeScript application built with Vite.

## File Structure

- `frontend/src` – main application source
  - `components` – React components
  - `types` – TypeScript type definitions
  - `utils` – helper functions for local storage
- `frontend/public` – static assets and reference PDFs
- `frontend/index.html` – entry HTML page
- `frontend/tailwind.config.js`, `frontend/postcss.config.js` – styling configuration
- `frontend/tsconfig.json`, `frontend/tsconfig.node.json` – TypeScript configuration
- `frontend/vite.config.ts` – Vite build setup

## Coding Conventions

Refer to `frontend/.memex/rules.md` for coding conventions, pull request guidelines, and other repository rules.

## Versioning

The application version appears in several files:

- `frontend/package.json` and `frontend/package-lock.json`
- `README.md` header
- `frontend/src/constants/version.ts`
- `frontend/public/version.js`

Always keep these version strings identical. Validate that the version displayed on the site matches the package version and README.

## Validation

Always work with a Test-driven development (TDD) cycle of Red-Green-Refactor. Always meet testing coverage requirements.
