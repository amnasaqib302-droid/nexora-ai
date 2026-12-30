# NEXORA AI

**Intelligent Project Management. Simplified.**

NEXORA AI is an AI-assisted project intake and management platform. It guides clients through service-specific discovery, creates structured project briefs, prepares transparent estimates from approved pricing rules, drafts proposals, and supports administrator-led project management.

## Version 1.0 services
- Website Development
- Mobile App Development
- AI Development & Automation
- Software Development
- Graphic Design & Branding
- Video Editing & Animation
- Digital Marketing
- Custom Projects

## Repository layout
```
backend/
  app/
    main.py
    services.py
  requirements.txt
  .env.example
frontend/
  src/
    App.tsx
    main.tsx
    styles.css
  package.json
  vite.config.ts
docs/
  PRODUCT_BLUEPRINT.md
```

## Run locally

### 1. Start the API
1. Install Python 3.11 or newer.
2. Create and activate a virtual environment.
3. Install dependencies: `pip install -r backend/requirements.txt`.
4. From the repository root run: `uvicorn backend.app.main:app --reload`.
5. API docs: `http://127.0.0.1:8000/docs`.

### 2. Start the web interface
1. Install Node.js 20 or newer.
2. Open a second terminal and enter `frontend`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (normally `http://localhost:5173`).

The Vite development server proxies `/api` requests to the FastAPI server at `http://127.0.0.1:8000`.

## Current implementation status
The Phase 2 web workspace is an interface foundation. It includes a responsive dashboard, assistant chat preview, service selector for all eight categories, and connection to the existing service catalogue/intake-start API. The chat currently shows a clear preview notice; live multilingual AI responses are not connected yet.

Authentication, database persistence, live AI conversation, admin dashboard, configured pricing/rate cards, proposal approval, and deployment are not yet implemented. Do not treat the current scaffold as production-ready.

## Safety and pricing
NEXORA AI must never invent prices or delivery dates. Estimates require confirmed requirements and administrator-approved pricing configuration. All commercial proposals require authorized human review. Do not commit secrets or client data.

See [Product Blueprint](docs/PRODUCT_BLUEPRINT.md) for scope, architecture, workflow, security, and roadmap.
