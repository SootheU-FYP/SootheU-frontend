import StatusBadge from './StatusBadge';

/* ---------- Action Button ---------- */
function ActionButton({ label, onClick, variant = 'solid', fullWidth = false }) {
  const solid = 'bg-[#310b5a] text-white hover:bg-[#793eab]';
  const outline = 'border border-[#310b5a] text-[#310b5a] hover:bg-[#793eab]/10';

  return (
    <button
      onClick={onClick}
      className={`
        px-4 py-2 rounded-full text-sm font-semibold transition
        ${variant === 'solid' ? solid : outline}
        ${fullWidth ? 'w-full sm:w-auto' : ''}
      `}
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

/* ---------- Appointment Card ---------- */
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
      className="
        bg-white rounded-2xl p-4 shadow-sm border border-[#793eab]/10
        flex flex-col gap-4 cursor-pointer
      "
    >
      <div className="flex gap-4 md:gap-6">
        {/* Avatar */}
        <div
          className="
            w-18 h-18 sm:w-22 sm:h-22
            rounded-xl bg-[#793eab]/10
            flex items-center justify-center
            text-[#310b5a] font-semibold shrink-0
          "
        >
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
        <div className="flex-1">
          {/* Header */}
          <div>
            <p className="text-sm font-semibold text-[#310b5a]">{appt.doctor.name}</p>
            <div className="flex flex-row justify-between gap-2">
              <p className="text-xs text-[#793eab] mt-2">Video Call</p>
              <StatusBadge status={appt.status} />
            </div>

            <p className="text-xs text-[#793eab] mt-2">
              {appt.schedule.date} · {appt.schedule.time}
            </p>
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="md:block">
        {/* Actions */}
        <div className="mt-1 grid grid-cols-1 sm:ml-25 sm:flex sm:flex-wrap gap-2 sm:gap-3">
          {mode === 'upcoming' && (
            <>
              <ActionButton
                label="Cancel Appointment"
                variant="outline"
                fullWidth
                onClick={(e) => {
                  e.stopPropagation();
                  onCancel();
                }}
              />
              <ActionButton
                label="Reschedule"
                fullWidth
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
                fullWidth
                onClick={(e) => {
                  e.stopPropagation();
                  onBookAgain();
                }}
              />
              <ActionButton
                label="Leave a Review"
                fullWidth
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
              fullWidth
              onClick={(e) => {
                e.stopPropagation();
                onBookAgain();
              }}
            />
          )}

          {mode === 'rescheduled' && (
            <ActionButton
              label="View Details"
              fullWidth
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
