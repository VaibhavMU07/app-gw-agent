# Enterprise AI Platform — Phase 1

A Dockerized starter platform with:
- React + Vite admin dashboard
- FastAPI backend with health and platform-info endpoints
- Nginx reverse proxy
- Docker Compose orchestration

This phase intentionally does **not** connect Azure AI Foundry or the AI Gateway yet. Those integrations are added in later phases.

## Architecture

Browser → Nginx (80/443) → React static UI and `/api/*` → FastAPI (8000)

## Prerequisites

- Docker Engine
- Docker Compose v2
- Git

## Run locally

```bash
cp .env.example .env
docker compose up --build -d
docker compose ps
```

Open:
- UI: http://localhost
- API health: http://localhost/api/health
- API docs: http://localhost/api/docs

## Deploy on Azure VM

1. Create an Ubuntu 24.04 VM.
2. Allow inbound TCP 22 from your IP and TCP 80/443 as required.
3. Install Docker Engine and the Compose plugin:
   https://docs.docker.com/engine/install/ubuntu/
4. Clone your GitHub repository:

```bash
git clone https://github.com/YOUR-ORG/enterprise-ai-platform.git
cd enterprise-ai-platform
cp .env.example .env
docker compose up --build -d
```

5. Browse to `http://<VM-PUBLIC-IP>`.

For production, configure a DNS name and TLS certificate before exposing the service publicly. Do not expose port 8000 directly. Keep SSH restricted to your IP.

## Useful commands

```bash
docker compose logs -f
docker compose logs -f backend
docker compose restart
docker compose down
docker compose up --build -d
```

## Project structure

```text
.
├── backend/
│   ├── app/
│   │   ├── api/routes/
│   │   ├── core/
│   │   ├── main.py
│   │   └── schemas/
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   ├── src/
│   ├── Dockerfile
│   ├── nginx.conf
│   ├── package.json
│   └── vite.config.js
├── infrastructure/nginx/
│   └── default.conf
├── .env.example
├── .gitignore
└── docker-compose.yml
```

## Next phases

- Phase 2: Azure AI Foundry model connection.
- Phase 3: Microsoft AI Gateway preview integration.
- Phase 4: Application and agent registry.
- Phase 5: MCP integration and policy enforcement.
- Phase 6: Model routing and semantic caching.
- Phase 7: Token, cost and latency analytics.
