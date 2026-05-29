import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AuthForm from '../../../components/AuthForm';
import EmailSignupStep from '../../../components/signup/EmailSignupStep';
import OtpVerificationStep from '../../../components/signup/OtpVerificationStep';
import RegistrationDetailsStep from '../../../components/signup/RegistrationDetailsStep';
import ConsentForm from '../../../components/ConsentForm';
import Questionnaire from '../../../components/Questionnaire';
import BreathingOrb from '../../../components/BreathingOrb';
import { useAuth } from '../../../context/AuthContext';
import API from '../../../utils/API';
import { getApiErrorMessage } from '../../../utils/errorHandler';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [signupStep, setSignupStep] = useState('email');
  const [signupEmail, setSignupEmail] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [verificationToken, setVerificationToken] = useState('');
  const [fullName, setFullName] = useState('');
  const [password, setPassword] = useState('');
  const [signupRole, setSignupRole] = useState('CLIENT');
  const [otpExpiry, setOtpExpiry] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [signupError, setSignupError] = useState('');
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const from = location.state?.from?.pathname || '/dashboard';

  const handleFormSubmit = async (data) => {
    try {
      if (isLogin) {
        const response = await API.post('/api/user/login/', {
          email: data.email,
          password: data.password,
        });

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
    } catch (error) {
      console.error('Authentication failed:', error);
      alert(getApiErrorMessage(error, 'Authentication failed'));
    }
  };

  const resetSignupState = () => {
    setSignupEmail('');
    setOtpCode('');
    setVerificationToken('');
    setFullName('');
    setPassword('');
    setSignupRole('CLIENT');
    setOtpExpiry(null);
    setSignupError('');
    setIsSubmitting(false);
  };

  const handleSendOtp = async (email) => {
    if (!email) {
      setSignupError('Please enter a valid email address.');
      return;
    }

    try {
      setIsSubmitting(true);
      setSignupError('');
      await API.post('/api/user/otp/send/', { email });
      setSignupEmail(email);
      setOtpCode('');
      setOtpExpiry(Date.now() + 15 * 60 * 1000);
      setSignupStep('otp');
    } catch (error) {
      console.error('Send OTP failed:', error);
      setSignupError(getApiErrorMessage(error, 'Unable to send OTP.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.length !== 6) {
      setSignupError('Please enter the 6-digit OTP.');
      return;
    }

    try {
      setIsSubmitting(true);
      setSignupError('');
      const response = await API.post('/api/user/otp/verify/', {
        email: signupEmail,
        otp_code: otpCode,
      });

      setVerificationToken(response.data?.verification_token || response.data?.token || '');
      setSignupStep('details');
    } catch (error) {
      console.error('OTP verification failed:', error);
      setSignupError(getApiErrorMessage(error, 'Incorrect OTP.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    if (!signupEmail) {
      setSignupError('Please enter your email again to resend OTP.');
      return;
    }

    try {
      setIsSubmitting(true);
      setSignupError('');
      await API.post('/api/user/otp/send/', { email: signupEmail });
      setOtpExpiry(Date.now() + 15 * 60 * 1000);
      setOtpCode('');
      setSignupError('OTP resent successfully.');
    } catch (error) {
      console.error('Resend OTP failed:', error);
      setSignupError(getApiErrorMessage(error, 'Unable to resend OTP.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOtpExpired = () => {
    setSignupError('Your OTP has expired. Please resend a new code.');
  };

  const handleRegister = async () => {
    if (!fullName || password.length < 8) {
      setSignupError('Please enter your full name and a password with at least 8 characters.');
      return;
    }

    try {
      setIsSubmitting(true);
      setSignupError('');
      const payload = {
        email: signupEmail,
        name: fullName,
        password,
        role: signupRole,
      };

      if (verificationToken) {
        payload.verification_token = verificationToken;
      }

      const response = await API.post('/api/user/register/', payload);
      const responseData = response.data;
      if (responseData?.tokens && responseData?.user) {
        login(responseData);
      } else if (responseData?.user && responseData?.access) {
        login({
          tokens: {
            access: responseData.access,
            refresh: responseData.refresh,
          },
          user: responseData.user,
        });
      }
      setSignupStep('consent');
    } catch (error) {
      console.error('Registration failed:', error);
      setSignupError(getApiErrorMessage(error, 'Registration failed.'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConsentComplete = () => {
    if (signupRole === 'THERAPIST') {
      navigate('/therapist/register', { replace: true });
      return;
    }

    setSignupStep('questionnaire');
  };

  const handleConsentBack = () => {
    setSignupStep('details');
  };

  const toggleMode = () => {
    const nextLogin = !isLogin;
    setIsLogin(nextLogin);
    resetSignupState();
    setSignupStep('email');
  };

  const renderSignupContent = () => {
    switch (signupStep) {
      case 'otp':
        return (
          <OtpVerificationStep
            email={signupEmail}
            otp={otpCode}
            onOtpChange={setOtpCode}
            onVerify={handleVerifyOtp}
            onResend={handleResendOtp}
            onBack={() => setSignupStep('email')}
            expiresAt={otpExpiry}
            onExpire={handleOtpExpired}
            isSubmitting={isSubmitting}
            error={signupError}
          />
        );
      case 'details':
        return (
          <RegistrationDetailsStep
            fullName={fullName}
            password={password}
            role={signupRole}
            onNameChange={setFullName}
            onPasswordChange={setPassword}
            onRoleChange={setSignupRole}
            onSubmit={handleRegister}
            onBack={() => setSignupStep('otp')}
            isSubmitting={isSubmitting}
            error={signupError}
          />
        );
      case 'consent':
        return <ConsentForm onComplete={handleConsentComplete} onBack={handleConsentBack} />;
      case 'questionnaire':
        return (
          <Questionnaire
            onComplete={() => navigate('/dashboard', { replace: true })}
            onBack={() => setSignupStep('consent')}
          />
        );
      default:
        return (
          <EmailSignupStep
            email={signupEmail}
            onEmailChange={setSignupEmail}
            onSubmit={handleSendOtp}
            isSubmitting={isSubmitting}
            error={signupError}
            onSwitchToLogin={toggleMode}
          />
        );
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
          <img
            src="/sootheu-logo.svg"
            alt="SootheU logo"
            className="w-6 h-6 text-primary-foreground"
          />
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
          ) : signupStep === 'otp' ? (
            <>"A verified email is your first step toward a secure, supported journey."</>
          ) : signupStep === 'details' ? (
            <>"Take a moment to personalize your account with your name and password."</>
          ) : (
            <>"Your privacy and trust are our highest priorities."</>
          )}
        </p>
        <p className="text-primary-foreground/60 mt-2 text-sm">
          {isLogin
            ? '— Nelson Mandela'
            : signupStep === 'otp'
              ? '— SootheU Team'
              : signupStep === 'details'
                ? '— SootheU Team'
                : '— SootheU Team'}
        </p>
      </motion.div>
    </motion.div>
  );

  const FormPanel = () => (
    <motion.div
      key={isLogin ? 'login-panel' : 'signup-panel'}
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
