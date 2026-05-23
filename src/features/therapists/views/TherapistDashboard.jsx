import { motion } from 'framer-motion';
import { useAuth } from '../../../context/AuthContext';
import { useDashboard } from '../context/DashboardContext';
import VisitsCard from '../components/VisitsCard';
import TodayStatsGrid from '../components/TodayStatsGrid';
import UpcomingToday from '../components/UpcomingToday';
import PageLayout from '../../../components/PageLayout';
import { RefreshCw, AlertCircle } from 'lucide-react';

function TherapistDashboard() {
  const { user } = useAuth();
  const { loading, error, refreshDashboard, refreshing } = useDashboard();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning';
    if (hour < 17) return 'Good Afternoon';
    return 'Good Evening';
  };

  const therapistName = user?.name || user?.first_name || 'Therapist';

  if (error) {
    return (
      <PageLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px]">
          <AlertCircle className="w-16 h-16 text-destructive mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Unable to Load Dashboard</h2>
          <p className="text-muted-foreground mb-4">{error}</p>
          <button
            type="button"
            onClick={refreshDashboard}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-lg hover:opacity-90 transition"
          >
            Try Again
          </button>
        </div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <div className="flex justify-between items-start mb-6 flex-wrap gap-4">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
            {getGreeting()}, <span className="text-primary">{therapistName}</span>
          </h1>
          <p className="text-muted-foreground">Here&apos;s your practice at a glance for today</p>
        </motion.div>

        <motion.button
          type="button"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          onClick={refreshDashboard}
          disabled={loading || refreshing}
          className="p-2.5 rounded-xl bg-secondary hover:bg-muted transition disabled:opacity-50"
          aria-label="Refresh dashboard"
        >
          <RefreshCw className={`w-5 h-5 text-primary ${loading || refreshing ? 'animate-spin' : ''}`} />
        </motion.button>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.08 }}
        className="space-y-6"
      >
        <VisitsCard />
        <TodayStatsGrid />
        <UpcomingToday />
      </motion.div>
    </PageLayout>
  );
}

export default TherapistDashboard;
