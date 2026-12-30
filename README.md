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
    ai_prompts.py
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

### 1. Configure the AI provider
1. Copy `backend/.env.example` to `backend/.env`.
2. Add your own OpenAI API key to `OPENAI_API_KEY` in that local file.
3. Keep `backend/.env` private. It is ignored by Git; never paste API keys into chat, source files, screenshots, or commits.
4. The API uses `OPENAI_MODEL` from the environment, defaulting to `gpt-4o-mini`.

An API key and API usage billing may be required by the provider. The key is not included in this repository.

### 2. Start the API
1. Install Python 3.11 or newer.
2. Create and activate a virtual environment.
3. Install dependencies: `pip install -r backend/requirements.txt`.
4. From the repository root run: `uvicorn backend.app.main:app --reload`.
5. API docs: `http://127.0.0.1:8000/docs`.

### 3. Start the web interface
1. Install Node.js 20 or newer.
2. Open a second terminal and enter `frontend`.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL printed by Vite (normally `http://localhost:5173`).

The Vite development server proxies `/api` requests to the FastAPI server at `http://127.0.0.1:8000`.

## Current implementation status
Phase 3 adds a live AI discovery endpoint and connects the chat interface to it. The assistant is instructed to detect the client's language, switch languages naturally, identify the relevant service, and gather requirements one question at a time. Conversation context is sent from the browser with each request and currently lasts only in the open browser session; it is not yet saved to a database.

Authentication, durable conversation persistence, admin dashboard, approved rate cards, deterministic estimates, proposal approval, and deployment are not yet implemented. Do not treat the scaffold as production-ready.

## Safety and pricing
NEXORA AI must never invent prices or delivery dates. Estimates require confirmed requirements and administrator-approved pricing configuration. All commercial proposals require authorized human review. Do not commit secrets or client data.

See [Product Blueprint](docs/PRODUCT_BLUEPRINT.md) for scope, architecture, workflow, security, and roadmap.
