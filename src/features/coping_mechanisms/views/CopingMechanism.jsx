import React, { useState } from 'react';
import {
  FaWind,
  FaBed,
  FaHandPaper,
  FaStickyNote,
  FaClock,
  FaRunning,
  FaCheckCircle,
  FaPenNib,
  FaPaperPlane,
  FaHandsHelping,
  FaBrain,
  FaExclamationTriangle,
  FaMapMarkerAlt,
  FaCompass,
  FaRocket,
} from 'react-icons/fa';

const INTERVENTIONS = [
  {
    id: 'breathing_4_7_8',
    title: 'Slow Breathing for Busy Minds',
    icon: <FaWind size={22} />,
    duration: 180,
    description:
      'Let’s slow things down together. Follow a gentle breathing rhythm to help your body feel safer.',
    audio: 'audio/breathing_4_7_8_v1.mp3',
    triggers: ['stress', 'overwhelm'],
  },
  {
    id: 'body_scan_3min',
    title: 'Tiny Body Relax',
    icon: <FaBed size={22} />,
    duration: 180,
    description:
      'Take a short pause to notice your body from head to toe and gently release tension.',
    audio: 'audio/body_scan_3min_v1.mp3',
    triggers: ['stress', 'tiredness'],
  },
  {
    id: 'grounding_54321',
    title: 'Back to the Present',
    icon: <FaHandPaper size={22} />,
    duration: 90,
    description:
      'When anxiety spikes, this helps bring your attention back to what’s real and safe around you.',
    audio: 'audio/grounding_54321_v1.mp3',
    triggers: ['panic', 'anxiety'],
  },
  {
    id: 'worry_parking_lot',
    title: 'Park That Thought',
    icon: <FaStickyNote size={22} />,
    duration: 180,
    description:
      'Write the worry down and set it aside for later, so your mind can rest right now.',
    audio: null,
    triggers: ['rumination', 'anxiety'],
  },
  {
    id: 'pomodoro_timebox_25_5',
    title: 'Focus Sprint',
    icon: <FaClock size={22} />,
    duration: 1500,
    description: 'Focus for a short stretch, then take a real break. Small effort still counts.',
    audio: 'audio/timer_pomodoro_end_v1.mp3',
    triggers: ['productivity', 'procrastination'],
  },
  {
    id: 'activation_routine_3min',
    title: 'Gentle Get-Going',
    icon: <FaRunning size={22} />,
    duration: 180,
    description: 'Light movement and one tiny step to help your body and mind wake up softly.',
    audio: null,
    triggers: ['low_motivation'],
  },
  {
    id: 'behavioral_activation_task',
    title: 'Mood Lifter',
    icon: <FaCheckCircle size={22} />,
    duration: 600,
    description: 'Choose one small activity that brings even a little relief and log it.',
    audio: null,
    triggers: ['low_mood'],
  },
  {
    id: 'affirmation_rewrite',
    title: 'Talk to Yourself Kindly',
    icon: <FaPenNib size={22} />,
    duration: 300,
    description: 'Turn a harsh thought into something fair, balanced, and supportive.',
    audio: null,
    triggers: ['self_criticism'],
  },
  {
    id: 'reach_out_script',
    title: 'You’re Not Alone',
    icon: <FaPaperPlane size={22} />,
    duration: 180,
    description: 'Simple message templates to help you reach out when it feels hard.',
    audio: null,
    triggers: ['loneliness'],
  },
  {
    id: 'deescalation_5min',
    title: 'Calm the Moment',
    icon: <FaHandsHelping size={22} />,
    duration: 300,
    description:
      'Pause, breathe, and express what you feel and need without escalating the situation.',
    audio: 'audio/deescalation_guide_v1.mp3',
    triggers: ['conflict'],
  },
  {
    id: 'emotion_labeling_60s',
    title: 'Name the Feeling',
    icon: <FaBrain size={22} />,
    duration: 60,
    description: 'Put words to what you’re feeling and choose one gentle next step.',
    audio: null,
    triggers: ['dysregulation'],
  },
  {
    id: 'crisis_toolbox_quick',
    title: 'You Matter — Help Is Here',
    icon: <FaExclamationTriangle size={22} />,
    duration: 60,
    description:
      'Immediate support and crisis resources. If you’re in danger, please seek emergency help.',
    audio: 'audio/crisis_instructions_v1.mp3',
    triggers: ['suicidal_ideation'],
    risk: 'high',
  },
  {
    id: 'trigger_tracker_entry',
    title: 'Pattern Finder',
    icon: <FaMapMarkerAlt size={22} />,
    duration: 120,
    description: 'Log what triggered the feeling so patterns become clearer over time.',
    audio: null,
    triggers: ['trauma'],
  },
  {
    id: 'values_clarification_5q',
    title: 'What Matters to You',
    icon: <FaCompass size={22} />,
    duration: 300,
    description: 'Reflect on what truly matters and choose one value to focus on this week.',
    audio: null,
    triggers: ['meaninglessness'],
  },
  {
    id: 'good_enough_20min',
    title: 'Good Enough Is Enough',
    icon: <FaRocket size={22} />,
    duration: 1200,
    description: 'Work without chasing perfection. Progress matters more than pressure.',
    audio: null,
    triggers: ['perfectionism'],
  },
];

