import ReasonForm from '../component/ReasonForm';
import { useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
export default function RescheduleAppointment() {
  const { appointmentId } = useParams();
  const navigate = useNavigate();
  const rescheduleOptions = [
    { id: 'schedule_clash', label: "I'm having a schedule clash" },
    { id: 'not_available', label: "I'm not available on schedule" },
    { id: 'activity', label: "I have a task I can't leave" },
    { id: 'no_tell', label: "I don't want to tell" },
    { id: 'others', label: 'Others', needsDetails: true },
  ];
  const handleSubmit = async (payload) => {
    await fetch(`/api/appointments/${appointmentId}/reschedule-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    // ✅ move to time selection, NOT success
    navigate(`/appointments/${appointmentId}/reschedule/time`);
  };

  return (
    <>
      <PageLayout>
        <ReasonForm
          mode="reschedule"
          options={rescheduleOptions}
          onBack={() => navigate(-1)}
          onSubmit={handleSubmit}
          submitLabel="Next"
        />
      </PageLayout>
    </>
  );
}
