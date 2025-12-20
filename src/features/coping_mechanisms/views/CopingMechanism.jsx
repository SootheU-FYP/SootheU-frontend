import React, { useEffect, useState } from 'react';
import { COPING_INTERVENTIONS } from '../copingData';

/* ---------- Helpers ---------- */
const EMOTION_META = {
  anxiety: { label: 'Anxiety', emoji: '🌬️' },
  stress: { label: 'Stress', emoji: '🌀' },
  depression: { label: 'Depression', emoji: '🌧️' },
  anger: { label: 'Anger', emoji: '⚡' },
  loneliness: { label: 'Loneliness', emoji: '🤝' },
  fear: { label: 'Fear', emoji: '😨' },
  guilt: { label: 'Guilt', emoji: '🕊️' },
};
const Bubble = ({ delay }) => {
  const [left] = useState(() => `${Math.random() * 100}%`);

  return (
    <div
      className="absolute rounded-full opacity-70 animate-bubble"
      style={{
        width: 40,
        height: 40,
        bottom: 0,
        left,
        backgroundColor: '#793eab',
        animationDelay: `${delay}s`,
      }}
    />
  );
};

function getSuggestions(category) {
  return COPING_INTERVENTIONS.filter((i) => i.category === category);
}

function formatLength(sec) {
  return sec < 60 ? `${sec}s` : `${Math.round(sec / 60)}m`;
}

/* ---------- Animation components ---------- */

const FadeInText = ({ children }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <p
      className={`transition-opacity duration-1000 text-[#310b5a] ${visible ? 'opacity-100' : 'opacity-0'}`}
    >
      {children}
    </p>
  );
};

const SlidingCard = ({ text }) => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 200);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 mb-4 transform transition-all duration-700 ${
        show ? 'translate-x-0 opacity-100' : '-translate-x-10 opacity-0'
      }`}
      style={{ border: `2px solid #793eab` }}
    >
      <p className="text-gray-700">{text}</p>
    </div>
  );
};

const BreathingCircle = ({ size = 100 }) => (
  <div
    className="mx-auto rounded-full"
    style={{
      width: size,
      height: size,
      backgroundColor: '#793eab',
      animation: 'breath 4s ease-in-out infinite',
    }}
  />
);

const BouncingIcon = () => (
  <div className="mx-auto w-12 h-12 rounded-full animate-bounce bg-[#793eab]" />
);

const FlippingCard = ({ text }) => {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setFlipped(true), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 mb-4 transform transition-transform duration-700 ${
        flipped ? 'rotate-y-0 opacity-100' : 'rotate-y-180 opacity-0'
      }`}
      style={{ border: `2px solid #793eab`, perspective: '600px' }}
      onClick={() => setFlipped(!flipped)}
    >
      <p className="text-gray-700">{text}</p>
    </div>
  );
};

/* ---------- Animation resolver ---------- */

function AnimationRenderer({ type, text }) {
  switch (type) {
    case 'fadeText':
      return <FadeInText>{text}</FadeInText>;
    case 'slidingCard':
      return <SlidingCard text={text} />;
    case 'breathing':
      return (
        <div className="flex flex-col items-center gap-4">
          <BreathingCircle />
          <p className="text-sm text-gray-600 text-center">{text}</p>
        </div>
      );
    case 'bouncingIcon':
      return (
        <div className="flex flex-col items-center gap-4">
          <BouncingIcon />
          <p className="text-sm text-gray-600 text-center">{text}</p>
        </div>
      );
    case 'flippingCard':
      return <FlippingCard text={text} />;
    default:
      return <p className="text-gray-700">{text}</p>;
  }
}

/* ---------- Modal with pop animation ---------- */

function SuggestionModal({ suggestion, emotionTitle, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div
        role="dialog"
        aria-modal="true"
        className="relative z-10 w-full max-w-md rounded-2xl bg-white p-6 shadow-lg
                   animate-[pop_260ms_cubic-bezier(.22,1,.36,1)]"
        style={{
          boxShadow: '0 20px 50px rgba(49,11,90,0.12)',
        }}
      >
        <header className="flex justify-between mb-4">
          <h3 className="text-lg font-semibold text-[#310b5a]">
            {emotionTitle} — {suggestion.label}
          </h3>
          <button onClick={onClose}>✕</button>
        </header>

        <div className="flex justify-center mb-4">
          <AnimationRenderer type={suggestion.animation} text={suggestion.text} />
        </div>

        <button onClick={onClose} className="w-full py-2 rounded-full bg-[#793eab] text-white">
          Done
        </button>
      </div>
    </div>
  );
}

