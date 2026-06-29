export default function TicketFilters({ filters, onChange }) {
  return (
    <div className="ticket-filters">
      <label>
        Status
        <select
          value={filters.status}
          onChange={(e) => onChange({ ...filters, status: e.target.value })}
        >
          <option value="">All</option>
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
        </select>
      </label>

      <label>
        Priority
        <select
          value={filters.priority}
          onChange={(e) => onChange({ ...filters, priority: e.target.value })}
        >
          <option value="">All</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </label>

      <label className="search-field">
        Search
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onChange({ ...filters, search: e.target.value })}
          placeholder="Customer or subject…"
        />
      </label>

      <button type="button" className="btn-secondary" disabled title="CSV export not yet implemented">
        Export CSV
        {/* TODO: implement CSV export */}
      </button>
    </div>
  );
}
