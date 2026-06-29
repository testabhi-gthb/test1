# AgentForge Context — Tests

Tests are the **source of truth** for expected backend behavior.

## Layout

| Path                        | Runner    | Scope                          |
|-----------------------------|-----------|--------------------------------|
| `tests/api/auth.test.js`    | Supertest | Login endpoint                 |
| `tests/api/tickets.test.js` | Supertest | Ticket CRUD and filters        |
| `tests/api/metrics.test.js` | Supertest | Dashboard metrics              |
| `tests/frontend/smoke.test.jsx` | Vitest + Testing Library | Component render checks |

## Intentional Failures

Several API tests **fail on purpose** — they document seeded backend bugs:

- Username login (auth expects email)
- Customer name search
- Invalid priority rejection
- Status field update
- Overdue metrics calculation

Agents should fix the backend service logic, not weaken these tests.

## Passing Tests

Passing tests cover unaffected behavior:

- Listing all tickets
- Filtering by status
- Email-based login (current broken behavior)
- Creating valid tickets
- Subject search
- Priority filter
- Metrics totals (open/pending/resolved)
- Frontend component smoke renders

## Guidelines

- Keep `smoke.test.jsx` lightweight — no full integration tests.
- Add new API tests when extending backend behavior.
- Run `npm run test:api` after backend changes.
