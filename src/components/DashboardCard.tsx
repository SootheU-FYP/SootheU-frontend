import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';
import { cn } from '../lib/utils';

interface DashboardCardProps {
  title: string;
  description: string;
  icon: LucideIcon;
  gradient?: string;
  onClick?: () => void;
  delay?: number;
}

const DashboardCard = ({
  title,
  description,
  icon: Icon,
  gradient = 'from-primary to-primary-light',
  onClick,
  delay = 0,
}: DashboardCardProps) => {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'glass-card rounded-3xl p-6 text-left w-full',
        'hover:shadow-glow transition-shadow duration-300'
      )}
    >
      <div
        className={cn(
          'w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center mb-4',
          gradient
        )}
      >
        <Icon className="w-7 h-7 text-primary-foreground" strokeWidth={1.5} />
      </div>
      <h3 className="text-lg font-bold font-display text-foreground mb-1">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </motion.button>
  );
};

export default DashboardCard;