function Sidebar({ interventions, onSelect, activeId }) {
  return (
    <aside className="md:w-80 w-full md:h-full bg-[#FFF3F3] border-r border-[#e9dfe0] p-6 flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div
          className="w-10 h-10 rounded flex items-center justify-center"
          style={{ backgroundColor: '#310b5a', color: '#FFF3F3', fontWeight: 700 }}
        >
          SU
        </div>
        <div>
          <h1 className="text-lg font-bold" style={{ color: '#310b5a' }}>
            SootheU Wireframes
          </h1>
          <p className="text-xs text-[#5a3a6a]">Micro-intervention prototype</p>
        </div>
      </div>

      <nav className="flex-1 overflow-auto">
        <h2 className="text-xs uppercase text-[#5a3a6a] mb-3">Interventions</h2>
        <ul className="space-y-2">
          {interventions.map((it) => (
            <li key={it.id}>
              <button
                onClick={() => onSelect(it)}
                className={`w-full text-left px-3 py-2 rounded-md flex items-center gap-3 transition`}
                style={{ backgroundColor: activeId === it.id ? '#f3e9fb' : 'transparent' }}
              >
                <div style={{ color: '#793eab' }}>{it.icon}</div>
                <div className="flex-1">
                  <div className="font-medium" style={{ color: '#310b5a' }}>
                    {it.title}
                  </div>
                  <div className="text-xs text-[#5a3a6a]">
                    {it.triggers?.slice(0, 2).join(' • ')}
                  </div>
                </div>
                <div className="text-sm text-[#5a3a6a]">{Math.round((it.duration || 0) / 60)}m</div>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      <div className="mt-6">
        <button
          className="w-full py-2 rounded-md"
          style={{ backgroundColor: '#793eab', color: '#FFF3F3' }}
        >
          Calm Me Now
        </button>
        <p className="text-xs text-[#5a3a6a] mt-2">
          Pinned: Crisis toolbox, quick access to favorites.
        </p>
      </div>
    </aside>
  );
}

function InterventionCard({ it, onOpen }) {
  return (
    <div className="bg-white rounded-lg p-4 flex flex-col justify-between h-full shadow-sm">
      <div className="flex items-center gap-3">
        <div style={{ color: '#793eab' }}>{it.icon}</div>
        <div>
          <h3 className="text-md font-semibold text-[#310b5a]">{it.title}</h3>
          <p className="text-sm text-[#5a3a6a]">{it.description}</p>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between">
        <div className="text-sm text-[#5a3a6a]">{it.triggers?.join(', ')}</div>
        <div className="flex items-center gap-2">
          <div className="text-sm text-[#5a3a6a]">{Math.round((it.duration || 0) / 60)}m</div>
          <button
            onClick={() => onOpen(it)}
            className="px-3 py-1 rounded text-white text-sm"
            style={{ backgroundColor: '#793eab' }}
          >
            Open
          </button>
        </div>
      </div>
    </div>
  );
}

function InterventionModal({ intervention, onClose }) {
  const [started, setStarted] = useState(false);
  const [mood, setMood] = useState(0);
  const [note, setNote] = useState('');

  const start = () => setStarted(true);
  const complete = () => {
    setStarted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-stretch justify-center p-4 md:p-8">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/30" onClick={onClose} aria-hidden></div>

      {/* Modal */}
      <div
        className="relative w-full max-w-2xl bg-[#FFF3F3] rounded-lg shadow-lg overflow-auto p-6"
        style={{ border: `1px solid #e9dfe0` }}
      >
        <h2 className="text-xl font-bold text-[#310b5a] mb-4">{intervention.title}</h2>
        <p className="text-sm text-[#5a3a6a] mb-4">{intervention.description}</p>

        {/* Start / Complete Button */}
        {!started ? (
          <button onClick={start} className="px-4 py-2 rounded-md bg-[#793eab] text-white mb-4">
            Start Intervention
          </button>
        ) : (
          <button onClick={complete} className="px-4 py-2 rounded-md bg-[#10b981] text-white mb-4">
            Complete
          </button>
        )}

        {/* Mood Slider */}
        {started && (
          <div className="mb-4">
            <label className="text-sm text-[#310b5a] block mb-1">How do you feel?</label>
            <input
              type="range"
              min="0"
              max="10"
              value={mood}
              onChange={(e) => setMood(Number(e.target.value))}
              className="w-full"
            />
            <div className="text-xs text-[#5a3a6a] mt-1">Mood: {mood}/10</div>
          </div>
        )}

        {/* Notes */}
        {started && (
          <div>
            <label className="text-sm text-[#310b5a] block mb-1">Notes</label>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Write your thoughts here..."
              className="w-full border border-[#e9dfe0] rounded p-2 text-sm text-[#310b5a]"
            />
          </div>
        )}
      </div>
    </div>
  );
}

export default function CopingMechanism() {
  const [selected, setSelected] = useState(null);

  const openIntervention = (it) => {
    setSelected(it);
  };
  const closeIntervention = () => setSelected(null);

  return (
    <div
      className="min-h-screen flex flex-col md:flex-row"
      style={{ backgroundColor: '#FFF3F3', color: '#310b5a' }}
    >
      {/* Sidebar only for md+ */}
      <div className="hidden md:block">
        <Sidebar
          interventions={INTERVENTIONS}
          onSelect={openIntervention}
          activeId={selected?.id}
        />
      </div>

      <main className="flex-1 p-4 md:p-10 overflow-auto">
        <div className="max-w-7xl mx-auto">
          <header className="flex items-center justify-between mb-6 md:mb-8">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold" style={{ color: '#310b5a' }}>
                Little Tools to Help You Feel Better
              </h2>
              <p className="text-sm text-[#5a3a6a] mt-1">
                Small, science-backed tools you can use when emotions feel heavy. Tap a card to
                explore.
              </p>
            </div>
          </header>

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {INTERVENTIONS.map((it) => (
              <div key={it.id} className="h-40">
                <InterventionCard it={it} onOpen={openIntervention} />
              </div>
            ))}
          </section>
        </div>
      </main>

      {selected && <InterventionModal intervention={selected} onClose={closeIntervention} />}
    </div>
  );
}
