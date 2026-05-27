import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AuthForm from '../../../components/AuthForm';
import Questionnaire from '../../../components/Questionnaire';
import ConsentForm from '../../../components/ConsentForm';
import BreathingOrb from '../../../components/BreathingOrb';
import { useAuth } from '../../../context/AuthContext';
import API from '../../../utils/API';
import { getApiErrorMessage } from '../../../utils/errorHandler';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [signupStep, setSignupStep] = useState('form');
  const [formData, setFormData] = useState(null);
  const [questionnaireData, setQuestionnaireData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleFormSubmit = async (data) => {
    try {
      // LOGIN
      if (isLogin) {
        const response = await API.post('/user/login/', {
          email: data.email,
          password: data.password,
        });

        // Send backend response to context
        login(response.data);

        const role = response.data.user.role;

        if (role === 'THERAPIST') {
          navigate('/therapist/dashboard', {
            replace: true,
          });
        } else {
          navigate(from, {
            replace: true,
          });
        }
      }

      // SIGNUP
      else {
        setFormData(data);

        setSignupStep('questionnaire');
      }
    } catch (error) {
      console.error('Authentication failed:', error);
      alert(getApiErrorMessage(error, 'Authentication failed'));
    }
  };

  const handleQuestionnaireComplete = (answers) => {
    setQuestionnaireData(answers);
    setSignupStep('consent');
  };

  const handleQuestionnaireBack = () => {
    setSignupStep('form');
  };

  const handleConsentComplete = async (consents) => {
    try {
      const userRole = formData.role === 'USER' ? 'CLIENT' : formData.role || 'CLIENT';

      const response = await API.post('/user/register/', {
        email: formData.email,
        password: formData.password,
        name: formData.name,
        role: userRole,
      });

      login(response.data);

      if (userRole === 'THERAPIST') {
        navigate('/therapist/register', { replace: true });
      } else {
        navigate('/dashboard', { replace: true });
      }
    } catch (error) {
      console.error('Registration failed:', error);
      alert(getApiErrorMessage(error, 'Registration failed'));
    }
  };

  const handleConsentBack = () => {
    setSignupStep('questionnaire');
  };

  const toggleMode = () => {
    setIsLogin(!isLogin);
    setSignupStep('form');
    setFormData(null);
    setQuestionnaireData(null);
  };

  const renderSignupContent = () => {
    switch (signupStep) {
      case 'questionnaire':
        return (
          <Questionnaire
            onComplete={handleQuestionnaireComplete}
            onBack={handleQuestionnaireBack}
          />
        );
      case 'consent':
        return <ConsentForm onComplete={handleConsentComplete} onBack={handleConsentBack} />;
      default:
        return <AuthForm isLogin={isLogin} onSubmit={handleFormSubmit} onToggleMode={toggleMode} />;
    }
  };

  const AnimatedSidePanel = ({ position }) => (
    <motion.div
      key={`animation-${position}`}
      initial={{ x: position === 'left' ? -100 : 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: position === 'left' ? -100 : 100, opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="hidden lg:flex lg:w-1/2 gradient-lavender relative items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-dark/20" />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={`absolute top-8 ${position === 'left' ? 'left-8' : 'right-8'} flex items-center gap-2`}
      >
        {position === 'right' && (
          <span className="text-xl font-bold font-display text-primary-foreground">SootheU</span>
        )}
        <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
          <img src="/sootheu-logo.svg" alt="SootheU logo" className="w-6 h-6 text-primary-foreground" />
        </div>
        {position === 'left' && (
          <span className="text-xl font-bold font-display text-primary-foreground">SootheU</span>
        )}
      </motion.div>

      <BreathingOrb />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-12 left-8 right-8 text-center"
      >
        <p className="text-primary-foreground/90 text-lg font-display">
          {isLogin ? (
            <>
              "The greatest glory in living lies not in never falling,
              <br />
              but in rising every time we fall."
            </>
          ) : signupStep === 'questionnaire' ? (
            <>
              "Knowing yourself is the beginning
              <br />
              of all wisdom."
            </>
          ) : signupStep === 'consent' ? (
            <>
              "Your privacy and trust
              <br />
              are our highest priorities."
            </>
          ) : (
            <>
              "You don't have to control your thoughts.
              <br />
              You just have to stop letting them control you."
            </>
          )}
        </p>
        <p className="text-primary-foreground/60 mt-2 text-sm">
          {isLogin
            ? '— Nelson Mandela'
            : signupStep === 'questionnaire'
              ? '— Aristotle'
              : signupStep === 'consent'
                ? '— SootheU Team'
                : '— Dan Millman'}
        </p>
      </motion.div>
    </motion.div>
  );

  const FormPanel = () => (
    <motion.div
      key={`form-${signupStep}`}
      initial={{ opacity: 0, x: isLogin ? 50 : -50 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: isLogin ? -50 : 50 }}
      transition={{ duration: 0.4, ease: 'easeInOut' }}
      className="w-full lg:w-1/2 flex items-center justify-center p-8 gradient-soft overflow-y-auto"
    >
      <AnimatePresence mode="wait">
        {isLogin ? (
          <AuthForm
            key="login-form"
            isLogin={isLogin}
            onSubmit={handleFormSubmit}
            onToggleMode={toggleMode}
          />
        ) : (
          <motion.div
            key={signupStep}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {renderSignupContent()}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );

  return (
    <div className="min-h-screen flex overflow-hidden">
      <AnimatePresence mode="wait">
        {isLogin ? (
          <>
            <AnimatedSidePanel position="left" />
            <FormPanel />
          </>
        ) : (
          <>
            <FormPanel />
            <AnimatedSidePanel position="right" />
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Auth;
