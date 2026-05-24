import { motion } from 'framer-motion';
import { DollarSign, CheckCircle, Clock, XCircle, UserX } from 'lucide-react';
import { useDashboard } from '../context/DashboardContext';

const statCards = [
  { key: 'todayRevenue', label: "Today's Revenue", icon: DollarSign, format: (v) => `$${v.toFixed(2)}` },
  { key: 'completed', label: 'Completed', icon: CheckCircle },
  { key: 'scheduled', label: 'Scheduled', icon: Clock },
  { key: 'cancelled', label: 'Cancelled', icon: XCircle },
  { key: 'noShow', label: 'No Show', icon: UserX },
];

export default function TodayStatsGrid() {
  const { dashboardData, loading, refreshing } = useDashboard();
  const stats = dashboardData?.stats;

  if (loading && !dashboardData) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {statCards.map((_, i) => (
          <div key={i} className="h-24 rounded-2xl bg-muted animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div
      className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 transition-opacity duration-200 ${refreshing ? 'opacity-60' : ''}`}
    >
      {statCards.map((card, index) => {
        const Icon = card.icon;
        const raw = stats?.[card.key] ?? 0;
        const value = card.format ? card.format(Number(raw)) : raw;

        return (
          <motion.div
            key={card.key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
            className="bg-card rounded-2xl p-4 border border-border shadow-soft"
          >
            <div className="flex items-center gap-2 mb-2">
              <Icon className="w-4 h-4 text-primary" />
              <span className="text-xs text-muted-foreground font-medium">{card.label}</span>
            </div>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </motion.div>
        );
      })}
    </div>
  );
}
