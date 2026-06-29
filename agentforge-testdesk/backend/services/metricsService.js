import { getTicketStore, REFERENCE_NOW } from './ticketService.js';

/**
 * Compute dashboard metrics.
 * BUG: overdue uses createdAt instead of dueAt.
 */
export function getMetrics() {
  const all = getTicketStore();
  const now = REFERENCE_NOW;

  const total = all.length;
  const open = all.filter((t) => t.status === 'open').length;
  const pending = all.filter((t) => t.status === 'pending').length;
  const resolved = all.filter((t) => t.status === 'resolved').length;

  // BUG: should compare dueAt < now, but uses createdAt < now instead
  const overdue = all.filter((t) => {
    if (t.status === 'resolved') return false;
    return new Date(t.createdAt) < now;
  }).length;

  return { total, open, pending, resolved, overdue };
}
