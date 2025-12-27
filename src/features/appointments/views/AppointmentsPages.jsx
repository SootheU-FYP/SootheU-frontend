import AppointmentList from '../component/AppointmentList';

const sampleAppointments = [
  {
    id: 'a1',
    doctor: {
      name: 'Dr. Drake Boeson',
      specialty: 'Clinical Psychologist',
      hospital: 'MindCare Clinic, London',
      avatar: null,
    },
    schedule: {
      date: 'Today, December 22, 2024',
      time: '16:00 - 16:30',
    },
    status: 'upcoming',
    patientIntake: {
      reasons: ['Anxiety', 'Work stress'],
      otherReason: null,
      description: 'Persistent anxiety related to workload',
      emotionalState: 'Stressed',
      sessionStyle: 'Guided discussion',
    },
    package: {
      name: 'Video Call',
      price: 60,
      note: '30-minute online therapy session',
      paid: true,
    },
  },

  {
    id: 'a2',
    doctor: {
      name: 'Dr. Jenny Watson',
      specialty: 'Therapist',
      hospital: 'Wellness Center, New York',
      avatar: null,
    },
    schedule: {
      date: 'Today, December 22, 2024',
      time: '14:00 - 14:45',
    },
    status: 'upcoming',
    patientIntake: {
      reasons: ['Depression'],
      otherReason: 'Social withdrawal',
      description: 'Low mood and lack of motivation',
      emotionalState: 'Low',
      sessionStyle: 'Open conversation',
    },
    package: {
      name: 'Video Call',
      price: 75,
      note: '45-minute therapy session',
      paid: true,
    },
  },

  {
    id: 'a3',
    doctor: {
      name: 'Dr. Aidan Allende',
      specialty: 'Counseling Psychologist',
      hospital: 'Serenity Hospital, Toronto',
      avatar: null,
    },
    schedule: {
      date: 'December 14, 2024',
      time: '15:00 - 15:30',
    },
    status: 'completed',
    patientIntake: {
      reasons: ['Academic pressure'],
      otherReason: null,
      description: 'Stress due to final year project deadlines',
      emotionalState: 'Overwhelmed',
      sessionStyle: 'Problem-solving',
    },
    package: {
      name: 'Video Call',
      price: 50,
      note: 'Completed session',
      paid: true,
    },
  },

  {
    id: 'a4',
    doctor: {
      name: 'Dr. Quinn Slatter',
      specialty: 'Psychiatrist',
      hospital: 'Hope Mental Health Center, Berlin',
      avatar: null,
    },
    schedule: {
      date: 'November 10, 2024',
      time: '09:00 - 09:30',
    },
    status: 'cancelled',
    cancellation: {
      reason: 'Patient unavailable',
      cancelledBy: 'patient',
      cancelledAt: 'November 9, 2024',
    },
    patientIntake: {
      reasons: ['Sleep disorder'],
      otherReason: null,
      description: 'Difficulty maintaining sleep',
      emotionalState: 'Tired',
      sessionStyle: 'Assessment',
    },
    package: {
      name: 'Video Call',
      price: 55,
      note: 'Cancelled session',
      paid: false,
    },
  },

  {
    id: 'a5',
    doctor: {
      name: 'Dr. Iker Holl',
      specialty: 'Behavioral Therapist',
      hospital: 'CalmSpace Clinic, Amsterdam',
      avatar: null,
    },
    schedule: {
      date: 'November 22, 2024',
      time: '09:00 - 09:30',
    },
    status: 'rescheduled',
    reschedule: {
      oldDate: 'November 20, 2024',
      newDate: 'November 22, 2024',
      reason: 'Doctor unavailable',
    },
    patientIntake: {
      reasons: ['Anger management'],
      otherReason: null,
      description: 'Difficulty controlling emotional responses',
      emotionalState: 'Frustrated',
      sessionStyle: 'CBT-based',
    },
    package: {
      name: 'Video Call',
      price: 65,
      note: 'Rescheduled session',
      paid: true,
    },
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
