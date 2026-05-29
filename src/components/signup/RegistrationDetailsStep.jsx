import { motion } from 'framer-motion';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { User, Lock, ArrowRight } from 'lucide-react';

const RegistrationDetailsStep = ({
  fullName,
  password,
  role,
  onNameChange,
  onPasswordChange,
  onRoleChange,
  onSubmit,
  onBack,
  isSubmitting,
  error,
}) => {
  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit();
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
        <h2 className="text-3xl font-bold font-display text-foreground mb-2">
          Complete registration
        </h2>
        <p className="text-muted-foreground">
          Add your name and choose a secure password to finish creating your account.
        </p>
      </div>

      {error && (
        <div className="mb-5 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-5">
        <div className="relative">
          <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Full name"
            value={fullName}
            onChange={(event) => onNameChange(event.target.value)}
            className="pl-12"
            required
          />
        </div>

        <div className="relative">
          <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(event) => onPasswordChange(event.target.value)}
            className="pl-12"
            minLength={8}
            required
          />
        </div>

        <p className="text-sm text-muted-foreground">Password must be at least 8 characters.</p>

        <div className="space-y-5">
          <div className="p-4 rounded-3xl border border-border bg-card/80">
            <p className="text-sm font-medium text-foreground mb-3">I am signing up as</p>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onRoleChange('CLIENT')}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  role === 'CLIENT'
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/50'
                }`}
              >
                <p className="font-semibold">Client</p>
                <p className="text-sm text-muted-foreground">Looking for support.</p>
              </button>
              <button
                type="button"
                onClick={() => onRoleChange('THERAPIST')}
                className={`rounded-2xl border p-4 text-left transition-all ${
                  role === 'THERAPIST'
                    ? 'border-primary bg-primary/10 text-foreground'
                    : 'border-border bg-background text-muted-foreground hover:border-primary/50'
                }`}
              >
                <p className="font-semibold">Therapist</p>
                <p className="text-sm text-muted-foreground">I provide professional care.</p>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <Button type="button" variant="outline" size="lg" onClick={onBack} className="w-full">
              Back
            </Button>
            <Button
              type="submit"
              variant="lavender"
              size="lg"
              className="w-full"
              disabled={!fullName || password.length < 8 || isSubmitting}
            >
              {isSubmitting ? 'Creating account…' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </form>
    </motion.div>
  );
};

export default RegistrationDetailsStep;
