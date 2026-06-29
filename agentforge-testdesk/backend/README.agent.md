# AgentForge Context — Backend

The backend is an Express API that owns all business logic and seed data.

## Route Modules

| File               | Mount Path        | Responsibility                    |
|--------------------|-------------------|-----------------------------------|
| `authRoutes.js`    | `POST /api/login` | User authentication               |
| `ticketRoutes.js`  | `/api/tickets`    | List, create, update tickets      |
| `metricsRoutes.js` | `/api/metrics`    | Dashboard aggregate metrics       |

All ticket and metrics routes require `authMiddleware` (Bearer token).

## Services

| File               | Used By                              |
|--------------------|--------------------------------------|
| `authService.js`   | `authRoutes`, `authMiddleware`       |
| `ticketService.js` | `ticketRoutes`, `metricsService`     |
| `metricsService.js`| `metricsRoutes`                      |

## Data

- `data/users.js` — seed users (admin, agent)
- `data/tickets.js` — 8 seed tickets with fixed reference date

## Change Pattern

When fixing or extending backend behavior:

1. Identify the failing test in `tests/api/`.
2. Trace the route handler in `routes/`.
3. Update logic in the corresponding `services/` file.
4. Re-run `npm run test:api` to verify.

Do not add a database — data is in-memory only.
