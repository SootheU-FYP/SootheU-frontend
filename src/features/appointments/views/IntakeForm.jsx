import { useState } from 'react';
import { FaCircleArrowLeft } from 'react-icons/fa6';
import { useNavigate } from 'react-router-dom';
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
  const [form, setForm] = useState({
    reasons: [],
    otherReason: '',
    description: '',
    emotionalState: '',
    sessionStyle: '',
    consent: false,
  });

  const toggleArray = (key, value) => {
    setForm((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((v) => v !== value)
        : [...prev[key], value],
    }));
  };

  return (
    <div className="min-h-screen bg-[#FFF3F3] flex items-center justify-center">
      <div className="w-full max-w-xl lg:max-w-5xl bg-white rounded-2xl shadow-lg p-6 lg:p-10 m-4">
        {/* HEADER */}
        <div className="flex items-center gap-4 mb-3">
          <button>
            <FaCircleArrowLeft
              onClick={() => navigate(-1)}
              className="w-8 h-8 text-[#310b5a] hover:scale-110 transition"
            />
          </button>
          <h2 className="text-2xl font-semibold text-[#310b5a]">Session Intake</h2>
        </div>

        <p className="text-sm text-[#793eab] mb-8">Share only what feels comfortable.</p>

        {/* CONTENT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] gap-8">
          {/* LEFT COLUMN */}
          <div>
            <p className="font-medium text-[#310b5a] mb-3">What brings you here today?</p>

            <div className="flex flex-wrap gap-2 mb-3">
              {visitReasons.map((reason) => (
                <button
                  key={reason}
                  onClick={() => toggleArray('reasons', reason)}
                  className={`px-4 py-1.5 rounded-full text-sm transition
                    ${
                      form.reasons.includes(reason)
                        ? 'bg-[#793eab] text-white'
                        : 'bg-[#FFF3F3] text-[#310b5a] hover:bg-[#793eab]/20'
                    }`}
                >
                  {reason}
                </button>
              ))}
            </div>

            <input
              type="text"
              placeholder="Something else?"
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#793eab]/30"
              value={form.otherReason}
              onChange={(e) => setForm({ ...form, otherReason: e.target.value })}
            />

            <p className="font-medium text-[#310b5a] mt-6 mb-2">Anything you'd like to share?</p>

            <textarea
              rows={4}
              className="w-full p-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-[#793eab]/30"
              placeholder="Only what feels important."
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
            />
          </div>

          {/* DIVIDER */}
          <div className="hidden lg:flex justify-center">
            <div className="w-px bg-[#793eab]/30 rounded-full" />
          </div>

          {/* RIGHT COLUMN */}
          <div>
            <p className="font-medium text-[#310b5a] mb-3">How are you feeling today? (optional)</p>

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
                        ${
                          isActive
                            ? 'bg-[#310b5a] text-white'
                            : 'bg-[#FFF3F3] text-[#310b5a] hover:bg-[#793eab]/20'
                        }`}
                    >
                      {state.emoji}
                    </div>
                    <span
                      className={`text-xs ${
                        isActive ? 'text-[#310b5a] font-medium' : 'text-[#793eab]'
                      }`}
                    >
                      {state.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="font-medium text-[#310b5a] mb-3">
              How would you like the session to feel?
            </p>

            {[
              'Mostly listening',
              'Guided discussion',
              'Practical exercises',
              'Open conversation',
            ].map((style) => (
              <label key={style} className="flex items-center gap-3 mb-2 text-sm text-[#310b5a]">
                <input
                  type="radio"
                  name="sessionStyle"
                  checked={form.sessionStyle === style}
                  onChange={() => setForm({ ...form, sessionStyle: style })}
                />
                {style}
              </label>
            ))}
          </div>
        </div>

        {/* CONSENT */}
        <label className="flex align-middle items-center gap-3 text-sm text-[#310b5a] mt-8 mb-6">
          <input
            type="checkbox"
            checked={form.consent}
            onChange={(e) => setForm({ ...form, consent: e.target.checked })}
          />
          <span>
            I consent to share this with my therapist. I understand this is not emergency care.
          </span>
        </label>

        {/* SUBMIT */}
        <button
          disabled={!form.consent}
          onClick={() => navigate('/appointments/book/payment')}
          className={`w-full py-3 rounded-full transition
            ${
              form.consent
                ? 'bg-[#310b5a] text-white hover:bg-[#793eab]'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
        >
          Continue
        </button>
      </div>
    </div>
  );
}
