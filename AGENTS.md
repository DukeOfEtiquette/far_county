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

## Workflows

Below are common, repeatable workflows that require certain input and provide the user an expected output. A prompt will begin in natural language requesting a specific workflow for the details provided in the remainder of the prompt.

- When a prompt instructs an agent to provide a **codebase review** or **project review** or **code review** or something similar, follow the Codebase Review Workflow.
- When a prompt instructs an agent for a **new feature request**, follow the New Feature Request Workflow.
- When a prompt instructs an agent to **implement a feature**, locate the matching request under `docs-src/feature-requests/` and follow the Implement Feature Workflow.

### New Feature Request Workflow

When a prompt explicitly requests a **New Feature Request**, follow these steps:

1. Convert the remaining details of that prompt into the template below.
2. Save it as a new page under `docs-src/feature-requests/`.
3. Link the page from `docs-src/index.md`.
4. Update `docs-src/requested-features.md` accordingly.

Do not implement the feature itself! Only the `docs-src` project should change as a result of this workflow.

#### Feature Request Template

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

### Implement Feature Workflow

When a user request references a feature file under `docs-src/feature-requests/` and explicitly asks to implement it, follow these steps:

1. Open and review the specified feature request to understand the design and requirements.
2. Implement the code changes across the repository, adding documentation and automated tests as needed.
3. Edit the feature request markdown file and add `Status: Completed` to indicate it has been implemented.
4. Update `docs-src/requested-features.md` and any index pages to remove or mark the request as completed.
5. Ensure `npm test` passes before submitting the pull request.

### Codebase Review Workflow

When a user asks an agent to "review the codebase," the request is for a thorough critique of the repository. The agent should:

- Check for inconsistent patterns and code redundancies.
- Highlight files or areas that lack test coverage.
- Call out bad practices or outdated approaches.
- Provide a list of suggested tasks to improve code quality and maintainability.

The agent should never implement these changes. The user expects the GitHub Codex interface to provide a set of "Start Task" buttons for each suggested task.
