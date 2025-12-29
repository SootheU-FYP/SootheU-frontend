import { motion } from 'framer-motion';
import AppointmentList from '../component/AppointmentList';
import { useNavigate } from 'react-router-dom';
import { sampleAppointments } from '../models/Appointments.model';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { Plus } from 'lucide-react';

export default function AppointmentsPage() {
  const navigate = useNavigate();

  const onBookAgain = () => {
    navigate('/appointments/book/time');
  };

  const onLeaveReview = () => {
    navigate('/feedback');
  };

  return (
    <PageLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              My Appointments
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your upcoming and past therapy sessions
            </p>
          </div>
          <Button variant="lavender" onClick={() => navigate('/appointments/book/time')}>
            <Plus className="w-4 h-4 mr-2" />
            Book New
          </Button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        <AppointmentListStyled
          appointments={sampleAppointments}
          initialMode="upcoming"
          onCancel={(appointment) => navigate(`/appointments/${appointment.id}/cancel`)}
          onReschedule={(appointment) => navigate(`/appointments/${appointment.id}/reschedule`)}
          onView={(appointment) => navigate(`/appointments/${appointment.id}`)}
          onBookAgain={onBookAgain}
          onLeaveReview={onLeaveReview}
        />
      </motion.div>
    </PageLayout>
  );
}

function AppointmentListStyled({
  appointments,
  initialMode,
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
}) {
  return (
    <AppointmentList
      appointments={appointments}
      initialMode={initialMode}
      onCancel={onCancel}
      onReschedule={onReschedule}
      onView={onView}
      onBookAgain={onBookAgain}
      onLeaveReview={onLeaveReview}
    />
  );
}
