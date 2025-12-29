import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { BarChart3, PieChart as PieChartIcon } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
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

const moodEmoji = (v) => (v >= 5 ? '😄' : v >= 4 ? '🙂' : v >= 3 ? '😐' : v >= 2 ? '😕' : '😢');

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
  { key: 'Great', min: 5, color: 'hsl(142, 71%, 45%)' },
  { key: 'Good', min: 4, color: 'hsl(88, 50%, 50%)' },
  { key: 'Okay', min: 3, color: 'hsl(45, 93%, 60%)' },
  { key: 'Not Good', min: 2, color: 'hsl(30, 90%, 55%)' },
  { key: 'Bad', min: 0, color: 'hsl(0, 75%, 60%)' },
];

const buildMoodSummary = (data) => {
  const counts = MOOD_BUCKETS.map((b) => ({
    key: b.key,
    value: 0,
    color: b.color,
  }));

  data.forEach((d) => {
    for (let i = 0; i < MOOD_BUCKETS.length; i++) {
      if (d.mood >= MOOD_BUCKETS[i].min && (i === 0 || d.mood < MOOD_BUCKETS[i - 1].min)) {
        counts[i].value += 1;
        break;
      }
    }
  });

  return counts;
};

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
    <div className="bg-card border border-border rounded-xl px-3 py-2 shadow-lg">
      <p className="font-medium text-foreground">{d.label}</p>
      <p className="text-primary">
        Mood: {mood} {moodEmoji(mood)}
      </p>
    </div>
  );
};

const EmojiYAxisTick = ({ x, y, payload }) => (
  <text x={x - 6} y={y + 6} textAnchor="end" fontSize={18} pointerEvents="none">
    {moodEmoji(payload.value)}
  </text>
);

const CustomScatterXAxisTick = ({ x, y, payload, data }) => {
  const label = data[payload.value]?.label;
  if (!label) return null;

  return (
    <text x={x} y={y + 15} textAnchor="middle" fontSize={12} className="fill-muted-foreground">
      {label}
    </text>
  );
};

export default function MoodTracker() {
  const [chartRange, setChartRange] = useState('weekly');
  const [chartType, setChartType] = useState('bars');
  const [countRange, setCountRange] = useState('weekly');
  const [countType, setCountType] = useState('donut');

  const chartData = useMemo(() => {
    if (chartRange === 'weekly') return weekly;
    if (chartRange === 'monthly') return monthly;
    return yearly;
  }, [chartRange]);

  const scatterData = chartData.map((d, i) => ({
    index: i,
    mood: d.mood,
    label: d.label,
  }));

  const countSourceData = useMemo(() => {
    if (countRange === 'weekly') return weekly;
    if (countRange === 'monthly') return monthly;
    return yearly;
  }, [countRange]);

  const moodSummary = useMemo(() => buildMoodSummary(countSourceData), [countSourceData]);
  const total = useMemo(() => moodSummary.reduce((s, i) => s + i.value, 0), [moodSummary]);

  const chartTypes = [
    { key: 'bars', icon: ImStatsBars },
    { key: 'line', icon: GiChart },
    { key: 'dots', icon: RiBubbleChartFill },
  ];

  return (
    <PageLayout
      title="Mood Insights"
      subtitle="Track your emotional patterns and discover what affects your mood"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-foreground font-display text-lg">Mood Chart</h2>
              <p className="text-sm text-muted-foreground">Dec 16 – Dec 22</p>
            </div>
            <div className="flex gap-1">
              {/* eslint-disable-next-line no-unused-vars*/}
              {chartTypes.map(({ key, icon: Icon }) => (
                <Button
                  key={key}
                  variant={chartType === key ? 'lavender' : 'ghost'}
                  size="sm"
                  onClick={() => setChartType(key)}
                  className="px-4 py-6 rounded-full"
                >
                  <Icon className="!w-5 !h-5" />
                </Button>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            {['weekly', 'monthly', 'yearly'].map((r) => (
              <Button
                key={r}
                variant={chartRange === r ? 'default' : 'outline'}
                size="sm"
                onClick={() => setChartRange(r)}
                className="capitalize rounded-full"
              >
                {r}
              </Button>
            ))}
          </div>

          <div className="h-[300px]">
            <ResponsiveContainer>
              {chartType === 'bars' && (
                <BarChart data={chartData} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="label" className="text-muted-foreground" />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                  <Tooltip content={<CustomTooltip />} />
                  <Bar dataKey="mood" fill="hsl(var(--primary))" radius={[8, 8, 0, 0]} />
                </BarChart>
              )}

              {chartType === 'line' && (
                <LineChart data={chartData} margin={{ top: 10, right: 15, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                  <XAxis dataKey="label" className="text-muted-foreground" />
                  <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line
                    dataKey="mood"
                    stroke="hsl(var(--primary))"
                    strokeWidth={3}
                    dot={<EmojiDot />}
                  />
                </LineChart>
              )}

              {chartType === 'dots' && (
                <ScatterChart margin={{ top: 10, right: 15, left: 0, bottom: 8 }}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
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
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6"
        >
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="font-bold text-foreground font-display text-lg">Mood Count</h2>
              <p className="text-sm text-muted-foreground">Distribution overview</p>
            </div>
            <div className="flex gap-1">
              <Button
                variant={countType === 'donut' ? 'lavender' : 'ghost'}
                size="sm"
                onClick={() => setCountType('donut')}
                className="px-4 py-6 rounded-full"
              >
                <PiChartDonutFill className="!w-5 !h-5" />
              </Button>
              <Button
                variant={countType === 'radar' ? 'lavender' : 'ghost'}
                size="sm"
                onClick={() => setCountType('radar')}
                className="px-4 py-6 rounded-full"
              >
                <AiOutlineRadarChart className="!w-5 !h-5" />
              </Button>
            </div>
          </div>

          <div className="flex gap-2 mb-4">
            {['weekly', 'monthly', 'yearly'].map((r) => (
              <Button
                key={r}
                variant={countRange === r ? 'default' : 'outline'}
                size="sm"
                onClick={() => setCountRange(r)}
                className="capitalize rounded-full"
              >
                {r}
              </Button>
            ))}
          </div>

          <div className="h-[240px]">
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
                  <text
                    x="50%"
                    y="50%"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="fill-foreground text-2xl font-bold"
                  >
                    {total}
                  </text>
                </PieChart>
              ) : (
                <RadarChart data={moodSummary.map((s) => ({ subject: s.key, value: s.value }))}>
                  <PolarGrid className="stroke-border" />
                  {/* show emoji + label on each axis */}
                  <PolarAngleAxis
                    dataKey="subject"
                    tickFormatter={(subject) => `${moodKeyEmoji(subject)} ${subject}`}
                    tick={{ fontSize: 13 }}
                    className="hsl(260 60% 70%)"
                  />
                  <PolarRadiusAxis hide />
                  <Radar
                    dataKey="value"
                    stroke="hsl(280 58% 67%)"
                    fill="hsl(280 58% 67%)"
                    fillOpacity={0.4}
                  />
                </RadarChart>
              )}
            </ResponsiveContainer>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {moodSummary.map((s) => (
              <div key={s.key} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded" style={{ backgroundColor: s.color }} />
                <span className="text-lg">{moodKeyEmoji(s.key)}</span>
                <div>
                  <p className="font-bold text-foreground">{s.value}</p>
                  <p className="text-xs text-muted-foreground">{s.key}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </PageLayout>
  );
}
