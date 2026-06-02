import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  SmilePlus,
  Heart,
  Search,
  Sparkles,
  Wind,
  BookOpen,
  Anchor,
  Calendar,
  ChevronRight,
} from 'lucide-react';
import { Button } from '../../../components/ui/button';
import MoodCard from '../../../components/MoodCard';
import DashboardCard from '../../../components/DashboardCard';
import CopingTechniqueCard from '../../../components/CopingTechniqueCard';
import DailyJokeCard from '../../../components/DailyJokeCard';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import PageLayout from '../../../components/PageLayout';
import API from '../../../utils/API'; //

const copingTechniques = [
  {
    title: 'Box Breathing',
    category: 'Breathing',
    duration: '4 min',
    icon: Wind,
    bgColor: 'bg-mood-calm',
  },
  {
    title: 'Gratitude Journal',
    category: 'Journaling',
    duration: '10 min',
    icon: BookOpen,
    bgColor: 'bg-mood-happy',
  },
  {
    title: '5-4-3-2-1 Grounding',
    category: 'Grounding',
    duration: '5 min',
    icon: Anchor,
    bgColor: 'bg-primary',
  },
];

const moods = [
  { emoji: '😊', label: 'Joy', color: 'bg-mood-happy' },
  { emoji: '😢', label: 'Sadness', color: 'bg-mood-sad' },
  { emoji: '😤', label: 'Anger', color: 'bg-mood-angry' },
  { emoji: '😰', label: 'Fear', color: 'bg-mood-anxious' },
  { emoji: '😐', label: 'Neutral', color: 'bg-mood-neutral' },
];

const Dashboard = () => {
  const [selectedMood, setSelectedMood] = useState(null);
  const [note, setNote] = useState('');
  const [intensity, setIntensity] = useState(3);
  const navigate = useNavigate();
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Save entry to backend
  const handleSaveEntry = async () => {
    if (!selectedMood) return;
    try {
      await API.post('/mood-trackers/add/', {
        emotion: selectedMood, // one of Joy, Sadness, Anger, Fear, Neutral
        mood_bucket: 'okay', // you can map UI buckets if needed, defaulting to "okay"
        intensity: intensity, // 1-5 scale
        note: note || '', // optional note
      });
      setNote('');
      setSelectedMood(null);
      alert('Mood entry saved successfully!');
    } catch (err) {
      console.error('Error saving mood entry:', err);
      alert('Failed to save mood entry.');
    }
  };

  return (
    <PageLayout>
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
          {getGreeting()}, <span className="text-primary font-bold">{user?.name || 'there'}</span>{' '}
          👋
        </h1>
        <p className="text-muted-foreground text-lg">
          How are you feeling today? Take a moment to check in with yourself.
        </p>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-10"
      >
        <div className="glass-card rounded-3xl p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <SmilePlus className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-bold font-display text-foreground">
                  Daily Mood Check-in
                </h2>
                <p className="text-sm text-muted-foreground">Select how you're feeling right now</p>
              </div>
            </div>
            <Button variant="soft" size="sm" onClick={() => navigate('/mood-tracker')}>
              <Calendar className="w-4 h-4 mr-2" />
              View History
            </Button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
            {moods.map((mood) => (
              <MoodCard
                key={mood.label}
                {...mood}
                isSelected={selectedMood === mood.label}
                onClick={() => setSelectedMood(mood.label)}
              />
            ))}
          </div>

          {selectedMood && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6 pt-6 border-t border-border/50"
            >
              <p className="text-muted-foreground mb-4">
                You're feeling <span className="text-primary font-semibold">{selectedMood}</span>{' '}
                today. Would you like to add a note and intensity?
              </p>

              {/* Intensity slider */}
              <div className="mb-4">
                <label className="block text-sm text-muted-foreground mb-2">
                  Intensity: {intensity}/5
                </label>
                <input
                  type="range"
                  min="1"
                  max="5"
                  value={intensity}
                  onChange={(e) => setIntensity(Number(e.target.value))}
                  className="w-full accent-primary"
                />
              </div>

              <div className="flex gap-3">
                <input
                  type="text"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="What's on your mind? (optional)"
                  className="flex-1 h-11 rounded-xl border-2 border-input bg-card/50 px-4 text-sm focus:outline-none focus:border-primary transition-colors"
                />
                <Button variant="lavender" onClick={handleSaveEntry}>
                  Save Entry
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="mb-10"
      >
        <DailyJokeCard />
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mb-10"
      >
        <h2 className="text-xl font-bold font-display text-foreground mb-5">Your Wellness Tools</h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <DashboardCard
            title="Mood Tracker"
            description="Log your emotions and discover patterns over time"
            icon={SmilePlus}
            gradient="from-mood-happy to-mood-calm"
            delay={0.1}
            onClick={() => navigate('/mood-tracker')}
          />
          <DashboardCard
            title="Coping Tools"
            description="Breathing, grounding, and journaling exercises"
            icon={Heart}
            gradient="from-primary to-primary-light"
            delay={0.2}
            onClick={() => navigate('/coping-mechanisms')}
          />
          <DashboardCard
            title="Find Therapist"
            description="Connect with licensed professionals near you"
            icon={Search}
            gradient="from-mood-calm to-primary"
            delay={0.3}
            onClick={() => navigate('/therapists')}
          />
          <DashboardCard
            title="AI Support"
            description="Chat with our AI companion anytime"
            icon={Sparkles}
            gradient="from-primary-light to-lavender-glow"
            delay={0.4}
            onClick={() => navigate('/chatbot')}
          />
        </div>
      </motion.section>

      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-xl font-bold font-display text-foreground">
            Quick Relief Techniques
          </h2>
          <Button
            variant="ghost"
            size="sm"
            className="text-primary"
            onClick={() => navigate('/coping-mechanisms')}
          >
            See all
            <ChevronRight className="w-4 h-4 ml-1" />
          </Button>
        </div>

        <div className="space-y-3">
          {copingTechniques.map((technique, index) => (
            <motion.div
              key={technique.title}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <CopingTechniqueCard {...technique} />
            </motion.div>
          ))}
        </div>
      </motion.section>
    </PageLayout>
  );
};

export default Dashboard;
