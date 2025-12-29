import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { ChevronRight, ChevronLeft, Heart, Moon, Users, Target } from 'lucide-react';

const questions = [
  {
    id: 'goals',
    question: 'What brings you to SootheU?',
    subtitle: 'Select all that apply',
    icon: Target,
    options: [
      { value: 'anxiety', label: 'Managing anxiety' },
      { value: 'stress', label: 'Reducing stress' },
      { value: 'mood', label: 'Tracking my mood' },
      { value: 'therapy', label: 'Finding a therapist' },
      { value: 'coping', label: 'Learning coping techniques' },
      { value: 'self-care', label: 'General self-care' },
    ],
    multiple: true,
  },
  {
    id: 'sleep',
    question: 'How would you describe your sleep quality?',
    subtitle: 'Select one option',
    icon: Moon,
    options: [
      { value: 'excellent', label: 'Excellent - I sleep well most nights' },
      { value: 'good', label: 'Good - Occasional difficulties' },
      { value: 'fair', label: 'Fair - Often have trouble sleeping' },
      { value: 'poor', label: 'Poor - Significant sleep issues' },
    ],
    multiple: false,
  },
  {
    id: 'support',
    question: 'What type of support are you looking for?',
    subtitle: 'Select all that apply',
    icon: Users,
    options: [
      { value: 'self-guided', label: 'Self-guided tools and exercises' },
      { value: 'ai-chat', label: 'AI-powered emotional support' },
      { value: 'professional', label: 'Professional therapy sessions' },
      { value: 'community', label: 'Community support' },
    ],
    multiple: true,
  },
  {
    id: 'experience',
    question: 'Have you tried therapy or counseling before?',
    subtitle: 'Select one option',
    icon: Heart,
    options: [
      { value: 'current', label: 'Yes, currently in therapy' },
      { value: 'past', label: 'Yes, in the past' },
      { value: 'never', label: 'No, this is new for me' },
      { value: 'considering', label: 'No, but I am considering it' },
    ],
    multiple: false,
  },
];

const Questionnaire = ({ onComplete, onBack }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState({});

  const currentQuestion = questions[currentStep];
  const isLastStep = currentStep === questions.length - 1;
  const progress = ((currentStep + 1) / questions.length) * 100;

  const handleSelect = (value) => {
    if (currentQuestion.multiple) {
      const current = answers[currentQuestion.id] || [];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      setAnswers({ ...answers, [currentQuestion.id]: updated });
    } else {
      setAnswers({ ...answers, [currentQuestion.id]: value });
    }
  };

  const isSelected = (value) => {
    const answer = answers[currentQuestion.id];
    if (currentQuestion.multiple) {
      return (answer || []).includes(value);
    }
    return answer === value;
  };

  const canProceed = () => {
    const answer = answers[currentQuestion.id];
    if (currentQuestion.multiple) {
      return answer && answer.length > 0;
    }
    return !!answer;
  };

  const handleNext = () => {
    if (isLastStep) {
      onComplete(answers);
    } else {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep === 0) {
      onBack();
    } else {
      setCurrentStep(currentStep - 1);
    }
  };

  const Icon = currentQuestion.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Step {currentStep + 1} of {questions.length}
          </span>
          <span className="text-sm font-medium text-primary">{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full gradient-lavender"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.3 }}
          />
        </div>
      </div>

      <motion.div
        key={currentStep}
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <Icon className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h2 className="text-2xl font-bold font-display text-foreground">
              {currentQuestion.question}
            </h2>
            <p className="text-muted-foreground">{currentQuestion.subtitle}</p>
          </div>
        </div>

        <div className="space-y-3 mb-8">
          {currentQuestion.options.map((option) => (
            <motion.button
              key={option.value}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              onClick={() => handleSelect(option.value)}
              className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                isSelected(option.value)
                  ? 'border-primary bg-primary/5 text-foreground'
                  : 'border-border bg-card hover:border-primary/50 text-muted-foreground'
              }`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                    isSelected(option.value) ? 'border-primary bg-primary' : 'border-muted-foreground'
                  }`}
                >
                  {isSelected(option.value) && (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-2 h-2 rounded-full bg-primary-foreground"
                    />
                  )}
                </div>
                <span className="font-medium">{option.label}</span>
              </div>
            </motion.button>
          ))}
        </div>
      </motion.div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={handleBack} className="flex-1">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          variant="lavender"
          onClick={handleNext}
          disabled={!canProceed()}
          className="flex-1"
        >
          {isLastStep ? 'Continue' : 'Next'}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </motion.div>
  );
};

export default Questionnaire;
