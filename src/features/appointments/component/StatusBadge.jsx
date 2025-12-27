/* ---------- Status Badge ---------- */
export default function StatusBadge({ status }) {
  const styles = {
    upcoming: 'bg-[#793eab]/10 text-[#793eab]',
    completed: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
    rescheduled: 'bg-[#310b5a]/10 text-[#310b5a]',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>{status}</span>
  );
}
