// ReasonForm.jsx
import React, { useState, useEffect } from 'react';
import { FaCircleArrowLeft } from 'react-icons/fa6';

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
    <div className="min-h-screen flex flex-col items-stretch bg-[#FFF3F3] p-4 md:p-8">
      <div className="max-w-3xl w-full mx-auto bg-white rounded-2xl shadow-md p-6 md:p-8">
        {/* header */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={onBack}
            aria-label="Back"
            className="p-2 rounded-full hover:bg-[#f3e9fb] transition text-[#310b5a]"
          >
            <FaCircleArrowLeft className="w-8 h-8 text-[#310b5a] cursor-pointer hover:scale-110 transition" />
          </button>
          <div>
            <h1 className="text-lg md:text-xl font-semibold text-[#310b5a]">
              {title ?? (mode === 'cancel' ? 'Cancel Appointment' : 'Reschedule Appointment')}
            </h1>
            <p className="text-xs text-[#5a3a6a] mt-1">Reason for schedule change</p>
          </div>
        </div>

        {/* radio list */}
        <fieldset className="space-y-2" aria-label="Reason for schedule change">
          {options.map((opt) => {
            const isSelected = selected === opt.id;
            return (
              <label
                key={opt.id}
                className="flex items-start gap-3 p-3 rounded-full cursor-pointer hover:bg-[#f8f6fb] transition"
              >
                <input
                  type="radio"
                  name="reason"
                  value={opt.id}
                  checked={isSelected}
                  onChange={() => setSelected(opt.id)}
                  className="mt-1"
                  aria-checked={isSelected}
                />
                <div className="flex-1">
                  <div className="text-sm font-medium text-[#310b5a]">{opt.label}</div>
                  {opt.help && <div className="text-xs text-[#5a3a6a] mt-1">{opt.help}</div>}
                </div>
              </label>
            );
          })}
        </fieldset>

        {/* details textarea */}
        <div className="mt-4">
          <label className="text-sm font-medium text-[#310b5a]">
            Additional details (optional)
          </label>
          <textarea
            value={details}
            onChange={(e) => {
              if (e.target.value.length <= CHAR_LIMIT) setDetails(e.target.value);
            }}
            placeholder="Wanna share more?"
            rows={5}
            className="w-full mt-2 p-3 rounded-lg border border-[#e9dfe0] resize-none focus:outline-none focus:ring-2 focus:ring-[#793eab]"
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
          <button
            onClick={handleSubmit}
            disabled={!canSubmit || submitting}
            className={`w-full py-3 rounded-full text-white font-semibold text-sm transition 
              ${canSubmit ? 'bg-[#310b5a] hover:scale-105' : 'bg-[#cbbad9] cursor-not-allowed'}`}
          >
            {submitting ? 'Saving…' : (submitLabel ?? (mode === 'cancel' ? 'Submit' : 'Next'))}
          </button>
        </div>
      </div>
    </div>
  );
}
