# AgentForge Context — Frontend

The frontend is a React SPA served by Vite with a proxy to the Express API.

## Entry Points

| File        | Role                                      |
|-------------|-------------------------------------------|
| `main.jsx`  | React DOM mount                           |
| `App.jsx`   | Top-level state, routing between views    |
| `api.js`    | All HTTP calls to `/api/*`                |

## Components

| Component            | Purpose                                    |
|----------------------|--------------------------------------------|
| `LoginForm.jsx`      | Username/password login                    |
| `DashboardMetrics.jsx` | Metric cards (total, open, pending, etc.)|
| `TicketFilters.jsx`  | Status, priority, search filters           |
| `TicketList.jsx`     | Ticket table wrapper                       |
| `TicketDetail.jsx`   | Single ticket row with status dropdown     |
| `TicketCreateForm.jsx` | New ticket form                          |

Components are mostly presentational; `App.jsx` holds session state and data loading.

## Missing Features (Intentional)

These are visible in the UI but not fully implemented:

1. **Remember-me checkbox** on login — checkbox renders but does not persist username.
2. **SLA/overdue badge** — not shown on ticket rows.
3. **CSV export button** — visible but disabled with a TODO.

## Status Update Note

The status dropdown calls `PATCH /api/tickets/:id/status`, but the backend has a known bug where status may not update correctly in the response.

## Change Pattern

1. UI changes go in `components/` or `App.jsx`.
2. API call changes go in `api.js`.
3. Styles are in `styles.css` (plain CSS, no Tailwind).
