/* ---------- Empty State ---------- */
export default function EmptyState({ mode }) {
  return (
    <div className="text-center py-5">
      <img
        src="/appointment_empty_state_avatar.png"
        alt="Empty"
        className="h-56 w-56 md:h-100 md:w-70 mx-auto mb-2"
      />
      <h3 className="text-lg font-semibold text-[#310b5a] mb-2">No {mode} appointments</h3>
      <p className="text-sm text-[#793eab]">You don’t have any {mode} appointments right now.</p>
    </div>
  );
}
