function formatDate(iso) {
  if (!iso) return '—';
  return new Date(iso).toLocaleDateString();
}

export default function TicketDetail({ ticket, onStatusChange }) {
  return (
    <tr>
      <td className="mono">{ticket.id}</td>
      <td>{ticket.customerName}</td>
      <td>{ticket.subject}</td>
      <td>
        <span className={`badge status-${ticket.status}`}>{ticket.status}</span>
      </td>
      <td>
        <span className={`badge priority-${ticket.priority}`}>{ticket.priority}</span>
      </td>
      <td>{ticket.assignedTo || '—'}</td>
      <td>{formatDate(ticket.dueAt)}</td>
      {/* TODO: SLA/overdue badge missing */}
      <td>
        <select
          value={ticket.status}
          onChange={(e) => onStatusChange(ticket.id, e.target.value)}
          className="status-select"
        >
          <option value="open">Open</option>
          <option value="pending">Pending</option>
          <option value="resolved">Resolved</option>
        </select>
      </td>
    </tr>
  );
}
