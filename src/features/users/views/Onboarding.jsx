import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import OnboardingScreen from '../../../components/OnboardingScreen';

const Onboarding = () => {
  const [step, setStep] = useState(0);
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 2) {
      setStep(step + 1);
    } else {
      navigate('/dashboard');
    }
  };

  const handleSkip = () => {
    navigate('/dashboard');
  };

  return <OnboardingScreen step={step} onNext={handleNext} onSkip={handleSkip} />;
};

export default Onboarding;
