import React from 'react';
import { motion } from 'framer-motion';
import PageLayout from '../../../components/PageLayout';
import TherapistCalendar from '../components/TherapistCalendar';

function TherapistCalendarPage() {
  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          My <span className="text-primary">Calendar</span>
        </h1>
        <p className="text-muted-foreground">View and manage your appointments</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-card rounded-2xl p-6 shadow-soft"
      >
        <TherapistCalendar />
      </motion.div>
    </PageLayout>
  );
}

export default TherapistCalendarPage;
