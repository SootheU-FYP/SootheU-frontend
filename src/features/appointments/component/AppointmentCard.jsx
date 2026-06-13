import StatusBadge from './StatusBadge';
import { Button } from '../../../components/ui/button';
import { MessageSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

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
  onFillIntake,
  onPayment,
}) {
  const navigate = useNavigate();
  const start = new Date(`${appt.scheduled_date}T${appt.start_time}`);
  start.setHours(start.getHours() + 5);

  const end = new Date(`${appt.scheduled_date}T${appt.end_time}`);
  end.setHours(end.getHours() + 5);
  const formatTime = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  return (
    <div
      onClick={onView}
      className="
        bg-white rounded-2xl p-4 shadow-sm border border-accent
        flex flex-col gap-4 cursor-pointer
      "
    >
      <div className="flex gap-4 md:gap-6">
        {/* Avatar */}
        <div
          className="
            w-18 h-18 sm:w-[8%] sm:h-22
            rounded-full ring-2 ring-primary/20
            flex items-center justify-center
            text-white text-xl font-semibold shrink-0 from-mood-calm to-primary bg-gradient-to-br
          "
        >
          {appt.avatar ? (
            <img
              src={appt.avatar}
              alt={appt.therapist_name}
              className="w-full h-full object-cover rounded-xl"
            />
          ) : (
            initials(appt.therapist_name)
          )}
        </div>
        <div className="flex-1">
          {/* Header */}
          <div>
            <p className="text-sm font-semibold text-[#310b5a]">{appt.therapist_name}</p>
            <div className="flex flex-row justify-between gap-2">
              <p className="text-xs text-primary mt-2">Video Call</p>
              <StatusBadge status={mode} />
            </div>

            <p className="text-xs text-primary mt-2">
              {appt.scheduled_date} · {formatTime(start)} - {formatTime(end)}
            </p>
          </div>
        </div>
      </div>
      {/* Content */}
      <div className="md:block">
        {/* Actions */}
        <div className="mt-1 grid grid-cols-1 sm:ml-25 sm:flex sm:flex-wrap gap-2 sm:gap-3">
          {mode === 'SCHEDULED' && (
            <>
              <Button
                variant="outline"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onReschedule();
                }}
                className="rounded-full"
              >
                Reschedule
              </Button>
              <Button
                variant="lavender"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/message/`);
                }}
                className="rounded-full"
              >
                <MessageSquare className="h-4 w-4" /> Message
              </Button>
              <Button
                variant="destructive"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onCancel();
                }}
                className="rounded-full"
              >
                Cancel Appointment
              </Button>
            </>
          )}

          {mode === 'COMPLETED' && (
            <>
              <Button
                variant="outline"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onBookAgain();
                }}
                className="rounded-full"
              >
                Book Again
              </Button>
              <Button
                variant="lavender"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onLeaveReview();
                }}
                className="rounded-full"
              >
                Leave a Review
              </Button>
            </>
          )}

          {mode === 'CANCELLED' && (
            <Button
              variant="lavender"
              size="default"
              onClick={(e) => {
                e.stopPropagation();
                onBookAgain();
              }}
              className="rounded-full"
            >
              Book Again
            </Button>
          )}

          {mode === 'RESCHEDULED' && (
            <>
              <Button
                variant="outline"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onView();
                }}
                className="rounded-full"
              >
                View Details
              </Button>
              <Button
                variant="lavender"
                size="default"
                onClick={() => {
                  /* Add message functionality link */
                }}
                className="rounded-full"
              >
                <MessageSquare className="h-4 w-4" /> Message
              </Button>
              <Button
                variant="destructive"
                size="default"
                onClick={(e) => {
                  e.stopPropagation();
                  onCancel();
                }}
                className="rounded-full"
              >
                Cancel Appointment
              </Button>
            </>
          )}
          {mode === 'RESERVED' && (
            <Button
              variant="lavender"
              size="default"
              onClick={(e) => {
                e.stopPropagation();
                onFillIntake();
              }}
              className="rounded-full"
            >
              Fill Intake Form
            </Button>
          )}
          {mode === 'INTAKE_COMPLETED' && (
            <Button
              variant="lavender"
              size="default"
              onClick={(e) => {
                e.stopPropagation();
                onPayment();
              }}
              className="rounded-full"
            >
              Make Payment
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
