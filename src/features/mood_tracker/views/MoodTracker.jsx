import { useState, useMemo } from 'react';
import { FaLeaf } from 'react-icons/fa';
import { ImStatsBars } from 'react-icons/im';
import { GiChart } from 'react-icons/gi';
import { RiBubbleChartFill } from 'react-icons/ri';
import { AiOutlineRadarChart } from 'react-icons/ai';
import { PiChartDonutFill } from 'react-icons/pi';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  BarChart,
  Bar,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ScatterChart,
  Scatter,
} from 'recharts';

const CHART_MARGIN = {
  top: 24,
  right: 24,
  bottom: 32,
  left: 32,
};

const MOOD_CHART_ICONS = {
  bars: ImStatsBars,
  line: GiChart,
  dots: RiBubbleChartFill,
};

const MOOD_COUNT_ICONS = {
  radar: AiOutlineRadarChart,
  donut: PiChartDonutFill,
};

const moodEmoji = (v) => (v >= 5 ? '😄' : v >= 4 ? '🙂' : v >= 3 ? '😐' : v >= 2 ? '😕' : '😢');

/* ------------------ SAMPLE DATA ------------------ */
const weekly = [
  { label: '16', mood: 3 },
  { label: '17', mood: 4 },
  { label: '18', mood: 2 },
  { label: '19', mood: 3 },
  { label: '20', mood: 5 },
  { label: '21', mood: 3 },
  { label: '22', mood: 4 },
];

const monthly = [
  { label: 'Week 1', mood: 3.4 },
  { label: 'Week 2', mood: 3.9 },
  { label: 'Week 3', mood: 3.2 },
  { label: 'Week 4', mood: 4.1 },
];

const yearly = [
  { label: 'Jan', mood: 3.5 },
  { label: 'Feb', mood: 3.8 },
  { label: 'Mar', mood: 3.2 },
  { label: 'Apr', mood: 3.6 },
  { label: 'May', mood: 3.7 },
  { label: 'Jun', mood: 3.9 },
];

const MOOD_BUCKETS = [
  { key: 'Great', min: 5, color: '#3bb273' },
  { key: 'Good', min: 4, color: '#7bbf3b' },
  { key: 'Okay', min: 3, color: '#f5c741' },
  { key: 'Not Good', min: 2, color: '#f29b2e' },
  { key: 'Bad', min: 0, color: '#e85a5a' },
];

/* ------------------ SUMMARY DATA HELPER ------------------ */
const buildMoodSummary = (data) => {
  const counts = MOOD_BUCKETS.map((b) => ({
    key: b.key,
    value: 0,
    color: b.color,
  }));

  data.forEach((d) => {
    // pick the bucket whose min <= mood < previous bucket's min
    for (let i = 0; i < MOOD_BUCKETS.length; i++) {
      if (d.mood >= MOOD_BUCKETS[i].min && (i === 0 || d.mood < MOOD_BUCKETS[i - 1].min)) {
        counts[i].value += 1;
        break;
      }
    }
  });

  return counts;
};

/* ------------------ UI HELPERS ------------------ */
const moodKeyEmoji = (key) => {
  switch (key) {
    case 'Great':
      return '😄';
    case 'Good':
      return '🙂';
    case 'Okay':
      return '😐';
    case 'Not Good':
      return '😕';
    case 'Bad':
      return '😢';
    default:
      return '';
  }
};

const EmojiDot = ({ cx, cy, payload }) => {
  if (cx == null || cy == null) return null;
  const m = payload.mood ?? payload.y;
  return (
    <text x={cx - 8} y={cy + 6} fontSize={18} pointerEvents="none">
      {moodEmoji(m)}
    </text>
  );
};

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const d = payload[0].payload;
  const mood = d.mood ?? d.y;
  return (
    <div
      style={{
        background: '#FFF3F3',
        border: '1px solid #793eab40',
        padding: 8,
        borderRadius: 8,
        color: '#310b5a',
        fontSize: 12,
      }}
    >
      <strong>{d.label}</strong>
      <div style={{ color: '#793eab' }}>
        Mood: {mood} {moodEmoji(mood)}
      </div>
    </div>
  );
};

