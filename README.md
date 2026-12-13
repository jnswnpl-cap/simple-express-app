# Simple Express API

A minimal Express 5 API using TypeScript, an MVC-style layout, and OpenAPI request/response validation.

## Requirements

- Node.js
- npm

## Scripts

- `npm run dev` starts the API with automatic reloads.
- `npm run build` compiles the TypeScript application into `dist/`.
- `npm start` starts the compiled API.
- `npm test` runs the smoke tests with Vitest and Supertest.

## Health endpoint

`GET /api/health` returns:

```json
{ "status": "ok" }
```

The endpoint contract is defined in `openapi.yaml`. Controllers handle requests, models define response data, and views format responses.
