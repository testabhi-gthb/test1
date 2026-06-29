# Bug Seeds (Internal — Humans Only)

> This file is listed in `.agentignore`. AgentForge agents should **not** rely on it.
> Use failing tests and service code as the source of truth.

## Seeded Backend Bugs

1. **Login expects email instead of username.**
   - File: `backend/services/authService.js`
   - The `login()` function matches `u.email === username` instead of `u.username === username`.
   - Frontend sends username; `POST /api/login` with `username: "admin"` fails.
   - Login with `username: "admin@testdesk.local"` succeeds.

2. **Search ignores customerName.**
   - File: `backend/services/ticketService.js`
   - `getAllTickets()` search filter only checks `subject`, not `customerName`.
   - `GET /api/tickets?search=Alice` returns empty results.

3. **Invalid priority is accepted.**
   - File: `backend/services/ticketService.js`
   - `createTicket()` does not validate priority against `low | medium | high`.
   - `POST /api/tickets` with `priority: "urgent"` returns 201 instead of 400.

4. **Status update writes `state` instead of `status`.**
   - File: `backend/services/ticketService.js`
   - `updateTicketStatus()` sets `ticket.state = status` instead of `ticket.status`.
   - `PATCH /api/tickets/:id/status` returns 200 but `ticket.status` is unchanged.

5. **Overdue metrics use `createdAt` instead of `dueAt`.**
   - File: `backend/services/metricsService.js`
   - Overdue count compares `createdAt < now` instead of `dueAt < now`.
   - Expected overdue: 2 (TKT-001, TKT-002). Actual: 5 (all non-resolved tickets).

## Seeded Frontend Gaps

1. Remember-me checkbox does not persist username.
2. SLA/overdue badge missing from ticket rows.
3. CSV export button is disabled / not implemented.
