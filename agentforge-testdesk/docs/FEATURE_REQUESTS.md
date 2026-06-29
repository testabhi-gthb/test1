# Feature Requests

Future enhancements for TestDesk. These are not bugs — they represent planned work for AgentForge tasks.

1. **Implement remember-me username on login.** Persist the username in localStorage when the checkbox is checked.

2. **Add SLA/overdue badge to ticket list.** Show a visual indicator when `dueAt` is in the past and status is not resolved.

3. **Add CSV export for visible tickets.** Wire up the disabled Export CSV button to download the currently filtered ticket list.

4. **Add role-based admin-only metrics.** Restrict certain metric details or actions to users with the `admin` role.

5. **Add persistence using SQLite.** Replace in-memory ticket storage with a lightweight SQLite database.

6. **Add proper JWT auth.** Replace fake tokens with signed JWTs and token expiry.

7. **Add pagination to ticket list.** Support `page` and `limit` query params on `GET /api/tickets`.

8. **Add frontend tests for filters and status update.** Extend beyond smoke tests to cover filter interactions and status dropdown behavior.
