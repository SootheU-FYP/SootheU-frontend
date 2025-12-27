import StatusBadge from './StatusBadge';
/* ---------- Action Button ---------- */
function ActionButton({ label, onClick, variant = 'solid' }) {
  const solid = 'bg-[#310b5a] text-white hover:bg-[#793eab]';
  const outline = 'border border-[#310b5a] text-[#310b5a] hover:bg-[#793eab]/10';

  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
        variant === 'solid' ? solid : outline
      }`}
    >
      {label}
    </button>
  );
}

/* ---------- Helper ---------- */
function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

/* ---------- Appointment Cards used for each appointment in my appointment list ---------- */
export default function AppointmentCard({
  appt,
  mode,
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
}) {
  return (
    <div
      onClick={onView}
      className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm border border-[#793eab]/10"
    >
      {/* Avatar */}
      <div className="w-20 h-20 rounded-xl bg-[#793eab]/10 flex items-center justify-center text-[#310b5a] font-semibold">
        {appt.avatar ? (
          <img
            src={appt.avatar}
            alt={appt.doctor.name}
            className="w-full h-full object-cover rounded-xl"
          />
        ) : (
          initials(appt.doctor.name)
        )}
      </div>

      {/* Content */}
      <div className="flex-1">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm font-semibold text-[#310b5a]">{appt.doctor.name}</p>
            <p className="text-xs text-[#793eab] mt-1">
              Video Call · {appt.schedule.date} · {appt.schedule.time}
            </p>
          </div>

          <StatusBadge status={appt.status} />
        </div>

        {/* Actions */}
        <div className="mt-4 flex gap-3 flex-wrap">
          {mode === 'upcoming' && (
            <>
              <ActionButton
                label="Cancel Appointment"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation(); // prevent opening detail
                  onCancel();
                }}
              />
              <ActionButton
                label="Reschedule"
                onClick={(e) => {
                  e.stopPropagation();
                  onReschedule();
                }}
              />
            </>
          )}

          {mode === 'completed' && (
            <>
              <ActionButton
                label="Book Again"
                variant="outline"
                onClick={(e) => {
                  e.stopPropagation();
                  onBookAgain();
                }}
              />
              <ActionButton
                label="Leave a Review"
                onClick={(e) => {
                  e.stopPropagation();
                  onLeaveReview();
                }}
              />
            </>
          )}

          {mode === 'cancelled' && (
            <ActionButton
              label="Book Again"
              onClick={(e) => {
                e.stopPropagation();
                onBookAgain();
              }}
            />
          )}

          {mode === 'rescheduled' && (
            <ActionButton
              label="View Details"
              onClick={(e) => {
                e.stopPropagation();
                onView();
              }}
            />
          )}
        </div>
      </div>
    </div>
  );
}
