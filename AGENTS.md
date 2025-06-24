# Far County Agents Guide

This document provides guidelines for developing and maintaining the **Far County Character Manager**. The project is a small React and TypeScript application built with Vite.

## File Structure

The repository contains three main projects:

### `frontend/`

- `src/` – main application source
  - `components/` – React components
  - `types/` – TypeScript type definitions
  - `utils/` – helper functions for local storage
- `public/` – static assets and reference PDFs
- `index.html` – entry HTML page
- `tailwind.config.js`, `postcss.config.js` – styling configuration
- `tsconfig.json`, `tsconfig.node.json` – TypeScript configuration
- `vite.config.ts` – Vite build setup

### `backend/`

- `src/` – API source files and the OpenAPI specification
- `prisma/` – database schema and migrations
- `Dockerfile`, `docker-compose.yml` – container configuration

### `docs-src/`

- `.vitepress/` – documentation site configuration
- `guide/` and `reference/` – documentation content

## Coding Conventions

Refer to `RULES.md` for coding conventions, pull request guidelines, and other repository rules.

## Versioning

Version numbers are synchronized across projects using helper scripts in the `scripts/` directory.

- `check-version.js` verifies that all tracked files share the same version.
- `bump-version.js` updates the version consistently throughout the repository.
- `gen-version.js` generates the client-facing version file for the frontend.

Always make sure the version displayed by the application matches the package version and README.

## Validation

Always work with a Test-driven development (TDD) cycle of Red-Green-Refactor. Always meet testing coverage requirements.

- All projects must pass their unit tests with coverage and linter tests before a pull request can be submitted.
- All new features must be documented in the `docs-src` project.
- When asked to use the New Feature Template, add the resulting text as a Feature Request in the `docs-src` project so it can be implemented later.
- When a prompt explicitly requests a **New Feature Request**, convert the remaining details of that prompt into the template below. Save it as a new page under `docs-src/feature-requests/`, link the page from `docs-src/index.md`, and update `docs-src/requested-features.md` accordingly. Do not implement the feature itself.

## Feature Request Template

The following is a markdown template for requesting a new feature.

```
    ## Feature Request: <<Feature Name>>

    **Background:**
    [Provide a brief description of the feature and its purpose]

    **Design Changes:**
    [Describe the proposed design changes, including any UI/UX considerations]

    **Impact:**
    [Explain the potential impact on users, systems, and other features]

    **API Changes:**
    [Detail any changes to existing APIs or new APIs]

    **Implementation Details:**
    [Outline the specific components, technologies, and integration points, which may include code snippets]

    **Assumptions:**
    [List any assumptions made during the design phase]

    **Evaluation Criteria:**
    [Define how to determine if the feature is successful]

```

## Codebase Review Requests

When a user asks an agent to "review the codebase," the request is for a thorough critique of the repository. The agent should:

- Check for inconsistent patterns and code redundancies.
- Highlight files or areas that lack test coverage.
- Call out bad practices or outdated approaches.
- Provide a list of suggested tasks to improve code quality and maintainability.

