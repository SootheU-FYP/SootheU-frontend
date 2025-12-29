// ReasonForm.jsx
import React, { useState, useEffect } from 'react';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import { Button } from '../../../components/ui/button';
import { motion } from 'framer-motion';
const CHAR_LIMIT = 500;

/**
 * Props:
 * - mode: "reschedule" | "cancel"
 * - title?: override
 * - options: [{ id, label, needsDetails?: boolean }]
 * - initialSelection?: id
 * - initialDetails?: string
 * - onBack?: () => void
 * - onSubmit: (payload) => Promise|void
 * - submitLabel?: string
 */
export default function ReasonForm({
  mode = 'reschedule',
  title,
  options,
  initialSelection = null,
  initialDetails = '',
  onBack,
  onSubmit,
  submitLabel,
}) {
  const [selected, setSelected] = useState(initialSelection);
  const [details, setDetails] = useState(initialDetails);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  // whether current selection requires details
  const selectionRequiresDetails = (() => {
    if (!selected) return false;
    const opt = options.find((o) => o.id === selected);
    return Boolean(opt?.needsDetails);
  })();

  // Enable submit when selected and details filled if required
  const canSubmit = Boolean(selected) && (!selectionRequiresDetails || details.trim().length > 0);

  useEffect(() => {
    setError(null);
  }, [selected, details]);

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setSubmitting(true);
    setError(null);

    const payload = {
      mode, // "reschedule" or "cancel"
      reasonId: selected,
      reasonText: options.find((o) => o.id === selected)?.label ?? null,
      details: details.trim() || null,
      timestamp: new Date().toISOString(),
      //will be adding appointment id / user id when calling backend
    };

    try {
      // allow onSubmit to be async (e.g. API request)
      await onSubmit(payload);
    } catch (err) {
      console.error('Change reason submission failed', err);
      setError(err?.message || 'Something went wrong. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
        {/* header */}
        <div className="flex items-center gap-4">
          <button onClick={onBack}>
            <FaCircleArrowLeft className="w-8 h-8 text-foreground cursor-pointer hover:scale-110 transition" />
          </button>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold font-display text-foreground">
              {title ?? (mode === 'cancel' ? 'Cancel Appointment' : 'Reschedule Appointment')}
            </h2>
            <p className="text-muted-foreground text-lg mt-1">Reason for schedule change</p>
          </div>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card rounded-3xl p-6"
      >
        {/* radio list */}
        <fieldset className="space-y-2" aria-label="Reason for schedule change">
          {options.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <label
                key={opt.id}
                className="flex items-start gap-3 p-3 rounded-full cursor-pointer hover:bg-primary/10 transition"
              >
                <input
                  type="radio"
                  name="reason"
                  value={opt.id}
                  checked={isSelected}
                  onChange={() => setSelected(opt.id)}
                  className="mt-1 accent-[hsl(var(--primary))]"
                  aria-checked={isSelected}
                />
                <div className="flex-1">
                  <div className="text-[15px] font-medium text-[#310b5a]">{opt.label}</div>
                  {opt.help && <div className="text-xs text-[#5a3a6a] mt-1">{opt.help}</div>}
                </div>
              </label>
            );
          })}
        </fieldset>

        {/* details textarea */}
        <div className="mt-4">
          <label className="text-base font-medium text-primary">
            Additional details (optional)
          </label>
          <textarea
            value={details}
            onChange={(e) => {
              if (e.target.value.length <= CHAR_LIMIT) setDetails(e.target.value);
            }}
            placeholder="Wanna share more?"
            rows={5}
            className="w-full mt-2 p-3 rounded-lg border border-[hsl(var(--border))] resize-none focus:outline-none focus:ring-2 focus:ring-[hsl(var(--primary))] bg-[hsl(var(--card))] text-[hsl(var(--card-foreground))]"
          />
          <div className="flex justify-between items-center text-xs text-[#5a3a6a] mt-2">
            <div>
              {selectionRequiresDetails && (
                <span className="text-sm text-red-500">Details required for this option!</span>
              )}
            </div>
            <div>
              {details.length}/{CHAR_LIMIT}
            </div>
          </div>
        </div>

        {/* error */}
        {error && <div className="mt-3 text-sm text-red-600">{error}</div>}

        {/* actions */}
        <div className="mt-6">
          <Button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            variant="lavender"
            className={`w-full py-3 rounded-full font-semibold`}
          >
            {submitting ? 'Saving…' : (submitLabel ?? (mode === 'cancel' ? 'Submit' : 'Next'))}
          </Button>
        </div>
      </motion.div>
    </>
  );
}
