const API_BASE = '/api';

function getToken() {
  return localStorage.getItem('testdesk_token');
}

function authHeaders() {
  const token = getToken();
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
}

export async function login(username, password) {
  const res = await fetch(`${API_BASE}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });
  return res.json();
}

export async function fetchTickets(filters = {}) {
  const params = new URLSearchParams();
  if (filters.status) params.set('status', filters.status);
  if (filters.search) params.set('search', filters.search);
  if (filters.priority) params.set('priority', filters.priority);

  const qs = params.toString();
  const url = `${API_BASE}/tickets${qs ? `?${qs}` : ''}`;

  const res = await fetch(url, { headers: authHeaders() });
  return res.json();
}

export async function createTicket(ticket) {
  const res = await fetch(`${API_BASE}/tickets`, {
    method: 'POST',
    headers: authHeaders(),
    body: JSON.stringify(ticket),
  });
  return res.json();
}

export async function updateTicketStatus(id, status) {
  const res = await fetch(`${API_BASE}/tickets/${id}/status`, {
    method: 'PATCH',
    headers: authHeaders(),
    body: JSON.stringify({ status }),
  });
  return res.json();
}

export async function fetchMetrics() {
  const res = await fetch(`${API_BASE}/metrics`, { headers: authHeaders() });
  return res.json();
}

export function saveSession(token, user) {
  localStorage.setItem('testdesk_token', token);
  localStorage.setItem('testdesk_user', JSON.stringify(user));
}

export function clearSession() {
  localStorage.removeItem('testdesk_token');
  localStorage.removeItem('testdesk_user');
}

export function loadSession() {
  const token = getToken();
  const userJson = localStorage.getItem('testdesk_user');
  if (!token || !userJson) return null;
  try {
    return { token, user: JSON.parse(userJson) };
  } catch {
    return null;
  }
}
