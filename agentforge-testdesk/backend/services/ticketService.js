import { tickets, REFERENCE_NOW } from '../data/tickets.js';

let ticketStore = [...tickets];

export function getAllTickets(filters = {}) {
  let result = [...ticketStore];

  if (filters.status) {
    result = result.filter((t) => t.status === filters.status);
  }

  if (filters.priority) {
    result = result.filter((t) => t.priority === filters.priority);
  }

  if (filters.search) {
    const term = filters.search.toLowerCase();
    // BUG: only searches subject, not customerName
    result = result.filter((t) => t.subject.toLowerCase().includes(term));
  }

  return result;
}

export function createTicket(data) {
  const { customerName, subject, description, priority } = data;

  if (!customerName || !subject || !description || !priority) {
    return { ok: false, error: 'Missing required fields' };
  }

  // BUG: does not validate priority values — accepts anything
  const newTicket = {
    id: `TKT-${String(ticketStore.length + 1).padStart(3, '0')}`,
    customerName,
    subject,
    description,
    status: 'open',
    priority,
    createdAt: new Date().toISOString(),
    dueAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    assignedTo: null,
  };

  ticketStore.push(newTicket);
  return { ok: true, ticket: newTicket };
}

export function updateTicketStatus(id, status) {
  const ticket = ticketStore.find((t) => t.id === id);
  if (!ticket) {
    return { ok: false, error: 'Ticket not found' };
  }

  const allowed = ['open', 'pending', 'resolved'];
  if (!allowed.includes(status)) {
    return { ok: false, error: 'Invalid status' };
  }

  // BUG: writes to `state` instead of `status`
  ticket.state = status;

  return { ok: true, ticket };
}

export function resetTickets() {
  ticketStore = [...tickets];
}

export function getTicketStore() {
  return ticketStore;
}

export { REFERENCE_NOW };
