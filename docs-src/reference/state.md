# State Management

The frontend stores all characters locally using helper functions in `frontend/src/utils/storage.ts`. React context provides the active theme via `ThemeContext` in `frontend/src/context/ThemeContext.tsx`.

Server data is fetched with React Query hooks. The backend offers REST endpoints documented via Swagger at `/docs` when the API server is running.
