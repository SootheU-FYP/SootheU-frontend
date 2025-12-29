import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import MyAppointmentTabs from './MyAppointmentTabs';
import AppointmentCard from './AppointmentCard';
import EmptyState from './EmptyState';

export default function AppointmentList({
  appointments = [],
  initialMode = 'upcoming',
  onCancel,
  onReschedule,
  onView,
  onBookAgain,
  onLeaveReview,
}) {
  const [mode, setMode] = useState(initialMode);

  const filtered = useMemo(
    () => appointments.filter((a) => a.status === mode),
    [appointments, mode]
  );

  return (
    <div>
      <MyAppointmentTabs value={mode} onChange={setMode} />
      <div className="border-b border-accent"></div>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 space-y-4">
        {filtered.length === 0 ? (
          <EmptyState mode={mode} />
        ) : (
          filtered.map((a, index) => (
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
              />
            </motion.div>
          ))
        )}
      </motion.div>
    </div>
  );
}
