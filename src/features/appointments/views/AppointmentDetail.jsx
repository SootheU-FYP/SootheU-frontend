import { FaCircleArrowLeft } from 'react-icons/fa6';
import { FaVideo } from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAppointmentDetail } from '../controllers/Appointments.controller';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
import { PAYMENT_STATUS_CONFIG } from '../utils/paymentStatus';

export default function AppointmentDetail() {
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { appointmentId } = useParams();

  useEffect(() => {
    const fetchAppointmentDetail = async () => {
      try {
        setLoading(true);

        const data = await getAppointmentDetail(appointmentId);

        setAppointment(data);
      } catch (error) {
        console.error('Failed to fetch appointment detail:', error);
      } finally {
        setLoading(false);
      }
    };

    if (appointmentId) {
      fetchAppointmentDetail();
    }
  }, [appointmentId]);
  const {
    therapist_name,
    therapist_specialities = [],
    slot = {},
    fee,
    change_requests = [],
  } = appointment || {};
  const intake_form = appointment?.intake_form ?? {};
  const latest_payment = appointment?.latest_payment ?? {};
  const { reasons = [], other_reason, description, emotional_state, session_style } = intake_form;
  const therapist_avatar = slot?.therapist?.avatar_url;

  /* Determine if video call button should be shown: only show if appointment is upcoming (SCHEDULED or RESCHEDULED) and has a scheduled time */
  const showVideoCallButton =
    ['SCHEDULED', 'RESCHEDULED'].includes(appointment?.status) && appointment?.scheduled_start;

  /* Map payment status to display label and color */
  const paymentStatus = PAYMENT_STATUS_CONFIG[latest_payment?.status] || {
    label: latest_payment?.status || 'Unknown',
    color: 'text-muted-foreground',
  };

  if (loading) {
    return (
      <PageLayout>
        <div className="absolute inset-0 flex items-center justify-center gradient-soft">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </PageLayout>
    );
  }
  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/appointments')} className="p-2">
            <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
          </button>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Appointment Details
            </h2>
            <p className="text-muted-foreground text-lg mt-1">Review session and client intake</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-full text-white text-xl font-semibold shrink-0 from-mood-calm to-primary bg-gradient-to-br ring-2 ring-primary/20 overflow-hidden flex items-center justify-center">
            {therapist_avatar ? (
              <img
                src={therapist_avatar}
                alt={therapist_name}
                className="w-full h-full object-cover"
              />
            ) : (
              initials(therapist_name)
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-foreground">{therapist_name}</h2>
            <p className="text-sm text-primary">Therapist</p>
            <p className="text-xs text-muted-foreground mt-1">
              Speciality: {therapist_specialities.join(', ')}
            </p>
          </div>
        </div>

        {/* Scheduled Appointment */}
        <section className="mt-6 p-4 relative overflow-hidden rounded-2xl bg-card/70 border border-border/50 ">
          {/* Soft decorative glow */}
          <div className="absolute -top-24 -right-24 w-64 h-44 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-base font-semibold text-foreground mb-2">Scheduled Appointment</h3>
          <p className="text-xs text-muted-foreground">
            <strong>Date:</strong> {new Date(appointment?.scheduled_start).toLocaleDateString()}
          </p>
          <div className="flex flex-row">
            <p className="text-sm font-medium mt-1 mr-1">
              <strong>Time:</strong>
            </p>
            <p className="text-sm font-medium text-foreground mt-1 mr-1">
              {new Date(appointment?.scheduled_start).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              })}
            </p>{' '}
            -
            <p className="text-sm font-medium text-foreground mt-1 ml-1">
              {new Date(appointment?.scheduled_end).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              })}
            </p>
          </div>
        </section>

        {/* Client Intake Summary */}
        <section className="mt-8 relative overflow-hidden rounded-3xl border border-border/50 bg-card/70 backdrop-blur-xl p-6">
          {/* Soft decorative glow */}
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

          <h3 className="text-base font-semibold font-display text-foreground mb-6">
            Client Intake Summary
          </h3>

          <div className="space-y-6 text-sm relative z-10">
            {/* Reasons */}
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Reasons for visit
              </span>
              <div className="flex flex-wrap gap-2">
                {(reasons || []).map((reason) => (
                  <span
                    key={reason}
                    className="px-3 py-1 rounded-full text-xs bg-primary/30"
                    style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                  >
                    {reason}
                  </span>
                ))}
                <span
                  className="px-3 py-1 rounded-full text-xs bg-primary/30"
                  style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                >
                  {other_reason}
                </span>
              </div>
            </div>

            {/* Notes */}
            <div className="flex flex-col gap-2">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">
                Patient notes
              </span>
              <div className="rounded-2xl bg-primary/5 border border-primary/10 p-4 leading-relaxed text-primary/90">
                {description || 'No additional notes provided.'}
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Emotional state
                </p>
                <p className="font-semibold text-foreground">
                  {emotional_state || 'Not specified'}
                </p>
              </div>

              <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Session style
                </p>
                <p className="font-semibold text-foreground">{session_style || 'No preference'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Change Request Section */}
        {change_requests?.length > 0 && (
          <section className="mt-8 relative overflow-hidden rounded-3xl border border-border/50 bg-card/70 backdrop-blur-xl p-6">
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-primary/20 rounded-full blur-3xl pointer-events-none" />

            <h3 className="text-base font-semibold font-display text-foreground mb-6">
              Change Requests
            </h3>

            <div className="space-y-6 text-sm relative z-10">
              {change_requests.map((req) => (
                <div
                  key={req.id}
                  className="space-y-4 border-b border-border/40 pb-5 last:border-0"
                >
                  {/* Mode + Status */}
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-foreground">{req.mode}</p>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium
                    ${req.status === 'PENDING' && 'bg-yellow-100 text-yellow-700'}
                    ${req.status === 'APPROVED' && 'bg-green-100 text-green-700'}
                    ${req.status === 'REJECTED' && 'bg-red-100 text-red-700'}
                  `}
                    >
                      {req.status}
                    </span>
                  </div>

                  {/* Reason */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">
                      Reason
                    </span>
                    <p className="font-medium text-foreground leading-relaxed">
                      {req.reason || '—'}
                    </p>
                  </div>

                  {/* Details */}
                  <div className="flex flex-col gap-1">
                    <span className="text-xs uppercase tracking-widest text-muted-foreground">
                      Details
                    </span>
                    <p className="text-foreground/90">{req.details || 'No additional details'}</p>
                  </div>

                  {/* Proposed Slot */}
                  {req.proposed_slot && (
                    <div className="rounded-2xl bg-primary/5 border border-primary/10 p-4">
                      <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                        Proposed Slot
                      </p>

                      <p className="font-medium text-foreground">
                        {new Date(req.proposed_slot.start_time).toLocaleString()}→{' '}
                        {new Date(req.proposed_slot.end_time).toLocaleString()}
                      </p>
                    </div>
                  )}

                  {/* Metadata */}
                  <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                    <span>Mode: {req.mode}</span>
                    <span>Initiated by: {req.initiator_type}</span>
                    <span>Submitted: {new Date(req.submitted_at).toLocaleString()}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Package */}
        <section className="mt-6">
          <div className="mt-3 rounded-2xl p-4 bg-gradient-card border border-border flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center text-primary shadow-sm">
                <FaVideo className="w-6 h-6" />
              </div>

              <div>
                <p className="text-sm font-semibold">Video Call</p>
                <p className="text-xs text-muted-foreground">
                  Duration: {appointment?.slot.duration} minutes
                </p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold">${fee}</p>
              <p className={`text-xs font-medium ${paymentStatus.color}`}>{paymentStatus.label}</p>
            </div>
          </div>
        </section>

        {showVideoCallButton && (
          <div className="mt-6">
            <Button
              variant="lavender"
              size="lg"
              className="w-full flex justify-center py-3 rounded-full font-semibold"
              onClick={() => {
                // place your start call logic here
                alert('Starting video call (mock)');
              }}
            >
              <span className="inline-block mr-2">
                <FaVideo className="w-5 h-5" />
              </span>
              Video Call (Start at{' '}
              {new Date(appointment?.scheduled_start).toLocaleTimeString([], {
                hour: 'numeric',
                minute: '2-digit',
              })}
              )
            </Button>
          </div>
        )}
      </motion.div>
    </PageLayout>
  );
}

/* ---------- Helpers ---------- */
function initials(name = '') {
  return name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}
