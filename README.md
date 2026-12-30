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
docs/
  PRODUCT_BLUEPRINT.md
```

## Local development — API
1. Install Python 3.11 or newer.
2. Create and activate a virtual environment.
3. Install dependencies: `pip install -r backend/requirements.txt`.
4. Copy `backend/.env.example` to `backend/.env` and configure values as needed.
5. From the repository root run: `uvicorn backend.app.main:app --reload`.
6. Open `http://127.0.0.1:8000/docs` for the development API docs.

The initial API is a foundation scaffold, not a production-ready release. Authentication, database persistence, AI provider integration, rate-card configuration, and deployment are planned next.

## Safety and pricing
NEXORA AI must never invent prices or delivery dates. Estimates require confirmed requirements and administrator-approved pricing configuration. All commercial proposals require authorized human review. Do not commit secrets or client data.

See [Product Blueprint](docs/PRODUCT_BLUEPRINT.md) for scope, architecture, workflow, security, and roadmap.
