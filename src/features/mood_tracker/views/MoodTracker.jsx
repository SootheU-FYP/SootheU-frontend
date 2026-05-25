import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ImStatsBars } from 'react-icons/im';
import { GiChart } from 'react-icons/gi';
import { RiBubbleChartFill } from 'react-icons/ri';
import { AiOutlineRadarChart } from 'react-icons/ai';
import { PiChartDonutFill } from 'react-icons/pi';
import { Heart } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import { ScrollArea } from '../../../components/ui/scroll-area';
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
import { moodTrackerController } from '../controllers/mood_tracker.controller';

const moodEmoji = (v) => (v >= 5 ? '😄' : v >= 4 ? '🙂' : v >= 3 ? '😐' : v >= 2 ? '😕' : '😢');

const MOOD_BUCKETS = {
  great: { label: 'Great', emoji: '😄', color: 'hsl(142, 71%, 45%)' },
  good: { label: 'Good', emoji: '🙂', color: 'hsl(88, 50%, 50%)' },
  okay: { label: 'Okay', emoji: '😐', color: 'hsl(45, 93%, 60%)' },
  not_good: { label: 'Not Good', emoji: '😕', color: 'hsl(30, 90%, 55%)' },
  bad: { label: 'Bad', emoji: '😢', color: 'hsl(0, 75%, 60%)' },
};

const INSIGHT_EMOTIONS = [
  { key: 'Admiration', bucket: 'great' },
  { key: 'Love', bucket: 'great' },
  { key: 'Amusement', bucket: 'great' },
  { key: 'Optimism', bucket: 'great' },
  { key: 'Approval', bucket: 'great' },
  { key: 'Caring', bucket: 'great' },
  { key: 'Relief', bucket: 'great' },
  { key: 'Gratitude', bucket: 'great' },
  { key: 'Excitement', bucket: 'great' },
  { key: 'Joy', bucket: 'great' },

  { key: 'Pride', bucket: 'good' },
  { key: 'Realization', bucket: 'good' },
  { key: 'Curiosity', bucket: 'good' },
  { key: 'Desire', bucket: 'good' },
  { key: 'Surprise', bucket: 'good' },

  { key: 'Neutral', bucket: 'okay' },
  { key: 'Confusion', bucket: 'okay' },

  { key: 'Nervousness', bucket: 'not_good' },
  { key: 'Annoyance', bucket: 'not_good' },
  { key: 'Disappointment', bucket: 'not_good' },
  { key: 'Disapproval', bucket: 'not_good' },
  { key: 'Embarrassment', bucket: 'not_good' },

  { key: 'Anger', bucket: 'bad' },
  { key: 'Remorse', bucket: 'bad' },
  { key: 'Sadness', bucket: 'bad' },
  { key: 'Disgust', bucket: 'bad' },
  { key: 'Grief', bucket: 'bad' },
  { key: 'Fear', bucket: 'bad' },
];

