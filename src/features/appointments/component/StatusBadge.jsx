/* ---------- Status Badge ---------- */
export default function StatusBadge({ status }) {
  const styles = {
    SCHEDULED: 'bg-[#793eab]/10 text-[#793eab]',
    COMPLETED: 'bg-green-100 text-green-700',
    CANCELLED: 'bg-red-100 text-red-700',
    RESCHEDULED: 'bg-[#310b5a]/10 text-[#310b5a]',
    RESERVED: 'bg-blue-100 text-blue-700',
    INTAKE_COMPLETED: 'bg-cyan-100 text-cyan-700',
    PAYMENT_PENDING: 'bg-amber-100 text-amber-700',
    NO_SHOW: 'bg-orange-100 text-orange-700',
    EXPIRED: 'bg-gray-100 text-gray-600',
  };

  return (
    <span className={`px-3 py-1 rounded-full text-xs font-medium ${styles[status]}`}>{status}</span>
  );
}
