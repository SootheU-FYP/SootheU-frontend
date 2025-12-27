import ReasonForm from '../component/ReasonForm.jsx';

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

export default function CancelAppointment({ appointmentId, router }) {
  const handleSubmit = async (payload) => {
    // payload contains reasonId, details, timestamp, mode
    // call your backend API e.g. POST /appointments/:id/cancel
    await fetch(`/api/appointments/${appointmentId}/cancel`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    // navigate away or show confirmation
    router.push('/appointments');
  };

  return (
    <ReasonForm
      mode="cancel"
      options={cancelOptions}
      onBack={() => router.back()}
      onSubmit={handleSubmit}
      submitLabel="Submit"
    />
  );
}
