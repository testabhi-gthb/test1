# TestDesk

A compact full-stack customer support ticket dashboard built for **AgentForge workflow testing**.

TestDesk lets support agents and admins log in, view and filter tickets, create new tickets, update ticket status, and see dashboard metrics. The app uses an Express API with in-memory seed data and a React + Vite frontend.

> **Note:** This repository intentionally contains seeded bugs, missing features, and a mix of passing and failing tests. It is designed as a realistic but small target for AI engineering workflow systems — not as production-ready software.

## Tech Stack

- **Backend:** Node.js, Express
- **Frontend:** React, Vite
- **Tests:** Vitest, Supertest, Testing Library
- **Data:** In-memory fixtures (no database)
- **Styling:** Plain CSS

## Prerequisites

- Node.js 18+

## Install

```bash
npm install
```

## Run

Start both API and frontend dev servers:

```bash
npm run dev
```

Or run them separately:

```bash
npm run dev:api   # API on http://localhost:3001
npm run dev:web   # Frontend on http://localhost:5173
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Seed Users

| Username | Password  | Role  |
|----------|-----------|-------|
| admin    | admin123  | admin |
| agent    | agent123  | agent |

## Test

```bash
npm test              # all tests
npm run test:api      # API tests only
npm run test:frontend # frontend smoke tests only
```

Some tests are **expected to fail** — they document known bugs that AgentForge should be able to locate and fix.

## Project Structure

```
agentforge-testdesk/
├── backend/          # Express API, services, seed data
├── frontend/         # React UI
├── tests/            # Vitest test suites
├── docs/             # Feature requests and internal bug notes
└── README.agent.md   # Agent-oriented domain documentation
```

## Intentional Imperfections

This repo includes:

- Backend bugs (auth, search, validation, status update, metrics)
- Missing frontend features (remember-me, SLA badge, CSV export)
- Failing tests that prove the bugs exist
- Passing tests for unaffected behavior
- `docs/FEATURE_REQUESTS.md` for future work

See `docs/BUG_SEEDS_INTERNAL.md` for a human-readable list of seeded bugs (this file is excluded from AgentForge context via `.agentignore`).
