import { FaCircleArrowLeft } from 'react-icons/fa6';
import { FaVideo } from 'react-icons/fa';
import { useParams, useNavigate } from 'react-router-dom';
import { sampleAppointments } from '../models/Appointments.model';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
export default function AppointmentDetail() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const appointment = sampleAppointments.find((a) => a.id === appointmentId);
  const {
    doctor: { name: doctorName, specialty, hospital, avatar: doctorAvatar } = {},
    schedule: { date, time } = {},
    patientIntake = {},
    package: pkg = {},
  } = appointment || {};

  const { reasons = [], otherReason, description, emotionalState, sessionStyle } = patientIntake;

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
          <div className="w-20 h-20 rounded-full bg-primary/15 ring-2 ring-primary/20 overflow-hidden flex items-center justify-center text-primary font-semibold">
            {doctorAvatar ? (
              <img src={doctorAvatar} alt={doctorName} className="w-full h-full object-cover" />
            ) : (
              initials(doctorName)
            )}
          </div>

          <div>
            <h2 className="text-lg font-semibold text-base text-foreground">{doctorName}</h2>
            <p className="text-sm text-primary">{specialty}</p>
            <p className="text-xs text-muted-foreground mt-1">{hospital}</p>
          </div>
        </div>

        {/* Scheduled Appointment */}
        <section className="mt-6 p-4 relative overflow-hidden rounded-2xl bg-card/70 border border-border/50 ">
          {/* Soft decorative glow */}
          <div className="absolute -top-24 -right-24 w-64 h-44 bg-primary/20 rounded-full blur-3xl pointer-events-none" />
          <h3 className="text-base font-semibold text-foreground mb-2">Scheduled Appointment</h3>
          <p className="text-xs text-muted-foreground">{date}</p>
          <p className="text-sm font-medium text-foreground mt-1">{time}</p>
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
              <p className="font-medium text-foreground leading-relaxed">
                {[...reasons, otherReason].filter(Boolean).join(', ') || '—'}
              </p>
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
                <p className="font-semibold text-foreground">{emotionalState || 'Not specified'}</p>
              </div>

              <div className="rounded-2xl border border-border/50 bg-background/60 p-4">
                <p className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
                  Session style
                </p>
                <p className="font-semibold text-foreground">{sessionStyle || 'No preference'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Package */}
        <section className="mt-6">
          <div className="mt-3 rounded-2xl p-4 bg-gradient-card border border-border flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-xl bg-primary/15 flex items-center justify-center text-primary shadow-sm">
                <FaVideo className="w-6 h-6" />
              </div>

              <div>
                <p className="text-sm font-semibold">{pkg.name}</p>
                <p className="text-xs text-muted-foreground">{pkg.note}</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-sm font-semibold">${pkg.price}</p>
              <p className={`text-xs ${pkg.paid ? 'text-green-600' : 'text-orange-500'}`}>
                {pkg.paid ? 'Paid' : 'Pending'}
              </p>
            </div>
          </div>
        </section>

        {/* Primary CTA */}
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
            Video Call (Start at {time} )
          </Button>
        </div>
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
