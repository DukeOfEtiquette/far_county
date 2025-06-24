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

Refer to `frontend/.memex/rules.md` for coding conventions, pull request guidelines, and other repository rules.

## Versioning

The application version appears in several files:

- `package.json` and `package-lock.json`
- `README.md` header
- `src/constants/version.ts`
- `public/version.js`

Always keep these version strings identical. Validate that the version displayed on the site matches the package version and README.

## Validation

Always work with a Test-driven development (TDD) cycle of Red-Green-Refactor. Always meet testing coverage requirements.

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
    [Outline the specific components, technologies, and integration points]

    **Assumptions:**
    [List any assumptions made during the design phase]

    **Evaluation Criteria:**
    [Define how to determine if the feature is successful]

```
