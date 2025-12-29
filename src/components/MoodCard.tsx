import { motion } from 'framer-motion';
import { cn } from '../lib/utils';

interface MoodCardProps {
  emoji: string;
  label: string;
  color: string;
  isSelected?: boolean;
  onClick?: () => void;
}

const MoodCard = ({ emoji, label, color, isSelected, onClick }: MoodCardProps) => {
  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -4 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={cn(
        'flex flex-col items-center gap-2 p-4 rounded-2xl transition-all duration-300 border-2',
        isSelected
          ? 'border-primary bg-primary/10 shadow-glow'
          : 'border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card'
      )}
    >
      <motion.span
        className="text-4xl"
        animate={isSelected ? { scale: [1, 1.2, 1] } : {}}
        transition={{ duration: 0.3 }}
      >
        {emoji}
      </motion.span>
      <span
        className={cn(
          'text-sm font-medium transition-colors',
          isSelected ? 'text-primary' : 'text-muted-foreground'
        )}
      >
        {label}
      </span>
      <div
        className={cn('w-8 h-1 rounded-full transition-all', color)}
        style={{ opacity: isSelected ? 1 : 0.5 }}
      />
    </motion.button>
  );
};

export default MoodCard;
