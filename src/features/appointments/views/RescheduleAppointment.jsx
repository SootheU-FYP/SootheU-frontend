import ReasonForm from '../component/ReasonForm';
import AppointmentStatus from '../component/AppointmentStatus';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
import { confirmReschedule } from '../controllers/Appointments.controller';

export default function RescheduleAppointment() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [showStatus, setShowStatus] = useState(false);
  const [error, setError] = useState(null);
  const rescheduleOptions = [
    { id: 'schedule_clash', label: "I'm having a schedule clash" },
    { id: 'not_available', label: "I'm not available on schedule" },
    { id: 'activity', label: "I have a task I can't leave" },
    { id: 'no_tell', label: "I don't want to tell" },
    { id: 'others', label: 'Others', needsDetails: true },
  ];
  const handleSubmit = async (payload) => {
    try {
      await confirmReschedule({
        appointmentId,
        reason: payload.reasonText,
        details: payload.details,
      });

      setShowStatus(true);
      setError(null);
    } catch (e) {
      console.error('Reschedule confirmation failed:', e);
      setError(e);
    }
  };

  return (
    <>
      <PageLayout>
        <ReasonForm
          mode="reschedule"
          options={rescheduleOptions}
          onBack={() => navigate(-1)}
          onSubmit={handleSubmit}
        />

        {showStatus && (
          <AppointmentStatus
            status="success"
            title="Rescheduling Success!"
            description="Your appointment has been successfully rescheduled."
            primaryAction={{
              label: 'View Appointment',
              onClick: () => navigate(`/appointments/${appointmentId}`),
            }}
          />
        )}

        {error && (
          <AppointmentStatus
            status="error"
            title="Rescheduling Failed"
            description="Something went wrong. Please try again."
            primaryAction={{
              label: 'Try Again',
              onClick: () => setError(null),
            }}
            secondaryAction={{
              label: 'Go Back',
              onClick: () => navigate(-1),
            }}
          />
        )}
      </PageLayout>
    </>
  );
}
