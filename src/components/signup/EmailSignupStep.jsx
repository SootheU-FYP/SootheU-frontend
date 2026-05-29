import { motion } from 'framer-motion';
import { Mail } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

const EmailSignupStep = ({
  email,
  onEmailChange,
  onSubmit,
  isSubmitting,
  error,
  onSwitchToLogin,
}) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(email);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="text-center mb-10">
        <div className="w-16 h-16 rounded-2xl gradient-lavender flex items-center justify-center mx-auto mb-4 shadow-glow">
          <Mail className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-bold font-display text-foreground mb-2">
          Create your account
        </h2>
        <p className="text-muted-foreground">
          Enter your email and we’ll send a one-time verification code.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(event) => onEmailChange(event.target.value)}
            className="pl-12"
            required
          />
        </div>

        <Button
          type="submit"
          variant="lavender"
          size="lg"
          className="w-full"
          disabled={!email || isSubmitting}
        >
          {isSubmitting ? 'Sending OTP...' : 'Send OTP'}
        </Button>

        <div className="text-center text-sm text-muted-foreground">
          Already have an account?{' '}
          <button
            type="button"
            onClick={onSwitchToLogin}
            className="text-primary font-semibold hover:underline"
          >
            Log in
          </button>
        </div>
      </form>
    </motion.div>
  );
};

export default EmailSignupStep;
