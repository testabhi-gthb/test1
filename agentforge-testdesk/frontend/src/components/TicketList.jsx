import TicketDetail from './TicketDetail.jsx';

export default function TicketList({ tickets, onStatusChange }) {
  if (!tickets || tickets.length === 0) {
    return <p className="empty-state">No tickets match your filters.</p>;
  }

  return (
    <div className="ticket-list">
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Customer</th>
            <th>Subject</th>
            <th>Status</th>
            <th>Priority</th>
            <th>Assigned</th>
            <th>Due</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tickets.map((ticket) => (
            <TicketDetail
              key={ticket.id}
              ticket={ticket}
              onStatusChange={onStatusChange}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}
