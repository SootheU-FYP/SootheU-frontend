import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import AuthForm from '../../../components/AuthForm';
import BreathingOrb from '../../../components/BreathingOrb';
import { Leaf } from 'lucide-react';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const handleSubmit = (data: { email: string; password: string; name?: string }) => {
    console.log('Auth data:', data);
    // For demo, just navigate to dashboard
    navigate('/dashboard');
  };

  const toggleMode = () => setIsLogin(!isLogin);

  return (
    <div className="min-h-screen flex overflow-hidden">
      <AnimatePresence mode="wait">
        {isLogin ? (
          <>
            {/* Left side - Animation */}
            <motion.div
              key="animation-left"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="hidden lg:flex lg:w-1/2 gradient-lavender relative items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-dark/20" />

              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute top-8 left-8 flex items-center gap-2"
              >
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary-foreground" />
                </div>
                <span className="text-xl font-bold font-display text-primary-foreground">
                  SootheU
                </span>
              </motion.div>

              <BreathingOrb />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 left-8 right-8 text-center"
              >
                <p className="text-primary-foreground/90 text-lg font-display">
                  "The greatest glory in living lies not in never falling,
                  <br />
                  but in rising every time we fall."
                </p>
                <p className="text-primary-foreground/60 mt-2 text-sm">— Nelson Mandela</p>
              </motion.div>
            </motion.div>

            {/* Right side - Form */}
            <motion.div
              key="form-right"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full lg:w-1/2 flex items-center justify-center p-8 gradient-soft"
            >
              <AuthForm isLogin={isLogin} onSubmit={handleSubmit} onToggleMode={toggleMode} />
            </motion.div>
          </>
        ) : (
          <>
            {/* Left side - Form */}
            <motion.div
              key="form-left"
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -100, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="w-full lg:w-1/2 flex items-center justify-center p-8 gradient-soft"
            >
              <AuthForm isLogin={isLogin} onSubmit={handleSubmit} onToggleMode={toggleMode} />
            </motion.div>

            {/* Right side - Animation */}
            <motion.div
              key="animation-right"
              initial={{ x: 100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 100, opacity: 0 }}
              transition={{ duration: 0.5, ease: 'easeInOut' }}
              className="hidden lg:flex lg:w-1/2 gradient-lavender relative items-center justify-center overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-primary-dark/20" />

              {/* Logo */}
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="absolute top-8 right-8 flex items-center gap-2"
              >
                <span className="text-xl font-bold font-display text-primary-foreground">
                  SootheU
                </span>
                <div className="w-10 h-10 rounded-xl bg-primary-foreground/20 backdrop-blur-sm flex items-center justify-center">
                  <Leaf className="w-6 h-6 text-primary-foreground" />
                </div>
              </motion.div>

              <BreathingOrb />

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute bottom-12 left-8 right-8 text-center"
              >
                <p className="text-primary-foreground/90 text-lg font-display">
                  "You don't have to control your thoughts.
                  <br />
                  You just have to stop letting them control you."
                </p>
                <p className="text-primary-foreground/60 mt-2 text-sm">— Dan Millman</p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Auth;
