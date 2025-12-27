import ReasonForm from '../component/ReasonForm';

const rescheduleOptions = [
  { id: 'schedule_clash', label: "I'm having a schedule clash" },
  { id: 'not_available', label: "I'm not available on schedule" },
  { id: 'activity', label: "I have a task I can't leave" },
  { id: 'no_tell', label: "I don't want to tell" },
  { id: 'others', label: 'Others', needsDetails: true },
];

export default function RescheduleAppointment({ appointmentId, router }) {
  const handleSubmit = async (payload) => {
    // call backend to set status to "reschedule requested"
    await fetch(`/api/appointments/${appointmentId}/reschedule-request`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    // navigate to rescheduling flow (choose new slot)
    router.push(`/appointments/${appointmentId}/choose-new-slot`);
  };

  return (
    <ReasonForm
      mode="reschedule"
      options={rescheduleOptions}
      onBack={() => router.back()}
      onSubmit={handleSubmit}
      submitLabel="Next"
    />
  );
}
