# Payment Service Frontend

React + Vite frontend for the demo Spring Boot payment API.

> This is a learning demo only. The backend simulates payment success; it does not process real money.

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

Open `http://localhost:5173`.

The backend must be running at `http://localhost:8080` by default. Change `VITE_API_BASE_URL` in `.env` if needed.

## Build

```bash
npm run build
```

## Docker

```bash
docker build --build-arg VITE_API_BASE_URL=http://localhost:8080 -t payment-frontend:local .
docker run --rm -p 8081:80 payment-frontend:local
```

For a deployed environment, set `VITE_API_BASE_URL` to the reachable backend API URL at image build time, or use an Nginx reverse-proxy configuration.
