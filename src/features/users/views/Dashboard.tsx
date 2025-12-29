import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Leaf,
  LogOut,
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
import { useNavigate } from 'react-router-dom';

const moods = [
  { emoji: '😊', label: 'Happy', color: 'bg-mood-happy' },
  { emoji: '😌', label: 'Calm', color: 'bg-mood-calm' },
  { emoji: '😢', label: 'Sad', color: 'bg-mood-sad' },
  { emoji: '😰', label: 'Anxious', color: 'bg-mood-anxious' },
  { emoji: '😤', label: 'Angry', color: 'bg-mood-angry' },
  { emoji: '😐', label: 'Neutral', color: 'bg-mood-neutral' },
];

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

const Dashboard = () => {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen gradient-soft">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-xl bg-background/70 border-b border-border/50"
      >
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-lavender flex items-center justify-center shadow-glow">
              <Leaf className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold font-display text-foreground">SootheU</span>
          </div>

          <Button
            variant="ghost"
            size="sm"
            onClick={handleLogout}
            className="text-muted-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Sign Out
          </Button>
        </div>
      </motion.header>

      <main className="container mx-auto px-6 py-8 max-w-6xl">
        {/* Welcome Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <h1 className="text-3xl md:text-4xl font-bold font-display text-foreground mb-2">
            Good morning, <span className="text-primary font-bold">Sarah</span> 👋
          </h1>
          <p className="text-muted-foreground text-lg">
            How are you feeling today? Take a moment to check in with yourself.
          </p>
        </motion.section>

        {/* Mood Tracker */}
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
                  <p className="text-sm text-muted-foreground">
                    Select how you're feeling right now
                  </p>
                </div>
              </div>
              <Button variant="soft" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View History
              </Button>
            </div>

            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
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
                  today. Would you like to add a note?
                </p>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="What's on your mind? (optional)"
                    className="flex-1 h-11 rounded-xl border-2 border-input bg-card/50 px-4 text-sm focus:outline-none focus:border-primary transition-colors"
                  />
                  <Button variant="lavender">Save Entry</Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.section>

        {/* Quick Actions Grid */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-10"
        >
          <h2 className="text-xl font-bold font-display text-foreground mb-5">
            Your Wellness Tools
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <DashboardCard
              title="Mood Tracker"
              description="Log your emotions and discover patterns over time"
              icon={SmilePlus}
              gradient="from-mood-happy to-mood-calm"
              delay={0.1}
            />
            <DashboardCard
              title="Coping Tools"
              description="Breathing, grounding, and journaling exercises"
              icon={Heart}
              gradient="from-primary to-primary-light"
              delay={0.2}
            />
            <DashboardCard
              title="Find Therapist"
              description="Connect with licensed professionals near you"
              icon={Search}
              gradient="from-mood-calm to-primary"
              delay={0.3}
            />
            <DashboardCard
              title="More Tools"
              description="Gratitude journal, emotion glossary & more"
              icon={Sparkles}
              gradient="from-primary-light to-lavender-glow"
              delay={0.4}
            />
          </div>
        </motion.section>

        {/* Coping Techniques */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-xl font-bold font-display text-foreground">
              Quick Relief Techniques
            </h2>
            <Button variant="ghost" size="sm" className="text-primary">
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
      </main>
    </div>
  );
};

export default Dashboard;
