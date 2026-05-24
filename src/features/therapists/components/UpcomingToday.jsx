import { motion } from 'framer-motion';
import { Calendar, Clock } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

export default function UpcomingToday() {
  const { dashboardData, loading, refreshing } = useDashboard();
  const appointments = dashboardData?.upcomingToday || [];

  if (loading && !dashboardData) {
    return (
      <div className="bg-card rounded-2xl p-6 border border-border">
        <div className="h-6 w-48 bg-muted rounded animate-pulse mb-4" />
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 bg-muted rounded-xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-card rounded-2xl p-6 border border-border shadow-soft transition-opacity duration-200 ${refreshing ? 'opacity-60' : ''}`}
    >
      <div className="flex items-center gap-2 mb-5">
        <Calendar className="w-5 h-5 text-primary" />
        <h3 className="text-xl font-semibold text-foreground">Today&apos;s Upcoming Appointments</h3>
      </div>

      {appointments.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">No more appointments scheduled for today</p>
      ) : (
        <div className="space-y-3">
          {appointments.map((apt, idx) => (
            <motion.div
              key={apt.appointmentId}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.06 }}
              className="flex items-center justify-between p-4 rounded-xl bg-secondary/60 hover:bg-primary/5 border border-transparent hover:border-primary/20 transition-all"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary font-bold">
                  {apt.clientName?.charAt(0) || '?'}
                </div>
                <div>
                  <p className="font-semibold text-foreground">{apt.clientName}</p>
                  <p className="text-xs text-muted-foreground capitalize">{apt.status?.toLowerCase()}</p>
                </div>
              </div>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Clock className="w-4 h-4" />
                {apt.getFormattedTime()}
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </motion.div>
  );
}
