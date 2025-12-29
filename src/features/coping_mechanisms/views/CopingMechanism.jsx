import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPING_INTERVENTIONS } from '../copingData';
import { ChevronLeft, ChevronRight, X, Wind, BookOpen, Anchor, Heart } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';

const EMOTION_META = {
  anxiety: { label: 'Anxiety', emoji: '🌬️', icon: Wind },
  stress: { label: 'Stress', emoji: '🌀', icon: Heart },
  depression: { label: 'Depression', emoji: '🌧️', icon: BookOpen },
  anger: { label: 'Anger', emoji: '⚡', icon: Anchor },
  loneliness: { label: 'Loneliness', emoji: '🤝', icon: Heart },
  fear: { label: 'Fear', emoji: '😨', icon: Wind },
  guilt: { label: 'Guilt', emoji: '🕊️', icon: BookOpen },
};

function getSuggestions(category) {
  return COPING_INTERVENTIONS.filter((i) => i.category === category);
}

function formatLength(sec) {
  return sec < 60 ? `${sec}s` : `${Math.round(sec / 60)}m`;
}

const FadeInText = ({ children }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <p className={`transition-opacity duration-1000 text-foreground ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {children}
    </p>
  );
};

const BreathingCircle = ({ size = 100 }) => (
  <div
    className="mx-auto rounded-full gradient-lavender animate-pulse"
    style={{ width: size, height: size }}
  />
);

const BouncingIcon = () => (
  <div className="mx-auto w-12 h-12 rounded-full animate-bounce gradient-lavender" />
);

function AnimationRenderer({ type, text }) {
  switch (type) {
    case 'fadeText':
      return <FadeInText>{text}</FadeInText>;
    case 'slidingCard':
      return (
        <motion.div
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          className="bg-card rounded-xl p-4 border border-border"
        >
          <p className="text-muted-foreground">{text}</p>
        </motion.div>
      );
    case 'breathing':
      return (
        <div className="flex flex-col items-center gap-4">
          <BreathingCircle />
          <p className="text-sm text-muted-foreground text-center">{text}</p>
        </div>
      );
    case 'bouncingIcon':
      return (
        <div className="flex flex-col items-center gap-4">
          <BouncingIcon />
          <p className="text-sm text-muted-foreground text-center">{text}</p>
        </div>
      );
    case 'flippingCard':
      return (
        <motion.div
          initial={{ rotateY: 180, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-xl p-4 border border-border"
        >
          <p className="text-muted-foreground">{text}</p>
        </motion.div>
      );
    default:
      return <p className="text-muted-foreground">{text}</p>;
  }
}

function SuggestionModal({ suggestion, emotionTitle, onClose, isOpen }) {
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {emotionTitle} — {suggestion?.label}
          </DialogTitle>
        </DialogHeader>
        <div className="flex justify-center py-6">
          <AnimationRenderer type={suggestion?.animation} text={suggestion?.text} />
        </div>
        <Button variant="lavender" onClick={onClose} className="w-full">
          Done
        </Button>
      </DialogContent>
    </Dialog>
  );
}

export default function CopingMechanism() {
  const [activeEmotion, setActiveEmotion] = useState('anxiety');
  const [activeSuggestion, setActiveSuggestion] = useState(null);

  const suggestions = getSuggestions(activeEmotion);
  const meta = EMOTION_META[activeEmotion];

  const scrollRef = useRef(null);
  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const update = () => {
      setShowLeft(el.scrollLeft > 5);
      setShowRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 5);
    };

    update();
    el.addEventListener('scroll', update);
    window.addEventListener('resize', update);

    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  const scrollBy = (amount) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <PageLayout
      title="Coping Tools"
      subtitle="Choose one coping mechanism to try right now"
    >
      <div className="flex flex-col lg:flex-row gap-6">
        <nav className="lg:hidden relative w-full">
          {showLeft && (
            <button
              onClick={() => scrollBy(-120)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card shadow-lg flex items-center justify-center border border-border"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
          )}

          <div
            ref={scrollRef}
            className="overflow-x-auto whitespace-nowrap scrollbar-hide px-6"
          >
            <div className="inline-flex gap-2 items-center">
              {Object.entries(EMOTION_META).map(([key, e]) => {
                const active = activeEmotion === key;
                return (
                  <Button
                    key={key}
                    variant={active ? 'lavender' : 'outline'}
                    size="sm"
                    onClick={() => setActiveEmotion(key)}
                    className="whitespace-nowrap"
                  >
                    <span className="mr-2">{e.emoji}</span>
                    {e.label}
                  </Button>
                );
              })}
            </div>
          </div>

          {showRight && (
            <button
              onClick={() => scrollBy(120)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card shadow-lg flex items-center justify-center border border-border"
            >
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          )}
        </nav>

        <aside className="hidden lg:flex flex-col gap-2 w-48">
          {Object.entries(EMOTION_META).map(([key, e]) => {
            const Icon = e.icon;
            return (
              <motion.button
                key={key}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setActiveEmotion(key)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeEmotion === key
                    ? 'bg-primary text-primary-foreground shadow-glow'
                    : 'bg-card hover:bg-muted text-foreground border border-border'
                }`}
              >
                <span className="text-lg">{e.emoji}</span>
                <span className="text-sm font-medium">{e.label}</span>
              </motion.button>
            );
          })}
        </aside>

        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex-1 glass-card rounded-3xl p-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
              {meta.emoji}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground font-display">{meta.label}</h2>
              <p className="text-muted-foreground">
                Choose one coping mechanism to try right now
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence>
              {suggestions.map((s, index) => (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveSuggestion(s)}
                  className="text-left bg-card rounded-2xl p-5 shadow-soft hover:shadow-glow transition-all border border-border/50"
                >
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="font-semibold text-foreground">{s.label}</div>
                      <div className="text-sm text-muted-foreground">{formatLength(s.durationSec)}</div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-primary" />
                    </div>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </div>
        </motion.section>
      </div>

      <SuggestionModal
        suggestion={activeSuggestion}
        emotionTitle={meta.label}
        onClose={() => setActiveSuggestion(null)}
        isOpen={!!activeSuggestion}
      />

      <style>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </PageLayout>
  );
}
