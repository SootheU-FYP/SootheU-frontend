import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Shield, RefreshCcw } from 'lucide-react';

const formatTimer = (seconds) => {
  const minutes = Math.floor(seconds / 60)
    .toString()
    .padStart(2, '0');
  const remainingSeconds = Math.floor(seconds % 60)
    .toString()
    .padStart(2, '0');

  return `${minutes}:${remainingSeconds}`;
};

const maskEmail = (email) => {
  if (!email) return '';
  const [local, domain] = email.split('@');
  if (!domain) return email;
  const visible = local.slice(0, Math.min(2, local.length));
  return `${visible}${local.length > 2 ? '...' : ''}@${domain}`;
};

const OtpVerificationStep = ({
  email,
  otp,
  onOtpChange,
  onVerify,
  onResend,
  onBack,
  expiresAt,
  onExpire,
  isSubmitting,
  error,
}) => {
  const [remainingSeconds, setRemainingSeconds] = useState(() =>
    expiresAt ? Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)) : 0
  );

  useEffect(() => {
    if (!expiresAt) {
      setRemainingSeconds(0);
      return;
    }

    const updateRemaining = () => {
      const diff = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000));
      setRemainingSeconds(diff);
      if (diff <= 0) {
        onExpire?.();
      }
    };

    updateRemaining();
    const timer = window.setInterval(updateRemaining, 1000);
    return () => window.clearInterval(timer);
  }, [expiresAt, onExpire]);

  const timerLabel = useMemo(() => {
    if (remainingSeconds <= 0) {
      return 'Expired';
    }
    return formatTimer(remainingSeconds);
  }, [remainingSeconds]);

  const handleOtpChange = (event) => {
    const digits = event.target.value.replace(/[^0-9]/g, '');
    onOtpChange(digits.slice(0, 6));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="w-full max-w-lg mx-auto"
    >
      <div className="text-center mb-8">
        <div className="w-16 h-16 rounded-2xl gradient-lavender flex items-center justify-center mx-auto mb-4 shadow-glow">
          <Shield className="w-8 h-8 text-primary-foreground" />
        </div>
        <h2 className="text-3xl font-bold font-display text-foreground mb-2">Verify your email</h2>
        <p className="text-muted-foreground">
          Enter the 6-digit code sent to{' '}
          <span className="font-semibold text-foreground">{maskEmail(email)}</span>.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="space-y-5">
        <div className="relative">
          <Input
            type="text"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={6}
            placeholder="Enter OTP"
            value={otp}
            onChange={handleOtpChange}
            className="pl-4 text-center tracking-[0.25em] text-lg font-semibold"
            autoFocus
            required
          />
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>Expires in {timerLabel}</span>
          <button
            type="button"
            onClick={onResend}
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 text-primary font-semibold hover:underline disabled:opacity-50"
          >
            <RefreshCcw className="w-4 h-4" />
            Resend OTP
          </button>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <Button type="button" variant="outline" size="lg" onClick={onBack} className="w-full">
            Back
          </Button>
          <Button
            type="button"
            variant="lavender"
            size="lg"
            onClick={onVerify}
            disabled={otp.length !== 6 || isSubmitting}
            className="w-full"
          >
            {isSubmitting ? 'Verifying…' : 'Verify OTP'}
          </Button>
        </div>
      </div>
    </motion.div>
  );
};

export default OtpVerificationStep;
