import { RiEdit2Fill } from 'react-icons/ri';
import AppointmentStatus from '../component/AppointmentStatus';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate, useParams } from 'react-router-dom';
import { useState, useEffect } from 'react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
import { getAppointmentDetail } from '../controllers/Appointments.controller';

export default function BookAppointmentReviewScreen() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();

  const [status, setStatus] = useState(null);
  const [appointment, setAppointment] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchAppointment = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await getAppointmentDetail(appointmentId);
        setAppointment(data);
      } catch (err) {
        console.error('Failed to load appointment detail:', err);
        setError('Failed to load appointment details.');
      } finally {
        setLoading(false);
      }
    };

    if (appointmentId) {
      fetchAppointment();
    }
  }, [appointmentId]);

  const onConfirm = async () => {
    setStatus('success');
  };

  // Safe fallbacks for null fields
  const therapistName = appointment?.therapist_name || '—';
  const therapistSpecialities = appointment?.therapist_specialities || [];
  const scheduledStart = appointment?.scheduled_start;
  const scheduledEnd = appointment?.scheduled_end;
  const fee = appointment?.fee || '0.00';

  const intakeForm = appointment?.intake_form ?? {};
  const latestPayment = appointment?.latest_payment ?? {};
  const therapist_avatar = appointment?.slot?.therapist?.avatar_url;

  const appointmentDetails = scheduledStart
    ? [
        { label: 'Date', value: new Date(scheduledStart).toLocaleDateString() },
        {
          label: 'Day',
          value: new Date(scheduledStart).toLocaleDateString('en-US', { weekday: 'long' }),
        },
        {
          label: 'Start Time',
          value: new Date(scheduledStart).toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
        {
          label: 'End Time',
          value: new Date(scheduledEnd).toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
          }),
        },
        {
          label: 'Duration',
          value: `${appointment?.slot?.duration || 0} mins`,
        },
        { label: 'Status', value: appointment?.status || '—' },
      ]
    : [];

  if (loading) {
    return (
      <PageLayout>
        <div className="absolute inset-0 flex items-center justify-center gradient-soft">
          <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
      </PageLayout>
    );
  }

  if (error) {
    return (
      <PageLayout>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-red-500">{error}</div>
        </div>
      </PageLayout>
    );
  }
  return (
    <>
      <PageLayout>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          {/* HEADER */}
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2">
              <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
            </button>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Review & Confirm
            </h2>
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 relative">
            {/* LEFT COLUMN */}
            <div className="space-y-5 md:pr-8">
              {/* Doctor Info */}
              <div className="p-5 rounded-xl bg-primary/10 shadow-sm flex gap-4 items-center">
                <div className="w-20 h-20 rounded-full text-white text-xl font-semibold shrink-0 from-mood-calm to-primary bg-gradient-to-br ring-2 ring-primary/20 overflow-hidden flex items-center justify-center">
                  {therapist_avatar ? (
                    <img
                      src={therapist_avatar}
                      alt={therapistName}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    initials(therapistName)
                  )}
                </div>
                <div>
                  <div className="font-semibold text-base text-foreground">{therapistName}</div>
                  <div className="text-sm text-primary">Therapist</div>
                  <div className="text-xs text-muted-foreground mt-1">
                    <strong>Specialities:</strong>{' '}
                    {therapistSpecialities.length > 0
                      ? therapistSpecialities.join(', ')
                      : 'No specialities listed'}
                  </div>
                </div>
              </div>

              {/* Appointment Details */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <h3 className="font-bold text-base pb-5">Appoinment Details</h3>
                <div className="text-sm space-y-2">
                  {appointmentDetails.map((item) => (
                    <div key={item.label} className="flex justify-between">
                      <span className="uppercase text-muted-foreground">{item.label}</span>
                      <span className="font-medium">{item.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* DIVIDER */}
            <div className="hidden md:block absolute left-1/2 top-0 h-full border-l border-gray-200" />

            {/* RIGHT COLUMN */}
            <div className="space-y-5 md:pl-8 mt-6 md:mt-0">
              {/* Client Intake */}
              <div className="p-5 rounded-xl bg-white shadow-sm space-y-4">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-base">Client Intake Summary</h3>
                  <button className="text-xs text-primary underline">
                    <RiEdit2Fill size={20} className="inline mb-0.5" />
                  </button>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1 uppercase">Reasons for visit</div>
                  <div className="flex flex-wrap gap-2">
                    {(intakeForm.reasons || []).map((reason) => (
                      <span
                        key={reason}
                        className="px-3 py-1 rounded-full text-xs bg-primary/30"
                        style={{ boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
                      >
                        {reason}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs text-gray-500 mb-1 uppercase">Patient notes</div>
                  <div className="rounded-2xl bg-primary/5 border border-primary/10 p-4 leading-relaxed text-primary/90">
                    {intakeForm.description || 'No additional notes provided.'}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="text-gray-500 text-xs uppercase">Emotional state</div>
                    <div className="font-medium text-[#310b5a]">
                      {intakeForm.emotional_state || 'Not specified'}
                    </div>
                  </div>
                  <div>
                    <div className="text-gray-500 text-xs uppercase">Session style</div>
                    <div className="font-medium text-[#310b5a]">
                      {intakeForm.session_style || 'Not specified'}
                    </div>
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="p-5 rounded-xl bg-white shadow-sm">
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-bold text-base">Total</span>
                  <span className="font-semibold text-[#310b5a]">${fee}</span>
                </div>
                <div className="text-xs text-gray-400">
                  Payment status: {latestPayment?.status || 'Not available'}
                </div>
              </div>
            </div>
          </div>

          {/* CTA */}
          <Button
            onClick={onConfirm}
            variant="lavender"
            size="lg"
            className="w-full mt-8 rounded-full font-semibold"
          >
            Confirm & Book
          </Button>
        </motion.div>
        {status === 'success' && (
          <AppointmentStatus
            status="success"
            title="Congratulations!"
            description="Your appointment has been successfully booked."
            primaryAction={{
              label: 'View Appointment',
              onClick: () => navigate(`/appointments/`), // Navigate to appointment detail page with ID when backend is ready
            }}
          />
        )}
      </PageLayout>
    </>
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
