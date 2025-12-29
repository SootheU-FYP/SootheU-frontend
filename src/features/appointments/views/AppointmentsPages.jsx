import AppointmentList from '../component/AppointmentList';
import { useNavigate } from 'react-router-dom';
import { sampleAppointments } from '../models/Appointments.model';
export default function AppointmentsPage() {
  const navigate = useNavigate();
  const onBookAgain = (a) => {
    console.log('BookAgain', a.id);
  };
  const onLeaveReview = (a) => {
    console.log('LeaveReview', a.id);
  };
  return (
    <AppointmentList
      appointments={sampleAppointments}
      initialMode="upcoming"
      onCancel={(appointment) => navigate(`/appointments/${appointment.id}/cancel`)}
      onReschedule={(appointment) => navigate(`/appointments/${appointment.id}/reschedule`)}
      onView={(appointment) => navigate(`/appointments/${appointment.id}`)}
      onBookAgain={onBookAgain}
      onLeaveReview={onLeaveReview}
    />
  );
}
