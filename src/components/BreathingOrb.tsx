import { motion } from 'framer-motion';

interface BreathingOrbProps {
  className?: string;
}

const BreathingOrb = ({ className = '' }: BreathingOrbProps) => {
  return (
    <div className={`relative flex items-center justify-center ${className}`}>
      {/* Outer glow layers */}
      <motion.div
        className="absolute w-80 h-80 rounded-full bg-primary/10 blur-3xl"
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute w-64 h-64 rounded-full bg-primary/20 blur-2xl"
        animate={{
          scale: [1, 1.25, 1],
          opacity: [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: 0.2,
        }}
      />

      {/* Main orb */}
      <motion.div
        className="relative w-48 h-48 rounded-full gradient-lavender shadow-glow-lg"
        animate={{
          scale: [1, 1.15, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        {/* Inner glow */}
        <div className="absolute inset-4 rounded-full bg-primary-foreground/20 blur-xl" />

        {/* Highlight */}
        <div className="absolute top-6 left-8 w-12 h-8 rounded-full bg-primary-foreground/30 blur-md transform -rotate-45" />
      </motion.div>

      {/* Floating particles */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-primary/40"
          style={{
            left: `${30 + i * 10}%`,
            top: `${20 + i * 12}%`,
          }}
          animate={{
            y: [-10, 10, -10],
            x: [-5, 5, -5],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 3 + i * 0.5,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.3,
          }}
        />
      ))}
    </div>
  );
};

export default BreathingOrb;
