import { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { ScrollArea } from './ui/scroll-area';
import { Shield, ChevronLeft, Check } from 'lucide-react';

const consentItems = [
  {
    id: 'terms',
    title: 'Terms of Service',
    description:
      'I have read and agree to the SootheU Terms of Service, including the acceptable use policy and service limitations.',
    required: true,
  },
  {
    id: 'privacy',
    title: 'Privacy Policy',
    description:
      'I understand how SootheU collects, uses, and protects my personal information as described in the Privacy Policy.',
    required: true,
  },
  {
    id: 'health',
    title: 'Health Information Disclaimer',
    description:
      'I understand that SootheU is not a substitute for professional medical advice, diagnosis, or treatment. I will seek immediate help from a healthcare professional if I experience a mental health emergency.',
    required: true,
  },
  {
    id: 'data',
    title: 'Data Processing Consent',
    description:
      'I consent to SootheU processing my mood data, responses, and usage patterns to provide personalized recommendations and improve services.',
    required: true,
  },
  {
    id: 'communications',
    title: 'Communications Preferences',
    description:
      'I agree to receive important account notifications, wellness reminders, and appointment updates via email and in-app notifications.',
    required: false,
  },
];

const ConsentForm = ({ onComplete, onBack }) => {
  const [consents, setConsents] = useState({});

  const handleToggle = (id) => {
    setConsents({ ...consents, [id]: !consents[id] });
  };

  const requiredConsents = consentItems.filter((item) => item.required);
  const allRequiredAccepted = requiredConsents.every((item) => consents[item.id]);

  const handleSubmit = () => {
    if (allRequiredAccepted) {
      onComplete(consents);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl gradient-lavender flex items-center justify-center mx-auto mb-4 shadow-glow">
          <Shield className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-2xl font-bold font-display text-foreground mb-2">
          Your Privacy Matters
        </h2>
        <p className="text-muted-foreground">
          Please review and accept the following to create your account
        </p>
      </div>

      <ScrollArea className="h-[320px] mb-6 pr-4">
        <div className="space-y-4">
          {consentItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`p-4 rounded-xl border-2 transition-all ${
                consents[item.id]
                  ? 'border-primary bg-primary/5'
                  : 'border-border bg-card'
              }`}
            >
              <div className="flex gap-3">
                <Checkbox
                  id={item.id}
                  checked={consents[item.id] || false}
                  onCheckedChange={() => handleToggle(item.id)}
                  className="mt-1"
                />
                <div className="flex-1">
                  <label
                    htmlFor={item.id}
                    className="font-medium text-foreground cursor-pointer flex items-center gap-2"
                  >
                    {item.title}
                    {item.required && (
                      <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded-full">
                        Required
                      </span>
                    )}
                  </label>
                  <p className="text-sm text-muted-foreground mt-1">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>

      <div className="p-4 rounded-xl bg-muted/50 mb-6">
        <p className="text-sm text-muted-foreground">
          By creating an account, you acknowledge that you are 18 years or older, or have parental
          consent. You can update your preferences anytime in Settings.
        </p>
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={onBack} className="flex-1">
          <ChevronLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        <Button
          variant="lavender"
          onClick={handleSubmit}
          disabled={!allRequiredAccepted}
          className="flex-1"
        >
          <Check className="w-4 h-4 mr-2" />
          Create Account
        </Button>
      </div>
    </motion.div>
  );
};

export default ConsentForm;
