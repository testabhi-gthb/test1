// Reference date for deterministic overdue calculations: 2026-06-29
const now = new Date('2026-06-29T12:00:00.000Z');

function daysAgo(n) {
  const d = new Date(now);
  d.setDate(d.getDate() - n);
  return d.toISOString();
}

function daysFromNow(n) {
  const d = new Date(now);
  d.setDate(d.getDate() + n);
  return d.toISOString();
}

export const tickets = [
  {
    id: 'TKT-001',
    customerName: 'Alice Nguyen',
    subject: 'Cannot reset password',
    description: 'Password reset email never arrives.',
    status: 'open',
    priority: 'high',
    createdAt: daysAgo(45),
    dueAt: daysAgo(10),
    assignedTo: 'agent',
  },
  {
    id: 'TKT-002',
    customerName: 'Bob Martinez',
    subject: 'Billing discrepancy on June invoice',
    description: 'Charged twice for the same plan.',
    status: 'open',
    priority: 'medium',
    createdAt: daysAgo(5),
    dueAt: daysAgo(3),
    assignedTo: 'agent',
  },
  {
    id: 'TKT-003',
    customerName: 'Carol Simmons',
    subject: 'API rate limit too low',
    description: 'Production API hits 429 errors during peak hours.',
    status: 'open',
    priority: 'low',
    createdAt: daysAgo(2),
    dueAt: daysFromNow(5),
    assignedTo: null,
  },
  {
    id: 'TKT-004',
    customerName: 'David Park',
    subject: 'Dashboard loading slowly',
    description: 'Metrics page takes over 30 seconds to load.',
    status: 'pending',
    priority: 'medium',
    createdAt: daysAgo(40),
    dueAt: daysFromNow(2),
    assignedTo: 'agent',
  },
  {
    id: 'TKT-005',
    customerName: 'Eva Thompson',
    subject: 'Feature request: dark mode',
    description: 'Users have requested a dark theme for the portal.',
    status: 'pending',
    priority: 'low',
    createdAt: daysAgo(10),
    dueAt: daysFromNow(14),
    assignedTo: 'admin',
  },
  {
    id: 'TKT-006',
    customerName: 'Frank Lee',
    subject: 'Account locked after MFA setup',
    description: 'Locked out after enabling two-factor auth.',
    status: 'resolved',
    priority: 'high',
    createdAt: daysAgo(60),
    dueAt: daysAgo(50),
    assignedTo: 'agent',
  },
  {
    id: 'TKT-007',
    customerName: 'Grace Wilson',
    subject: 'Export CSV missing columns',
    description: 'Exported file omits priority column.',
    status: 'resolved',
    priority: 'medium',
    createdAt: daysAgo(20),
    dueAt: daysAgo(5),
    assignedTo: 'admin',
  },
  {
    id: 'TKT-008',
    customerName: 'Henry Brooks',
    subject: 'Webhook delivery failures',
    description: 'Webhook events fail intermittently with 502 errors.',
    status: 'resolved',
    priority: 'low',
    createdAt: daysAgo(8),
    dueAt: daysAgo(1),
    assignedTo: 'agent',
  },
];

export const REFERENCE_NOW = now;
