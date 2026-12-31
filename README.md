# NEXORA AI

**Intelligent Project Management. Simplified.**

NEXORA AI is an AI-assisted project intake and management platform. It guides clients through service-specific discovery, creates structured project briefs, and is designed for administrator-reviewed estimates, proposals, and project operations.

## Services

Website Development · Mobile App Development · AI Development & Automation · Software Development · Graphic Design & Branding · Video Editing & Animation · Digital Marketing · Custom Projects

## Repository layout

```
backend/
  app/
    main.py
    ai_prompts.py
    services.py
  Dockerfile
  requirements.txt
  .env.example
frontend/
  src/
  package.json
  vite.config.ts
docs/
  PRODUCT_BLUEPRINT.md
render.yaml
```

## Run locally

1. Install Python 3.11 or newer.
2. Create a virtual environment and install dependencies:
   `pip install -r backend/requirements.txt`
3. Copy `backend/.env.example` to `backend/.env` and set `OPENAI_API_KEY`.
4. From the repository root run:
   `uvicorn backend.app.main:app --reload`
5. Open API documentation at `http://127.0.0.1:8000/docs`.

The health endpoint is `http://127.0.0.1:8000/api/health`.

## Backend deployment

A Render Blueprint is included in `render.yaml`. In Render, create a new Blueprint from this repository and provide the `OPENAI_API_KEY` secret when prompted. The blueprint builds the backend container from `backend/Dockerfile` and checks `/api/health`.

The API allows the published GitHub Pages origin and local Vite origins by default. Update `CORS_ORIGINS` if the frontend is hosted elsewhere. Never commit a real API key.

After the Render service is live, copy its HTTPS service URL. In GitHub, open **Settings → Secrets and variables → Actions → Variables**, create a repository variable named `VITE_API_BASE_URL`, and set its value to that backend URL (without a trailing slash). Then open **Actions → Deploy NEXORA AI frontend to GitHub Pages → Run workflow** to rebuild the site with live API connectivity. Leave this variable empty to keep the site in preview mode.

## Frontend

Install Node.js 20 or newer, then:

```bash
cd frontend
npm install
npm run dev
```

The Vite development server proxies `/api` requests to FastAPI at `http://127.0.0.1:8000`.

## Current implementation status

The API provides health checks, the eight-service catalogue, service intake initialization, and multilingual AI-assisted discovery through the OpenAI Responses API. The Pages deployment is a static preview; it does not automatically connect to a separately hosted API yet.

Conversation persistence, authentication, admin dashboard, approved rate cards, deterministic estimates, proposal approval, project tracking, automated tests, and production monitoring are not yet implemented. This is a deployable API foundation, not a complete production project-management system.

## Commercial and safety controls

NEXORA AI must not invent prices or delivery dates. Estimates require confirmed requirements and administrator-approved pricing. Commercial proposals require authorized human review. Do not commit secrets or client data.

See [Product Blueprint](docs/PRODUCT_BLUEPRINT.md) for the product workflow, architecture, security baseline, and roadmap.
