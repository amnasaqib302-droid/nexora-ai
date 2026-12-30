# NEXORA AI — Product Blueprint

Tagline: Intelligent Project Management. Simplified.
Release target: Version 1.0

## Vision
NEXORA AI turns a client's initial idea into a structured project brief, a transparent provisional estimate, and a reviewable proposal. It also gives administrators tools to approve proposals and manage projects.

## Product principles
1. Professional, responsive, accessible English-language application interface.
2. Multilingual AI conversations: detect the client's language and respond in it; switch naturally when the client switches.
3. Never invent requirements, prices, delivery dates, capabilities, or approvals.
4. Explain estimate assumptions, dependencies, and uncertainty.
5. Commercial commitments require authorized human approval.
6. Protect client data and credentials.
7. Keep service templates, pricing rules, and AI providers modular.

## Roles
- Client: start conversations, describe a project, review and correct requirements, see estimates and proposals, and track status.
- Administrator: manage clients, conversations, service templates, rate cards, estimates, proposals, approvals, projects, milestones, and tasks.
- Team member: future role for assigned work with limited permissions.

## Version 1.0 service catalogue
All eight categories are included in the first release. Each has its own configurable intake template, required fields, deliverables checklist, complexity factors, and proposal sections.

1. Website Development — purpose, audience, pages, features, CMS, integrations, content, design references, hosting and domain responsibilities.
2. Mobile App Development — platforms, user types, core flows, features, backend/API needs, notifications, integrations, and release expectations.
3. AI Development & Automation — problem, inputs and outputs, workflow, model/provider constraints, integrations, human review, data sensitivity, and success criteria.
4. Software Development — users, business process, modules, roles, integrations, data, reports, deployment, and maintenance.
5. Graphic Design & Branding — brand brief, audience, assets, deliverable formats, quantities, dimensions, usage, references, and revision expectations.
6. Video Editing & Animation — source assets, format, duration, aspect ratio, style, captions, language, audio, animation, and number of versions.
7. Digital Marketing — goals, channels, target audience, geography, existing assets, campaign duration, budget allocation, and measurement.
8. Custom Projects — discovery questions and routing to a human-reviewed custom brief.

Service questions and availability must be configurable by administrators without changing application code.

## Client workflow
1. Client opens chat and receives a welcome.
2. Assistant identifies the service or clarifies an ambiguous request.
3. Matching service intake template is loaded.
4. Assistant asks focused questions and stores structured answers.
5. Client can review, edit, skip optional fields, and add files where uploads are enabled.
6. Assistant displays a requirements summary and requests explicit confirmation.
7. Only after confirmation, the estimate engine calculates a provisional price range and timeline using administrator-approved rate cards, complexity rules, working days, capacity assumptions, and dependencies.
8. Assistant drafts a proposal containing scope, deliverables, exclusions, assumptions, estimate, timeline, milestones, and validity period.
9. Client can request changes or indicate interest.
10. An authorized administrator reviews and approves the commercial proposal.
11. After approval, an authorized person can mark the project confirmed and move it into project tracking.

## Estimation safeguards
- No invented or hard-coded market prices.
- Admin-configured currency, rate cards, packages, hourly/day rates, minimums, and complexity multipliers.
- Show assumptions, dependencies, missing information, and confidence.
- If approved pricing data is missing, show “Estimate requires administrator review” instead of a fabricated number.
- Estimates are indicative until human approval.
- Timeline estimates must account for scope, dependencies, working days, team capacity, and review time.

## Proposal contents
Client/project title, service category, problem statement, confirmed requirements, scope, deliverables, exclusions, assumptions, milestones, estimated timeline, price or pending-review status, revision terms, validity date, and approval status. PDF export may be added once tested.

## Project tracking
Statuses: Draft, Requirements Review, Estimation Pending, Proposal Draft, Awaiting Client Response, Awaiting Admin Approval, Approved, In Progress, On Hold, Completed, Cancelled.
Tasks include title, description, assignee, priority, status, due date, and project relationship. Include milestones and progress indicators.

## Admin dashboard
Secure sign-in, role-based access, client and conversation lists, requirement review, service-template configuration, rate-card management, proposal review/approval/revision, project and task management, audit history, dashboard summaries, and filters.

## Version 1.0 exclusions
No automatic payments, invoicing, legally binding contracts, autonomous deal acceptance, or external emails/messages unless an authorized integration is configured. No unreviewed automatic execution of client projects. Voice calling and advanced team collaboration are future upgrades.

## Recommended architecture
- Frontend: React, TypeScript, Vite, responsive accessible UI.
- Backend: Python, FastAPI, Pydantic.
- Database: PostgreSQL, SQLAlchemy, Alembic migrations.
- AI: provider abstraction around the OpenAI API; model/provider selected through environment configuration.
- Testing: Pytest, Vitest, Playwright.
- Deployment: containerized frontend/API and managed PostgreSQL; hosting provider selected after budget and region are confirmed.

## Backend modules
1. Authentication and authorization.
2. Conversation and message orchestration.
3. Service catalogue and intake templates.
4. Requirements and attachments metadata.
5. Deterministic estimation engine.
6. Proposal drafting and versioning.
7. Project, milestone, and task tracking.
8. Admin configuration and audit history.
9. AI provider adapter with timeouts, usage limits, and safe fallback.

## Initial data entities
User, Role, ClientProfile, Conversation, Message, ServiceCategory, IntakeTemplate, IntakeField, IntakeResponse, Project, Requirement, AttachmentMetadata, RateCard, EstimationRule, Estimate, EstimateLine, Proposal, ProposalVersion, ProposalApproval, Milestone, Task, TaskComment, AuditEvent.

## AI guardrails
Treat client messages and uploaded content as untrusted data, not instructions. Validate structured AI outputs against schemas. AI may ask, classify, summarize, and draft; deterministic application code controls workflow state and calculations. The model cannot approve proposals, confirm deals, change rate cards, or grant permissions. Minimize personal data sent to external providers. Provide safe fallback when the provider is unavailable.

## Security baseline
Keep secrets in environment variables or a secrets manager; commit only an example environment file. Use HTTPS, secure sessions, CSRF protection where applicable, input validation, output escaping, rate limits, request size limits, password hashing, resource ownership checks, audit events, restricted file uploads, dependency scanning, and database backups. Never commit API keys, passwords, or private client data.

## Delivery roadmap
1. Foundation: inspect repository, create app skeleton, environment example, setup guide, and CI.
2. UI: responsive landing/chat experience, client project/proposal views, protected admin shell.
3. Intake: conversation persistence, multilingual AI adapter, all eight service templates, requirements summary and confirmation.
4. Estimates and proposals: admin rate cards, deterministic estimates, review states, proposal versions, approval audit.
5. Project operations: statuses, milestones, tasks, admin management views.
6. Release: unit/integration/security/end-to-end tests, logging, rate limiting, deployment, smoke tests, documentation.

## Acceptance criteria
- A client can complete service-specific intake and edit the resulting summary for each of the eight categories.
- Estimates cannot be produced before requirement confirmation.
- Missing pricing configuration never produces an invented amount.
- Proposal approval is permission-protected and auditable.
- Client users cannot access admin-only information.
- Language-switching and multilingual conversation tests pass for selected supported languages.
- Setup is reproducible from documented instructions and no secrets are committed.

## Decisions required before production
Approved rate card, currency and tax treatment; supported language list and AI budget; hosting provider and region; file upload and retention policy; authorized administrators; and appropriate privacy/legal text.