/* ---------- Main Page (keeps your structure) ---------- */

export default function CopingMechanism() {
  const [activeEmotion, setActiveEmotion] = useState('anxiety');
  const [activeSuggestion, setActiveSuggestion] = useState(null);

  const suggestions = getSuggestions(activeEmotion);
  const meta = EMOTION_META[activeEmotion];

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'linear-gradient(180deg, #FFF8FB 0%, #FFF3F3 100%)',
      }}
      className="py-6 pr-6"
    >
      {/* Header */}
      <header className="max-w-4xl mx-auto mb-6 text-center">
        <h1 className="text-3xl font-bold text-[#310b5a]">You’re not alone</h1>
        <p className="text-sm text-gray-600 mt-1">Make space for one small practice at a time.</p>
      </header>

      <main className="mx-auto flex gap-6">
        {/* LEFT — Emotion selector (matches sketch) */}
        <aside className="w-44 flex flex-col gap-7">
          {Object.entries(EMOTION_META).map(([key, e]) => (
            <button
              key={key}
              onClick={() => setActiveEmotion(key)}
              className={`flex items-center gap-3 px-5 py-4 rounded-r-full shadow-sm transition ${
                activeEmotion === key ? 'scale-105 ring-4 ring-white' : ''
              }`}
              style={{
                background: activeEmotion === key ? '#793eab' : 'white',
                color: activeEmotion === key ? '#fff' : '#310b5a',
              }}
            >
              <span>{e.emoji}</span>
              <span className="text-sm font-medium">{e.label}</span>
            </button>
          ))}
        </aside>

        {/* RIGHT — Coping mechanisms */}
        <section className="flex-1 bg-white/90 rounded-2xl p-6 shadow-lg relative overflow-hidden">
          {[...Array(10)].map((_, i) => (
            <Bubble key={i} delay={i * 0.4} />
          ))}

          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">{meta.emoji}</div>
            <div>
              <h2 className="text-2xl font-semibold text-[#310b5a]">{meta.label}</h2>
              <p className="text-sm text-gray-600">Choose one coping mechanism to try right now.</p>
            </div>
          </div>

          {/* Coping mechanisms list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {suggestions.map((s) => (
              <button
                key={s.id}
                onClick={() => setActiveSuggestion(s)}
                className="text-left bg-white rounded-xl p-4 shadow hover:shadow-md transition"
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-semibold text-sm text-[#310b5a]">{s.label}</div>
                    <div className="text-xs text-gray-500">{formatLength(s.durationSec)}</div>
                  </div>

                  {/* Tiny visual cue */}
                  <div className="w-10 h-10 rounded-full bg-purple-100" />
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Modal (pop animation) */}
      {activeSuggestion && (
        <SuggestionModal
          suggestion={{
            ...activeSuggestion,
            length: activeSuggestion.durationSec,
            type: activeSuggestion.animation,
          }}
          emotionTitle={meta.label}
          onClose={() => setActiveSuggestion(null)}
        />
      )}

      {/* styles (local to component file) */}
      <style>{`
        @keyframes bubble {
          0% { transform: translateY(0); opacity: 0.7; }
          100% { transform: translateY(-150px); opacity: 0; }
        }
        .animate-bubble {
          animation: bubble 5s infinite ease-in-out;
        }

        @keyframes breath {
          0%,100% { transform: scale(1); opacity: .85; }
          50% { transform: scale(1.28); opacity: 1; }
        }

        .rotate-y-180 { transform: rotateY(180deg); }
        .rotate-y-0 { transform: rotateY(0deg); }

        /* small helper for flipping card transform origin */
        .flip-front { backface-visibility: hidden; -webkit-backface-visibility: hidden; }
        @keyframes pop {
          from {
            opacity: 0;
            transform: scale(0.88);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        } 
      `}</style>
    </div>
  );
}