/*------------------- Y-axis labels -----------*/
const EmojiYAxisTick = ({ x, y, payload }) => (
  <text x={x - 6} y={y + 6} textAnchor="end" fontSize={18} pointerEvents="none">
    {moodEmoji(payload.value)}
  </text>
);
/*------------------ Custom X-axis tick for scatter or dot chart ----------------- */
const CustomScatterXAxisTick = ({ x, y, payload, data }) => {
  const label = data[payload.value]?.label;
  if (!label) return null;

  return (
    <text x={x} y={y + 15} textAnchor="middle" fontSize={12} fill="#310b5a">
      {label}
    </text>
  );
};

/* ------------------ MAIN COMPONENT ------------------ */
export default function MoodDashboard() {
  // Mood Chart controls
  const [chartRange, setChartRange] = useState('weekly');
  const [chartType, setChartType] = useState('bars');

  // Mood Count controls
  const [countRange, setCountRange] = useState('weekly');
  const [countType, setCountType] = useState('donut');

  // source data for charts
  const chartData = useMemo(() => {
    if (chartRange === 'weekly') return weekly;
    if (chartRange === 'monthly') return monthly;
    return yearly;
  }, [chartRange]);

  //For scatter or dot chart
  const scatterData = chartData.map((d, i) => ({
    index: i,
    mood: d.mood,
    label: d.label,
  }));

  // moodSummary derived from chosen countRange
  const countSourceData = useMemo(() => {
    if (countRange === 'weekly') return weekly;
    if (countRange === 'monthly') return monthly;
    return yearly;
  }, [countRange]);

  const moodSummary = useMemo(() => buildMoodSummary(countSourceData), [countSourceData]);
  const total = useMemo(() => moodSummary.reduce((s, i) => s + i.value, 0), [moodSummary]);

  // For chart icons
  const chartIconButtons = Object.entries(MOOD_CHART_ICONS).map(([type, Icon]) => {
    const IconTag = Icon; // now ESLint sees it used
    return (
      <button
        key={type}
        onClick={() => setChartType(type)}
        className="px-3 py-1 rounded-full text-sm"
        style={{
          background: chartType === type ? '#793eab' : 'transparent',
          color: chartType === type ? '#fff' : '#310b5a',
          border: '1px solid #793eab30',
        }}
      >
        <IconTag size={18} />
      </button>
    );
  });

  // For count icons
  const countIconButtons = Object.entries(MOOD_COUNT_ICONS).map(([type, Icon]) => {
    const IconTag = Icon;
    return (
      <button
        key={type}
        onClick={() => setCountType(type)}
        className="px-3 py-1 rounded-full text-sm"
        style={{
          background: countType === type ? '#793eab' : 'transparent',
          color: countType === type ? '#fff' : '#310b5a',
          border: '1px solid #793eab30',
        }}
      >
        <IconTag size={18} />
      </button>
    );
  });

  return (
    <div style={{ background: '#FFF3F3', minHeight: '100vh', padding: 20 }}>
      <div className="max-w-5xl mx-auto">
        {/* HEADER */}
        <header className="flex items-center gap-3 mb-6">
          <div
            className="p-2 rounded-xl"
            style={{ background: '#fff', border: '1px solid #793eab30' }}
          >
            <FaLeaf style={{ color: '#310b5a' }} />
          </div>
          <div>
            <h1 style={{ color: '#310b5a', fontWeight: 700 }}>Insights</h1>
            <p style={{ color: '#793eab', fontSize: 13 }}>Overview of your mood</p>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* ================= MOOD CHART ================= */}
          <section className="bg-white rounded-2xl p-5 shadow border border-[#793eab20]">
            <div className="flex justify-between mb-3">
              <div>
                <h2 className="font-semibold text-[#310b5a]">Mood Chart</h2>
                <p className="text-sm text-[#793eab]">Dec 16 – Dec 22</p>
              </div>

              {/* Chart icons */}
              <div className="flex gap-1">{chartIconButtons}</div>
            </div>

            {/* Range */}
            <div className="flex gap-2 mb-3">
              {['weekly', 'monthly', 'yearly'].map((r) => (
                <button
                  key={r}
                  onClick={() => setChartRange(r)}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    background: chartRange === r ? '#310b5a' : 'transparent',
                    color: chartRange === r ? '#fff' : '#310b5a',
                    border: '1px solid #793eab30',
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            <div style={{ height: 300 }}>
              <ResponsiveContainer>
                {chartType === 'bars' && (
                  <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                    <CartesianGrid stroke="#eee" />
                    <XAxis dataKey="label" />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar dataKey="mood" fill="#793eab" radius={[8, 8, 0, 0]} />
                  </BarChart>
                )}

                {chartType === 'line' && (
                  <LineChart data={chartData} margin={{ top: 10, right: 15, left: 0, bottom: 8 }}>
                    <CartesianGrid stroke="#eee" />
                    <XAxis dataKey="label" />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line dataKey="mood" stroke="#310b5a" strokeWidth={3} dot={<EmojiDot />} />
                  </LineChart>
                )}

                {chartType === 'dots' && (
                  <ScatterChart margin={{ top: 10, right: 15, left: 0, bottom: 8 }}>
                    <CartesianGrid stroke="#eee" />

                    <XAxis
                      type="number"
                      dataKey="index"
                      domain={[0, scatterData.length - 1]}
                      tick={(props) => <CustomScatterXAxisTick {...props} data={scatterData} />}
                    />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Scatter
                      data={scatterData}
                      dataKey="mood"
                      shape={(props) => <EmojiDot {...props} />}
                    />
                  </ScatterChart>
                )}
              </ResponsiveContainer>
            </div>
          </section>

          {/* ================= MOOD COUNT ================= */}
          <section className="bg-white rounded-2xl p-5 shadow border border-[#793eab20]">
            <div className="flex justify-between mb-3">
              <div>
                <h2 className="font-semibold text-[#310b5a]">Mood Count</h2>
                <p className="text-sm text-[#793eab]">2024</p>
              </div>

              <div className="flex gap-1">{countIconButtons}</div>
            </div>

            <div className="flex gap-2 mb-3">
              {['weekly', 'monthly', 'yearly'].map((r) => (
                <button
                  key={r}
                  onClick={() => setCountRange(r)}
                  className="px-3 py-1 rounded-full text-sm"
                  style={{
                    background: countRange === r ? '#310b5a' : 'transparent',
                    color: countRange === r ? '#fff' : '#310b5a',
                    border: '1px solid #793eab30',
                  }}
                >
                  {r}
                </button>
              ))}
            </div>

            <div style={{ height: 280 }}>
              <ResponsiveContainer>
                {countType === 'donut' ? (
                  <PieChart>
                    <Pie
                      data={moodSummary}
                      dataKey="value"
                      nameKey="key"
                      innerRadius="50%"
                      outerRadius="80%"
                      paddingAngle={6}
                    >
                      {moodSummary.map((s, i) => (
                        <Cell key={i} fill={s.color} />
                      ))}
                    </Pie>

                    {/* center count */}
                    <text
                      x="50%"
                      y="50%"
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#310b5a"
                      fontSize={22}
                      fontWeight={700}
                    >
                      {total}
                    </text>
                  </PieChart>
                ) : (
                  <RadarChart data={moodSummary.map((s) => ({ subject: s.key, value: s.value }))}>
                    <PolarGrid stroke="#793eab30" />
                    {/* show emoji + label on each axis */}
                    <PolarAngleAxis
                      dataKey="subject"
                      tickFormatter={(subject) => `${moodKeyEmoji(subject)} ${subject}`}
                      tick={{ fill: '#310b5a', fontSize: 12 }}
                    />
                    <PolarRadiusAxis hide />
                    <Radar dataKey="value" stroke="#310b5a" fill="#793eab" fillOpacity={0.2} />
                  </RadarChart>
                )}
              </ResponsiveContainer>
            </div>

            {/* Legend: emoji, colored swatch, count, label */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              {moodSummary.map((s) => (
                <div key={s.key} className="flex items-center gap-3">
                  <div style={{ width: 12, height: 12, borderRadius: 3, background: s.color }} />
                  <div style={{ fontSize: 18 }}>{moodKeyEmoji(s.key)}</div>
                  <div>
                    <div style={{ fontWeight: 700, color: '#310b5a' }}>{s.value}</div>
                    <div style={{ color: '#793eab', fontSize: 12 }}>{s.key}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
