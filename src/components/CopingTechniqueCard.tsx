import { motion } from 'framer-motion';
import { LucideIcon, Clock, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface CopingTechniqueCardProps {
  title: string;
  category: string;
  duration: string;
  icon: LucideIcon;
  bgColor: string;
  onClick?: () => void;
}

const CopingTechniqueCard = ({
  title,
  category,
  duration,
  icon: Icon,
  bgColor,
  onClick,
}: CopingTechniqueCardProps) => {
  return (
    <motion.button
      whileHover={{ x: 4 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className={cn(
        'flex items-center gap-4 p-4 rounded-2xl bg-card/50 border border-border/50',
        'hover:border-primary/30 hover:bg-card transition-all duration-300 w-full text-left'
      )}
    >
      <div
        className={cn('w-12 h-12 rounded-xl flex items-center justify-center shrink-0', bgColor)}
      >
        <Icon className="w-6 h-6 text-primary-foreground" strokeWidth={1.5} />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="font-semibold font-display text-foreground truncate">{title}</h4>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-xs text-muted-foreground bg-secondary px-2 py-0.5 rounded-full">
            {category}
          </span>
          <span className="flex items-center gap-1 text-xs text-muted-foreground">
            <Clock className="w-3 h-3" />
            {duration}
          </span>
        </div>
      </div>

      <ChevronRight className="w-5 h-5 text-muted-foreground shrink-0" />
    </motion.button>
  );
};

export default CopingTechniqueCard;
