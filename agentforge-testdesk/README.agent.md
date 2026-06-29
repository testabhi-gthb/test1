# AgentForge Context — TestDesk Root

This repository is a **deliberately imperfect** full-stack app used to test the AgentForge AI engineering workflow system.

## Architecture

| Layer    | Location   | Responsibility                          |
|----------|------------|-----------------------------------------|
| Backend  | `backend/` | REST API, business logic, seed data     |
| Frontend | `frontend/`| React UI, API client, user interactions  |
| Tests    | `tests/`   | Expected behavior (source of truth)     |
| Docs     | `docs/`    | Feature requests and human-only notes   |

## How Agents Should Work Here

1. **Tests describe expected behavior.** Failing tests indicate real bugs to fix.
2. **Routes map to services.** Follow the chain: `routes/` → `services/` → `data/`.
3. **Use symbol and import graphs.** AgentForge context packs should trace handler relationships.
4. **Do not read `docs/BUG_SEEDS_INTERNAL.md`.** It is listed in `.agentignore` and exists only for human reviewers.
5. **Rely on tests, routes, symbols, and README.agent.md files** in each layer.

## Key API Endpoints

| Method | Path                        | Handler            |
|--------|-----------------------------|--------------------|
| POST   | `/api/login`                | `authRoutes`       |
| GET    | `/api/tickets`              | `ticketRoutes`     |
| POST   | `/api/tickets`              | `ticketRoutes`     |
| PATCH  | `/api/tickets/:id/status`   | `ticketRoutes`     |
| GET    | `/api/metrics`              | `metricsRoutes`    |

## Known State

- Some API tests **fail intentionally** (auth username, search, priority validation, status update, overdue metrics).
- Some frontend features are **not implemented** (remember-me, SLA badge, CSV export).
- See `docs/FEATURE_REQUESTS.md` for planned enhancements.

## Common Agent Tasks

- Fix a failing test by correcting the corresponding service logic.
- Implement a feature from `FEATURE_REQUESTS.md`.
- Add new tests when extending behavior.
