function StatusBadge({ status }) {
  const normalized = (status || 'Open').toLowerCase();
  return <span className={`badge badge-${normalized}`}>{status || 'Open'}</span>;
}

export default StatusBadge;
