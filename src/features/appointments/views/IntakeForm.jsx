import { useState } from 'react';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate, useParams } from 'react-router-dom';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
import { submitIntakeForm } from '../controllers/Appointments.controller';

const emotionalStates = [
  { label: 'Calm', emoji: '😌' },
  { label: 'Okay', emoji: '🙂' },
  { label: 'Stressed', emoji: '😟' },
  { label: 'Overwhelmed', emoji: '😢' },
  { label: 'In crisis', emoji: '🚨' },
];

const visitReasons = [
  'Anxiety',
  'Stress / burnout',
  'Depression',
  'Relationship issues',
  'Academic pressure',
  'Sleep problems',
  'Trauma',
  'Self-esteem',
];

export default function IntakeForm() {
  const navigate = useNavigate();
  const { appointmentId } = useParams();
  const [form, setForm] = useState({
    reasons: [],
    otherReason: '',
    description: '',
    emotionalState: '',
    sessionStyle: '',
    consent: false,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const toggleArray = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError('');

      // Build payload in the exact shape your backend expects
      const payload = {
        reasons: form.reasons.map((reason) => reason.toLowerCase()),
        description: form.description,
        emotional_state: form.emotionalState,
        session_style: form.sessionStyle.toLowerCase(),
        consent: form.consent,
      };

      // Include other reason only if user typed something
      if (form.otherReason.trim()) {
        payload.reasons = [...payload.reasons, form.otherReason.trim().toLowerCase()];
      }

      await submitIntakeForm(appointmentId, payload);

      // Move to next step only after successful save
      navigate(`/appointments/${appointmentId}/book/payment`);
    } catch (err) {
      console.error('Failed to submit intake form:', err);
      setError(extractErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  const extractErrorMessage = (err) => {
    const errorData = err?.response?.data?.error || err?.response?.data;
    const msg = errorData?.message;

    // If message is an array (validation errors), join them or grab the first one
    if (Array.isArray(msg)) {
      return msg[0];
    }

    // If message is a direct string, return it
    if (typeof msg === 'string') {
      return msg;
    }

    // Fallback chain for network or generic errors
    return err?.message || 'Unable to save intake form. Please try again.';
  };

  if (error) {
    return (
      <PageLayout>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2">
              <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
            </button>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
                Appointment Intake
              </h2>
              <p className="text-muted-foreground text-lg mt-1">
                Share only what feels comfortable.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <p className="text-red-500 text-center">{error}</p>
          <Button
            variant="lavender"
            size="lg"
            onClick={handleSubmit}
            className={`w-full py-3 rounded-full mt-4`}
          >
            Retry
          </Button>
        </motion.div>
      </PageLayout>
    );
  }

  if (loading) {
    return (
      <PageLayout>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2">
              <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
            </button>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
                Appointment Intake
              </h2>
              <p className="text-muted-foreground text-lg mt-1">
                Share only what feels comfortable.
              </p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="absolute inset-0 flex items-center justify-center gradient-soft">
            <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
          </div>
        </motion.div>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        {/* HEADER */}
        <div className="flex items-center gap-4">
          <button onClick={() => navigate(-1)} className="p-2">
            <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
          </button>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              Appointment Intake
            </h2>
            <p className="text-muted-foreground text-lg mt-1">Share only what feels comfortable.</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8">
          {/* LEFT COLUMN */}
          <div>
            <p className="font-medium text-base mb-3">What brings you here today?</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {visitReasons.map((reason) => (
                <Button
                  key={reason}
                  variant={`${form.reasons.includes(reason) ? 'lavender' : 'soft'}`}
                  onClick={() => toggleArray('reasons', reason)}
                  className={`px-4 py-1.5 rounded-full text-sm transition`}
                >
                  {reason}
                </Button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Something else?"
              className="w-full p-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-md"
              value={form.otherReason}
              onChange={(e) => setForm({ ...form, otherReason: e.target.value })}
            />

            <p className="font-medium text-base mt-6 mb-2">Anything you'd like to share?</p>

            <textarea
              rows={4}
              className="w-full p-3 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-primary/30 shadow-md"
              placeholder="Only what feels important."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* DIVIDER */}
          <div className="hidden lg:flex justify-center">
            <div className="w-px bg-primary/30 rounded-full" />
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <p className="font-medium text-base mb-3">How are you feeling today? (optional)</p>

            <div className="flex justify-between mb-6">
              {emotionalStates.map((state) => {
                const isActive = form.emotionalState === state.label;

                return (
                  <button
                    key={state.label}
                    type="button"
                    onClick={() => setForm({ ...form, emotionalState: state.label })}
                    className="flex flex-col items-center gap-1"
                  >
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-full text-lg transition
                        ${isActive ? 'bg-primary' : 'bg-primary/10 hover:bg-primary/20'}`}
                    >
                      {state.emoji}
                    </div>
                    <span
                      className={`text-xs ${isActive ? 'text-primary font-bold' : 'text-primary'}`}
                    >
                      {state.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-medium text-base mb-3">How would you like the session to feel?</p>

            {[
              'Mostly listening',
              'Guided discussion',
              'Practical exercises',
              'Open conversation',
            ].map((style) => (
              <label key={style} className="flex items-center gap-3 mb-2 text-[15px]">
                <input
                  type="radio"
                  name="sessionStyle"
                  checked={form.sessionStyle === style}
                  onChange={() => setForm({ ...form, sessionStyle: style })}
                  className="mt-1 accent-[hsl(var(--primary))]"
                />
                {style}
              </label>
            ))}
          </div>
        </div>

        {/* CONSENT */}
        <label className="flex align-middle items-center gap-3 text-base mt-8 mb-6">
          <input
            type="checkbox"
            checked={form.consent}
            className="accent-[hsl(var(--primary))]"
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          />
          <span>
            I consent to share this with my therapist. I understand this is not emergency care.
          </span>
        </label>

        {/* SUBMIT */}
        <Button
          disabled={!form.consent || loading}
          variant="lavender"
          size="lg"
          onClick={handleSubmit}
          className={`w-full py-3 rounded-full`}
        >
          {loading ? 'Saving...' : 'Continue'}
        </Button>
      </motion.div>
    </PageLayout>
  );
}