const rangeLabel = {
  weekly: 'Weekly',
  monthly: 'Monthly',
  yearly: 'Yearly',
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
/* Custom dot for LineChart to show emojis instead of circles. It uses the mood value to determine which emoji to show */
const EmojiDot = ({ cx, cy, payload }) => {
  if (cx == null || cy == null) return null;
  const m = payload.mood ?? payload.y;
  return (
    <text x={cx - 8} y={cy + 6} fontSize={18} pointerEvents="none">
      {moodEmoji(m)}
    </text>
  );
};
/* Custom tooltip to show mood value with emoji and label */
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
/* Custom YAxis tick to show emojis instead of numbers */
const EmojiYAxisTick = ({ x, y, payload }) => (
  <text x={x - 6} y={y + 6} textAnchor="end" fontSize={18} pointerEvents="none">
    {moodEmoji(payload.value)}
  </text>
);
/* Custom XAxis tick for ScatterChart to show labels instead of indices */
const CustomScatterXAxisTick = ({ x, y, payload, data }) => {
  const label = data[payload.value]?.label;
  if (!label) return null;

  return (
    <text x={x} y={y + 15} textAnchor="middle" fontSize={12} className="fill-muted-foreground">
      {label}
    </text>
  );
};

/* Dialog to show notes for a specific emotion and period */
function EmotionNotesDialog({ open, emotion, period, notes, loading, onClose }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-2xl w-[95%] rounded-3xl p-0 overflow-hidden">
        <div className="p-6">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-foreground">
              {emotion ? `${emotion.key} Notes` : 'Emotion Notes'}
            </DialogTitle>
            <p className="text-sm text-muted-foreground">
              {period ? `${rangeLabel[period]} period` : 'Selected period'}
            </p>
          </DialogHeader>

          <div className="mt-5">
            {loading ? (
              <div className="absolute inset-0 flex items-center justify-center gradient-soft">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
            ) : notes.length === 0 ? (
              <div className="py-10 text-center text-muted-foreground">
                No notes found for this emotion and period.
              </div>
            ) : (
              <ScrollArea className="max-h-[60vh] pr-4">
                <div className="space-y-3">
                  {notes.map((note) => (
                    <div
                      key={note.id}
                      className="rounded-2xl border border-border/60 bg-primary/30 p-4 shadow-sm"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-semibold text-foreground">{note.emotion}</p>
                          <p className="text-xs text-muted-foreground mt-1">
                            {new Date(note.detected_at).toLocaleString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2 text-xs">
                          <span className="rounded-full bg-white px-2 py-1 text-primary">
                            {note.mood_bucket?.replace('_', ' ')}
                          </span>
                          <span className="rounded-full bg-muted px-2 py-1 text-muted-foreground">
                            Intensity {note.intensity}/5
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-sm text-foreground/90 leading-relaxed whitespace-pre-wrap">
                        {note.note}
                      </p>

                      <p className="mt-3 text-xs text-muted-foreground">Source: {note.source}</p>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* Empty chart data */
const EMPTY_CHART_DATA = {
  weekly: [
    { label: 'Mon', mood: 1 },
    { label: 'Tue', mood: 1 },
    { label: 'Wed', mood: 1 },
    { label: 'Thu', mood: 1 },
    { label: 'Fri', mood: 1 },
    { label: 'Sat', mood: 1 },
    { label: 'Sun', mood: 1 },
  ],

  monthly: Array.from({ length: 30 }, (_, i) => ({
    label: `${i + 1}`,
    mood: 1,
  })),

  yearly: [
    { label: 'Jan', mood: 1 },
    { label: 'Feb', mood: 1 },
    { label: 'Mar', mood: 1 },
    { label: 'Apr', mood: 1 },
    { label: 'May', mood: 1 },
    { label: 'Jun', mood: 1 },
    { label: 'Jul', mood: 1 },
    { label: 'Aug', mood: 1 },
    { label: 'Sep', mood: 1 },
    { label: 'Oct', mood: 1 },
    { label: 'Nov', mood: 1 },
    { label: 'Dec', mood: 1 },
  ],
};

const EMPTY_COUNT_DATA = [
  {
    key: 'Great',
    value: 0,
    color: MOOD_BUCKETS.great.color,
  },
  {
    key: 'Good',
    value: 0,
    color: MOOD_BUCKETS.good.color,
  },
  {
    key: 'Okay',
    value: 0,
    color: MOOD_BUCKETS.okay.color,
  },
  {
    key: 'Not Good',
    value: 0,
    color: MOOD_BUCKETS.not_good.color,
  },
  {
    key: 'Bad',
    value: 0,
    color: MOOD_BUCKETS.bad.color,
  },
];

/* Main MoodTracker component that shows mood chart, count distribution and insights */
export default function MoodTracker() {
  const [chartRange, setChartRange] = useState('weekly');
  const [chartType, setChartType] = useState('bars');
  const [countRange, setCountRange] = useState('weekly');
  const [countType, setCountType] = useState('donut');
  const [insightRange, setInsightRange] = useState('weekly');

  const [chartData, setChartData] = useState([]);
  const [chartLoading, setChartLoading] = useState(true);

  const [countSummary, setCountSummary] = useState([]);
  const [countTotal, setCountTotal] = useState(0);
  const [countLoading, setCountLoading] = useState(true);

  const [selectedEmotion, setSelectedEmotion] = useState(null);
  const [notesOpen, setNotesOpen] = useState(false);
  const [notesLoading, setNotesLoading] = useState(false);
  const [emotionNotes, setEmotionNotes] = useState([]);

  const chartTypes = [
    { key: 'bars', icon: ImStatsBars },
    { key: 'line', icon: GiChart },
    { key: 'dots', icon: RiBubbleChartFill },
  ];
  /* Load chart data when chartRange changes */
  useEffect(() => {
    let ignore = false;

    const loadChart = async () => {
      try {
        setChartLoading(true);

        const data = await moodTrackerController.getChart(chartRange);

        if (ignore) return;

        setChartData(data.points ?? []);
      } catch (error) {
        if (!ignore) {
          console.error('Failed to load mood chart:', error);

          // keep empty fallback data visible
          setChartData([]);
        }
      } finally {
        if (!ignore) setChartLoading(false);
      }
    };

    loadChart();

    return () => {
      ignore = true;
    };
  }, [chartRange]);

  /* Load count summary data when countRange changes */
  useEffect(() => {
    let ignore = false;

    const loadCounts = async () => {
      try {
        setCountLoading(true);

        const data = await moodTrackerController.getCounts(countRange, 'bucket');

        if (ignore) return;

        const mapped = (data.items ?? []).map((item) => ({
          key: item.label,
          value: item.value,
          color: MOOD_BUCKETS[item.key]?.color ?? 'hsl(280 58% 67%)',
        }));

        setCountSummary(mapped);
        setCountTotal(data.total ?? 0);
      } catch (error) {
        if (!ignore) {
          console.error('Failed to load mood counts:', error);

          setCountSummary([]);
          setCountTotal(0);
        }
      } finally {
        if (!ignore) setCountLoading(false);
      }
    };

    loadCounts();

    return () => {
      ignore = true;
    };
  }, [countRange]);

  /* Prepare radar chart data from count summary */
  const radarData = useMemo(
    () => countSummary.map((s) => ({ subject: s.key, value: s.value })),
    [countSummary]
  );

  {
    /* Use empty data if API returns no data to show the charts with 0 values and proper labels instead of showing empty charts */
  }
  const displayChartData =
    chartData.length > 0
      ? chartData
      : EMPTY_CHART_DATA[chartRange].map((item) => ({
          ...item,
          value: 1,
        }));

  const displayCountSummary = countSummary.length > 0 ? countSummary : EMPTY_COUNT_DATA;

  const hasMoodData = chartData.length > 0;
  const hasCountData = countSummary.some((item) => item.value > 0);

  /* Handle emotion click to load notes for that emotion and open the dialog */
  const handleEmotionClick = async (emotion) => {
    setSelectedEmotion(emotion);
    setNotesOpen(true);
    setNotesLoading(true);
    setEmotionNotes([]);

    try {
      const data = await moodTrackerController.getNotes(emotion.key, insightRange);
      setEmotionNotes(data.notes ?? []);
    } catch (error) {
      console.error('Failed to load emotion notes:', error);
    } finally {
      setNotesLoading(false);
    }
  };

  return (
    <PageLayout
      title="Mood Insights"
      subtitle="Track your emotional patterns and discover what affects your mood"
    >
      {/* Mood Chart and Count Distribution sections side by side */}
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
              <p className="text-sm text-muted-foreground">
                {chartRange === 'weekly'
                  ? 'Last 7 days'
                  : chartRange === 'monthly'
                    ? 'Last 30 days'
                    : 'Last 12 months'}
              </p>
            </div>

            <div className="flex gap-1">
              {chartTypes.map((type) => {
                const ChartIcon = type.icon; // Directly extract and capitalize the component reference
                return (
                  <Button
                    key={type.key}
                    variant={chartType === type.key ? 'lavender' : 'ghost'}
                    size="sm"
                    onClick={() => setChartType(type.key)}
                    className="px-4 py-6 rounded-full"
                  >
                    <ChartIcon className="!w-5 !h-5" />
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Range selection buttons */}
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

          {/* Chart area with loading and error states */}
          <div className="relative h-[260px] sm:h-[300px] w-full overflow-hidden">
            {chartLoading ? (
              <div className="absolute inset-0 flex items-center justify-center gradient-soft">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
            ) : (
              <ResponsiveContainer>
                {chartType === 'bars' && (
                  <BarChart
                    data={displayChartData}
                    margin={{ top: 8, right: 8, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="label" className="text-muted-foreground" />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Bar
                      dataKey="mood"
                      fill="hsl(var(--primary))"
                      fillOpacity={hasMoodData ? 1 : 0.25}
                      radius={[8, 8, 0, 0]}
                    />
                  </BarChart>
                )}

                {chartType === 'line' && (
                  <LineChart
                    data={displayChartData}
                    margin={{ top: 10, right: 15, left: 0, bottom: 8 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
                    <XAxis dataKey="label" className="text-muted-foreground" />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      dataKey="mood"
                      stroke="hsl(var(--primary))"
                      strokeWidth={3}
                      strokeOpacity={hasMoodData ? 1 : 0.35}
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
                      domain={[0, Math.max(displayChartData.length - 1, 0)]}
                      tick={(props) => (
                        <CustomScatterXAxisTick {...props} data={displayChartData} />
                      )}
                    />
                    <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={<EmojiYAxisTick />} />
                    <Tooltip content={<CustomTooltip />} />
                    <Scatter
                      data={displayChartData.map((d, i) => ({
                        index: i,
                        mood: d.mood,
                        label: d.label,
                      }))}
                      dataKey="mood"
                      shape={(props) => <EmojiDot {...props} />}
                    />
                  </ScatterChart>
                )}
              </ResponsiveContainer>
            )}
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
            {/* Chart type selection buttons for count distribution */}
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
            {countLoading ? (
              <div className="absolute inset-0 flex items-center justify-center gradient-soft">
                <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
              </div>
            ) : (
              <ResponsiveContainer>
                {countType === 'donut' ? (
                  <PieChart>
                    <Pie
                      data={displayCountSummary}
                      dataKey="value"
                      nameKey="key"
                      innerRadius="50%"
                      outerRadius="80%"
                      paddingAngle={6}
                    >
                      {displayCountSummary.map((s, i) => (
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
                      {hasCountData ? countTotal : 0}
                    </text>
                  </PieChart>
                ) : (
                  <RadarChart data={radarData}>
                    <PolarGrid className="stroke-border" />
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
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {displayCountSummary.map((s) => (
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

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="glass-card rounded-3xl p-6 mt-6"
      >
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-5">
          <div>
            <h2 className="font-bold text-foreground font-display text-xl">Insight</h2>
            <p className="text-sm text-muted-foreground">
              Open any emotion to see your notes for the selected period.
            </p>
          </div>
          {/* Range selection for insights, it will affect the notes shown when clicking on emotions */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">Period</span>

            <select
              value={insightRange}
              onChange={(e) => setInsightRange(e.target.value)}
              className="
                rounded-full
                border border-border
                bg-card
                px-6 py-2
                text-sm
                text-foreground
                shadow-sm
                focus:outline-none
                focus:ring-2
                focus:ring-primary/40
              "
            >
              <option value="weekly" className="text-foreground">
                Weekly
              </option>
              <option value="monthly" className="text-foreground">
                Monthly
              </option>
              <option value="yearly" className="text-foreground">
                Yearly
              </option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {INSIGHT_EMOTIONS.map((emotion) => {
            const bucketMeta = MOOD_BUCKETS[emotion.bucket];

            return (
              <button
                key={emotion.key}
                type="button"
                onClick={() => handleEmotionClick(emotion)}
                className={`rounded-2xl border p-4 text-left transition-all hover:shadow-lg hover:-translate-y-0.5 ${
                  selectedEmotion?.key === emotion.key
                    ? 'border-primary bg-primary/30 shadow-lg'
                    : 'border-border/60 bg-primary/15'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-full flex items-center justify-center text-lg"
                    style={{ backgroundColor: bucketMeta.color + '22' }}
                  >
                    {bucketMeta.emoji}
                  </div>

                  <div className="min-w-0">
                    <p className="font-semibold text-foreground leading-tight">{emotion.key}</p>
                    <p className="text-xs text-muted-foreground mt-1">{bucketMeta.label}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </motion.section>

      <EmotionNotesDialog
        open={notesOpen}
        emotion={selectedEmotion}
        period={insightRange}
        notes={emotionNotes}
        loading={notesLoading}
        onClose={setNotesOpen}
      />
    </PageLayout>
  );
}
