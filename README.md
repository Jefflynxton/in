# in

A minimal, production-ready TypeScript Express starter with health, version, and echo endpoints.

## Getting started

```bash
# Install dependencies
npm install

# Start in development (with auto-reload)
npm run dev

# Build for production
npm run build

# Start built app
npm start
```

## Configuration

Environment variables (see `.env.example`):

- `PORT` – HTTP port (default 3000)
- `NODE_ENV` – `development` | `production`
- `APP_NAME` – app display name

## Endpoints

- `GET /` – welcome message
- `GET /health` – liveness probe
- `GET /version` – static version info
- `POST /echo` – echoes back request body, headers, and query

## Scripts

- `dev`: run with `ts-node-dev`
- `build`: compile TypeScript to `dist`
- `start`: run compiled server
- `lint`: run ESLint
- `typecheck`: run TypeScript in no-emit mode
