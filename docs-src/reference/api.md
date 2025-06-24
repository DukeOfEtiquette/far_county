# API Documentation

The backend exposes a REST API with Swagger UI available at `/docs` when the server is running.

1. Install dependencies and start the server:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
2. Visit `http://localhost:4000/docs` in your browser to explore and test the endpoints.

The `WHITELISTED_DOMAINS` environment variable includes `localhost` by default so no custom Host header is required.
