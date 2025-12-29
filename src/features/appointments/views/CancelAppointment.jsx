import { useState } from 'react';
import ReasonForm from '../component/ReasonForm';
import AppointmentStatus from '../component/AppointmentStatus';
import { useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
export default function CancelAppointment() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const [showStatus, setShowStatus] = useState(false);
  const [error, setError] = useState(null);

  const cancelOptions = [
    { id: 'change_doctor', label: 'I want to change to another doctor' },
    { id: 'change_package', label: 'I want to change package' },
    { id: 'dont_consult', label: "I don't want to consult" },
    { id: 'recovered', label: 'I have recovered from the disease' },
    { id: 'found_medicine', label: 'I have found a suitable medicine' },
    { id: 'just_cancel', label: 'I just want to cancel' },
    { id: 'no_tell', label: "I don't want to tell" },
    { id: 'others', label: 'Others', needsDetails: true },
  ];

  const handleSubmit = async (payload) => {
    try {
      await fetch(`/api/appointments/${appointmentId}/cancel`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      setShowStatus(true);
    } catch (e) {
      setError(e);
    }
  };

  return (
    <>
      <PageLayout>
        <ReasonForm
          mode="cancel"
          options={cancelOptions}
          onBack={() => navigate(-1)}
          onSubmit={handleSubmit}
          submitLabel="Submit"
        />

        {showStatus && (
          <AppointmentStatus
            status="success"
            title="Cancel Appointment Success!"
            description="Your appointment has been cancelled successfully."
            primaryAction={{
              label: 'OK',
              onClick: () => navigate('/appointments'),
            }}
          />
        )}

        {error && (
          <AppointmentStatus
            status="error"
            title="Cancellation Failed"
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
