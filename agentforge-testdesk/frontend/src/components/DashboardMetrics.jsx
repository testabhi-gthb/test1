export default function DashboardMetrics({ metrics }) {
  if (!metrics) {
    return <div className="metrics-grid loading">Loading metrics…</div>;
  }

  const cards = [
    { label: 'Total', value: metrics.total, className: 'metric-total' },
    { label: 'Open', value: metrics.open, className: 'metric-open' },
    { label: 'Pending', value: metrics.pending, className: 'metric-pending' },
    { label: 'Resolved', value: metrics.resolved, className: 'metric-resolved' },
    { label: 'Overdue', value: metrics.overdue, className: 'metric-overdue' },
  ];

  return (
    <div className="metrics-grid">
      {cards.map((card) => (
        <div key={card.label} className={`metric-card ${card.className}`}>
          <span className="metric-value">{card.value}</span>
          <span className="metric-label">{card.label}</span>
        </div>
      ))}
    </div>
  );
}
