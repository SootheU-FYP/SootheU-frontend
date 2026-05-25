import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { COPING_INTERVENTIONS } from '../copingData';
import { ChevronLeft, ChevronRight, X, Wind, BookOpen, Anchor, Heart } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../../../components/ui/dialog';
import API from '../../../utils/API';

const EMOTION_META = {
  anxiety: { label: 'Anxiety', emoji: '🌬️', icon: Wind },
  stress: { label: 'Stress', emoji: '🌀', icon: Heart },
  depression: { label: 'Depression', emoji: '🌧️', icon: BookOpen },
  anger: { label: 'Anger', emoji: '⚡', icon: Anchor },
  loneliness: { label: 'Loneliness', emoji: '🤝', icon: Heart },
  fear: { label: 'Fear', emoji: '😨', icon: Wind },
  guilt: { label: 'Guilt', emoji: '🕊️', icon: BookOpen },
};

function formatLength(sec) {
  return sec < 60 ? `${sec}s` : `${Math.round(sec / 60)}m`;
}

const Bubble = ({ delay }) => {
  const [left] = useState(() => `${Math.random() * 90}%`);
  return (
    <div
      className="absolute rounded-full opacity-70 animate-bubble"
      style={{
        width: 40,
        height: 40,
        bottom: 0,
        left,
        backgroundColor: 'hsl(280 58% 67%)',
        animationDelay: `${delay}s`,
      }}
    />
  );
};

const FadeInText = ({ children }) => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 300);
    return () => clearTimeout(t);
  }, []);
  return (
    <p
      className={`transition-opacity duration-1000 text-foreground ${visible ? 'opacity-100' : 'opacity-0'}`}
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
      style={{ border: `2px solid hsl(280 58% 67%)` }}
    >
      <p className="text-gray-700">{text}</p>
    </div>
  );
};

const BreathingCircle = ({ size = 100 }) => (
  <div
    className="mx-auto rounded-full gradient-lavender"
    style={{ width: size, height: size, animation: 'breath 4s ease-in-out infinite' }}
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
      return <SlidingCard text={text} />;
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
      <DialogContent className="sm:max-w-md w-[90%] rounded-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            {emotionTitle} — {suggestion?.label}
          </DialogTitle>
        </DialogHeader>
        <div className="flex justify-center py-4">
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
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [activeEmotion, setActiveEmotion] = useState('anxiety');
  const [activeSuggestion, setActiveSuggestion] = useState(null);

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
  useEffect(() => {
    const fetchCopingMechanisms = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await API.get(`/coping-mechanisms/?category=${activeEmotion}`);

        setSuggestions(response.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load coping tools');
      } finally {
        setLoading(false);
      }
    };

    fetchCopingMechanisms();
  }, [activeEmotion]);

  const scrollBy = (amount) => {
    scrollRef.current?.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <PageLayout title="Coping Tools" subtitle="Make space for one small practice at a time.">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* MOBILE: pill nav (visible on small, hidden on md+) */}
        <nav className="lg:hidden relative w-full">
          {/* Left arrow */}
          {showLeft && (
            <button
              onClick={() => scrollBy(-120)}
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card shadow-lg flex items-center justify-center border border-border"
            >
              <ChevronLeft className="w-4 h-4 text-foreground" />
            </button>
          )}
          {/* Scroll container */}
          <div ref={scrollRef} className="overflow-x-auto whitespace-nowrap scrollbar-hide px-6">
            <div className="inline-flex gap-2 items-center">
              {Object.entries(EMOTION_META).map(([key, e]) => {
                const active = activeEmotion === key;
                return (
                  <Button
                    key={key}
                    variant={active ? 'lavender' : 'soft'}
                    size="default"
                    onClick={() => setActiveEmotion(key)}
                    className="whitespace-nowrap py-5 rounded-full"
                  >
                    <span className="mr-2">{e.emoji}</span>
                    {e.label}
                  </Button>
                );
              })}
            </div>
          </div>
          {/* Right arrow */}
          {showRight && (
            <button
              onClick={() => scrollBy(120)}
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-card shadow-lg flex items-center justify-center border border-border"
            >
              <ChevronRight className="w-4 h-4 text-foreground" />
            </button>
          )}
        </nav>
        {/* LEFT — Emotion selector (desktop only) */}
        <aside className="hidden lg:flex flex-col gap-4 w-48">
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
          className="relative flex-1 glass-card rounded-3xl p-6"
        >
          {/* animated bubbles */}
          {[...Array(15)].map((_, i) => (
            <Bubble key={i} delay={i * 0.4} />
          ))}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-3xl">
              {meta.emoji}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground font-display">{meta.label}</h2>
              <p className="text-muted-foreground">Choose one coping mechanism to try right now</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <AnimatePresence>
              {loading ? (
                <div className="absolute inset-0 flex items-center justify-center gradient-soft">
                  <div className="w-12 h-12 rounded-full border-4 border-primary border-t-transparent animate-spin" />
                </div>
              ) : error ? (
                <p className="text-red-500 bg-red-100 p-4 rounded-lg m-7 text-center">{error}</p>
              ) : (
                suggestions.map((s, index) => (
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
                        <div className="text-sm text-muted-foreground">
                          {formatLength(s.duration_sec)}
                        </div>
                      </div>
                      <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                        <Heart className="w-5 h-5 text-primary" />
                      </div>
                    </div>
                  </motion.button>
                ))
              )}
            </AnimatePresence>
          </div>
          <div className="h-28 md:hidden"></div>
        </motion.section>
      </div>

      <SuggestionModal
        suggestion={activeSuggestion}
        emotionTitle={meta.label}
        onClose={() => setActiveSuggestion(null)}
        isOpen={!!activeSuggestion}
      />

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
        /* hide scrollbar but keep scrollable for mobile pills */
        nav.md\\:hidden::-webkit-scrollbar { height: 6px; }
        nav.md\\:hidden::-webkit-scrollbar-thumb { background: rgba(0,0,0,0.08); border-radius: 6px; }
        /* Hide scrollbar but keep scrollability */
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
