# Railway Deployment — QuByt AI

Single-service static deploy. No backend, no database, no env vars.

## Setup

1. Go to [railway.app](https://railway.app) and create a new project.
2. **New** → **GitHub Repo**, connect this repository.
3. Railway auto-detects the root [Dockerfile](Dockerfile) and [railway.json](railway.json).
4. **Leave Root Directory blank** (or set to `/`). The build context must be the repo root because the Dockerfile copies from `frontend/`.
5. **Dockerfile Path:** `/Dockerfile` (default).
6. Done. Railway assigns a public domain; the site is live.

The container runs nginx and binds to Railway's injected `$PORT` automatically
(handled via nginx's template envsubst in [Dockerfile](Dockerfile)).

## Local Docker test

```bash
docker build -t qubyt .
docker run -p 8080:80 -e PORT=80 qubyt
```

Then open http://localhost:8080.

## Local dev (no Docker)

```bash
cd frontend
yarn install
yarn start
```

App runs on http://localhost:3000.

## Contact form

The form posts directly to Web3Forms from the browser — no server involved.
The access key lives in [frontend/src/components/ContactUs.js](frontend/src/components/ContactUs.js)
and is safe to commit (Web3Forms keys are public by design; abuse protection
is rate-limit + domain allow-list on their side).
