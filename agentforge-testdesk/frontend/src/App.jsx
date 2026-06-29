import { useState, useEffect, useCallback } from 'react';
import LoginForm from './components/LoginForm.jsx';
import DashboardMetrics from './components/DashboardMetrics.jsx';
import TicketFilters from './components/TicketFilters.jsx';
import TicketList from './components/TicketList.jsx';
import TicketCreateForm from './components/TicketCreateForm.jsx';
import * as api from './api.js';

export default function App() {
  const [user, setUser] = useState(null);
  const [tickets, setTickets] = useState([]);
  const [metrics, setMetrics] = useState(null);
  const [filters, setFilters] = useState({ status: '', search: '', priority: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    const session = api.loadSession();
    if (session) {
      setUser(session.user);
    }
  }, []);

  const loadData = useCallback(async () => {
    try {
      const [ticketRes, metricsRes] = await Promise.all([
        api.fetchTickets(filters),
        api.fetchMetrics(),
      ]);

      if (ticketRes.ok) setTickets(ticketRes.tickets);
      if (metricsRes.ok) setMetrics(metricsRes);
    } catch {
      setError('Failed to load dashboard data.');
    }
  }, [filters]);

  useEffect(() => {
    if (user) {
      loadData();
    }
  }, [user, loadData]);

  async function handleLogin(username, password) {
    const result = await api.login(username, password);

    if (!result.ok) {
      throw new Error(result.error || 'Invalid credentials');
    }

    api.saveSession(result.token, result.user);
    setUser(result.user);
  }

  function handleLogout() {
    api.clearSession();
    setUser(null);
    setTickets([]);
    setMetrics(null);
  }

  async function handleCreate(ticketData) {
    const result = await api.createTicket(ticketData);
    if (result.ok) {
      await loadData();
    }
    return result;
  }

  async function handleStatusChange(id, status) {
    const result = await api.updateTicketStatus(id, status);
    if (result.ok) {
      await loadData();
    }
  }

  if (!user) {
    return <LoginForm onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      <header className="app-header">
        <div>
          <h1>TestDesk</h1>
          <span className="user-badge">
            {user.username} ({user.role})
          </span>
        </div>
        <button type="button" className="btn-secondary" onClick={handleLogout}>
          Sign out
        </button>
      </header>

      {error && <div className="error-banner">{error}</div>}

      <main>
        <section className="section">
          <h2>Dashboard</h2>
          <DashboardMetrics metrics={metrics} />
        </section>

        <section className="section">
          <h2>Tickets</h2>
          <TicketFilters filters={filters} onChange={setFilters} />
          <TicketList tickets={tickets} onStatusChange={handleStatusChange} />
        </section>

        <section className="section">
          <TicketCreateForm onCreate={handleCreate} />
        </section>
      </main>
    </div>
  );
}
