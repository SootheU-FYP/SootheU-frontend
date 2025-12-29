import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { Heart, Brain, Sparkles, ArrowRight } from 'lucide-react';

interface OnboardingScreenProps {
  step: number;
  onNext: () => void;
  onSkip: () => void;
}

const onboardingData = [
  {
    icon: Heart,
    title: 'Welcome to SootheU',
    description:
      "Your personal sanctuary for emotional wellness. Take a deep breath—you've taken the first step toward understanding yourself better.",
    gradient: 'from-primary via-primary-light to-lavender-glow',
  },
  {
    icon: Brain,
    title: 'Track Your Emotions',
    description:
      'Log your daily moods and discover patterns. Understanding your emotional landscape is the key to growth and healing.',
    gradient: 'from-mood-calm via-primary to-primary-light',
  },
  {
    icon: Sparkles,
    title: 'Find Your Calm',
    description:
      'Access guided coping techniques, connect with therapists, and build your emotional toolkit—all in one soothing space.',
    gradient: 'from-primary-light via-primary to-mood-calm',
  },
];

const OnboardingScreen = ({ step, onNext, onSkip }: OnboardingScreenProps) => {
  const currentData = onboardingData[step];
  const Icon = currentData.icon;
  const isLastStep = step === onboardingData.length - 1;

  return (
    <div className="min-h-screen gradient-soft flex flex-col items-center justify-center p-6 overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-primary-light/20 blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], rotate: [0, -90, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
        />
      </div>

      {/* Skip button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="absolute top-8 right-8 text-muted-foreground hover:text-foreground transition-colors font-display font-medium"
        onClick={onSkip}
      >
        Skip
      </motion.button>

      {/* Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="flex flex-col items-center text-center max-w-md z-10"
        >
          {/* Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
            className={`w-32 h-32 rounded-full bg-gradient-to-br ${currentData.gradient} flex items-center justify-center mb-10 shadow-glow-lg`}
          >
            <Icon className="w-14 h-14 text-primary-foreground" strokeWidth={1.5} />
          </motion.div>

          {/* Title */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-3xl md:text-4xl font-bold font-display text-foreground mb-4"
          >
            {currentData.title}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground leading-relaxed mb-12"
          >
            {currentData.description}
          </motion.p>

          {/* Progress dots */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex gap-3 mb-10"
          >
            {onboardingData.map((_, index) => (
              <div
                key={index}
                className={`h-2 rounded-full transition-all duration-300 ${
                  index === step
                    ? 'w-8 bg-primary'
                    : index < step
                      ? 'w-2 bg-primary/60'
                      : 'w-2 bg-primary/20'
                }`}
              />
            ))}
          </motion.div>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Button variant="lavender" size="xl" onClick={onNext} className="group">
              {isLastStep ? 'Get Started' : 'Continue'}
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};

export default OnboardingScreen;
