import { motion } from 'framer-motion';
import AppointmentList from '../component/AppointmentList';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { getAppointmentsByStatus } from '../controllers/Appointments.controller';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { Plus } from 'lucide-react';

export default function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const onBookAgain = () => {
    navigate('/appointments/book/time');
  };

  const onLeaveReview = () => {
    navigate('/feedback');
  };

  const fetchAppointments = async (status) => {
    try {
      setLoading(true);
      const data = await getAppointmentsByStatus(status);

      setAppointments(data);
    } catch (error) {
      console.error('Failed to fetch appointments:', error);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    fetchAppointments('SCHEDULED');
  }, []);

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
              My Appointments
            </h1>
            <p className="text-muted-foreground text-lg">
              Manage your scheduled and past therapy sessions
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        <AppointmentListStyled
          appointments={appointments}
          loading={loading}
          initialMode="SCHEDULED"
          onStatusChange={fetchAppointments}
          onCancel={(appointment) => navigate(`/appointments/${appointment.id}/cancel`)}
          onReschedule={(appointment) =>
            navigate(`/appointments/${appointment.id}/reschedule/time`)
          }
          onView={(appointment) => navigate(`/appointments/${appointment.id}`)}
          onFillIntake={(appointment) => navigate(`/appointments/${appointment.id}/book/intake`)}
          onPayment={(appointment) => navigate(`/appointments/${appointment.id}/book/payment`)}
          onBookAgain={onBookAgain}
          onLeaveReview={onLeaveReview}
        />
      </motion.div>
    </PageLayout>
  );
}

function AppointmentListStyled({
  appointments,
  loading,
  initialMode,
  onStatusChange,
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
  onFillIntake,
  onPayment,
}) {
  return (
    <AppointmentList
      appointments={appointments}
      loading={loading}
      initialMode={initialMode}
      onStatusChange={onStatusChange}
      onCancel={onCancel}
      onReschedule={onReschedule}
      onView={onView}
      onBookAgain={onBookAgain}
      onLeaveReview={onLeaveReview}
      onFillIntake={onFillIntake}
      onPayment={onPayment}
    />
  );
}
