import { useState } from 'react';
import { motion } from 'framer-motion';
import MyAppointmentTabs from './MyAppointmentTabs';
import AppointmentCard from './AppointmentCard';
import EmptyState from './EmptyState';

export default function AppointmentList({
  appointments = [],
  loading = false,
  initialMode = 'SCHEDULED',
  onStatusChange,
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
  onFillIntake,
  onPayment,
}) {
  const [mode, setMode] = useState(initialMode);

  return (
    <div>
      <MyAppointmentTabs
        value={mode}
        onChange={(status) => {
          setMode(status);
          onStatusChange?.(status);
        }}
      />
      <div className="border-b border-accent"></div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-4">
        {loading ? (
          <div className="relative p-16">
            <div className="absolute inset-0 bg-white/60 backdrop-blur-sm z-10 flex items-center justify-center">
              <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin" />
            </div>
          </div>
        ) : appointments.length === 0 ? (
          <EmptyState mode={mode} />
        ) : (
          appointments.map((a, index) => (
            <motion.div
              key={a.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <AppointmentCard
                appt={a}
                mode={mode}
                onCancel={() => onCancel?.(a)}
                onReschedule={() => onReschedule?.(a)}
                onView={() => onView(a)}
                onBookAgain={() => onBookAgain?.(a)}
                onLeaveReview={() => onLeaveReview?.(a)}
                onFillIntake={() => onFillIntake?.(a)}
                onPayment={() => onPayment?.(a)}
              />
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
