import AppointmentList from '../component/AppointmentList';

const sampleAppointments = [
  {
    id: 'a1',
    doctorName: 'Dr. Drake Boeson',
    date: 'Today',
    time: '16:00 PM',
    status: 'upcoming',
  },
  {
    id: 'a2',
    doctorName: 'Dr. Jenny Watson',
    date: 'Today',
    time: '14:00 PM',
    status: 'upcoming',
  },
  {
    id: 'a3',
    doctorName: 'Dr. Aidan Allende',
    date: 'Dec 14, 2024',
    time: '15:00 PM',
    status: 'completed',
  },
  {
    id: 'a4',
    doctorName: 'Dr. Quinn Slatter',
    date: 'Nov 10, 2024',
    time: '09:00 AM',
    status: 'cancelled',
  },
  {
    id: 'a5',
    doctorName: 'Dr. Iker Holl',
    date: 'Nov 22, 2024',
    time: '09:00 AM',
    status: 'rescheduled',
  },
];

export default function AppointmentsPage() {
  const onCancel = (a) => {
    console.log('Cancel', a.id);
    // call api, optimistically update list, etc
  };
  const onReschedule = (a) => {
    console.log('Reschedule', a.id);
    // navigate to reschedule flow
  };
  const onView = (a) => {
    console.log('View', a.id);
  };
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
      onCancel={onCancel}
      onReschedule={onReschedule}
      onView={onView}
      onBookAgain={onBookAgain}
      onLeaveReview={onLeaveReview}
    />
  );
}
