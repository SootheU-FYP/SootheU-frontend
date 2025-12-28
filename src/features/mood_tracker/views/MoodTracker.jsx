import { FaLeaf } from 'react-icons/fa';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend,
  Cell,
} from 'recharts';

/* ---------- sample data ---------- */
const lineData = [
  { day: '16', mood: 3 },
  { day: '17', mood: 4 },
  { day: '18', mood: 2 },
  { day: '19', mood: 1 },
  { day: '20', mood: 5 },
  { day: '21', mood: 3 },
  { day: '22', mood: 4 },
];

const radarData = [
  { subject: 'Happy', count: 113 },
  { subject: 'Neutral', count: 86 },
  { subject: 'Sad', count: 60 },
  { subject: 'Tired', count: 28 },
  { subject: 'Angry', count: 55 },
];

/* ---------- Helpers ---------- */
const MoodDot = ({ cx, cy, payload }) => {
  const m = payload.mood;
  const emoji = m >= 5 ? '😄' : m >= 4 ? '🙂' : m >= 3 ? '😐' : m >= 2 ? '😕' : '😢';
  return (
    <text x={cx - 8} y={cy + 6} fontSize={18} style={{ pointerEvents: 'none' }}>
      {emoji}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const entry = payload[0].payload;

  return (
    <div className="bg-[#FFF3F3] border border-[#793eab]/30 shadow-md p-3 text-xs rounded-xl">
      <div className="font-semibold text-[#310b5a]">Dec {entry.day}</div>
      <div className="text-[#793eab]">Mood level: {entry.mood}</div>
    </div>
  );
};

export default function MoodTracker() {
  return (
    <div className="bg-[#FFF3F3]">
      <div className="min-h-screen  p-6 max-w-5xl mx-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6 pt-10">
          <div className="flex items-center gap-3">
            <div className="bg-white p-2 rounded-xl shadow-sm border border-[#793eab]/20">
              <FaLeaf className="text-[#310b5a]" />
            </div>
            <div>
              <h1 className="text-sm font-semibold text-[#310b5a]">Insights</h1>
              <p className="text-xs text-[#793eab]">Overview of your mood</p>
            </div>
          </div>
        </header>

        <div className="flex flex-col md:flex-row gap-6 mt-8">
          {/* Mood Chart */}
          <section className="bg-white rounded-3xl p-5 shadow-md border border-[#793eab]/20 md:flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#310b5a]">Mood Chart</h2>
                <p className="text-xs text-[#793eab]">Dec 16 – Dec 22, 2024</p>
              </div>
              <div className="flex gap-2 text-xs">
                <button className="px-3 py-1 bg-[#793eab]/10 text-[#310b5a] rounded-full font-medium">
                  Weekly
                </button>
                <button className="px-3 py-1 rounded-full border border-[#793eab]/30 text-[#793eab] hover:bg-[#793eab]/10 transition">
                  Monthly
                </button>
              </div>
            </div>

            <div className="w-full h-56 md:h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData}>
                  <XAxis dataKey="day" stroke="#793eab" />
                  <YAxis domain={[0, 6]} hide />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    type="monotone"
                    dataKey="mood"
                    stroke="#310b5a"
                    strokeWidth={3}
                    dot={<MoodDot />}
                    activeDot={{ r: 6 }}
                    isAnimationActive={false}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          {/* Mood Count */}
          <section className="bg-white rounded-3xl p-5 shadow-md border border-[#793eab]/20 md:flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-sm font-semibold text-[#310b5a]">Mood Count</h2>
                <p className="text-xs text-[#793eab]">Yearly · 2024</p>
              </div>
              <span className="px-3 py-1 bg-[#793eab]/10 text-[#310b5a] rounded-full text-xs font-medium">
                Yearly
              </span>
            </div>

            <div className="w-full h-72 md:h-80">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                  <PolarGrid stroke="#793eab" strokeOpacity={0.2} />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#310b5a', fontSize: 12 }} />
                  <PolarRadiusAxis domain={[0, 140]} tick={false} />
                  <Radar
                    name="Mood Frequency"
                    dataKey="count"
                    stroke="#310b5a"
                    fill="#793eab"
                    fillOpacity={0.2}
                  />
                  {radarData.map((_, idx) => (
                    <Cell key={idx} />
                  ))}
                  <Legend />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
