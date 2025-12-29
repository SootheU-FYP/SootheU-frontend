import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Laugh, RefreshCw, Heart, Share2, Sparkles } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { JOKES, getRandomJoke, getDailyJoke } from '../jokesData';

export default function Jokes() {
  const [currentJoke, setCurrentJoke] = useState(getDailyJoke());
  const [showPunchline, setShowPunchline] = useState(false);
  const [favorites, setFavorites] = useState([]);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleNewJoke = () => {
    setIsRefreshing(true);
    setShowPunchline(false);
    setTimeout(() => {
      setCurrentJoke(getRandomJoke());
      setIsRefreshing(false);
    }, 300);
  };

  const toggleFavorite = (jokeId) => {
    setFavorites((prev) =>
      prev.includes(jokeId) ? prev.filter((id) => id !== jokeId) : [...prev, jokeId]
    );
  };

  const isFavorite = favorites.includes(currentJoke.id);

  return (
    <PageLayout
      title="Mood Boosters"
      subtitle="A little laughter goes a long way for your mental health"
    >
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card rounded-3xl p-8 text-center mb-8"
        >
          <div className="w-20 h-20 mx-auto rounded-full gradient-lavender flex items-center justify-center mb-6 shadow-glow">
            <Laugh className="w-10 h-10 text-primary-foreground" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentJoke.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <p className="text-xl md:text-2xl font-display font-bold text-foreground mb-6">
                {currentJoke.setup}
              </p>

              {showPunchline ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-primary/10 rounded-2xl p-6 mb-6"
                >
                  <p className="text-lg md:text-xl text-primary font-semibold">
                    {currentJoke.punchline}
                  </p>
                  <div className="flex justify-center mt-4 text-4xl">
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring' }}
                    >
                      😄
                    </motion.span>
                  </div>
                </motion.div>
              ) : (
                <Button
                  variant="lavender"
                  size="lg"
                  onClick={() => setShowPunchline(true)}
                  className="mb-6"
                >
                  <Sparkles className="w-4 h-4 mr-2" />
                  Reveal Punchline
                </Button>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="flex justify-center gap-3">
            <Button
              variant="outline"
              size="lg"
              onClick={() => toggleFavorite(currentJoke.id)}
              className={isFavorite ? 'text-red-500 border-red-200' : ''}
            >
              <Heart className={`w-4 h-4 mr-2 ${isFavorite ? 'fill-current' : ''}`} />
              {isFavorite ? 'Saved' : 'Save'}
            </Button>
            <Button
              variant="lavender"
              size="lg"
              onClick={handleNewJoke}
              disabled={isRefreshing}
            >
              <RefreshCw className={`w-4 h-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
              New Joke
            </Button>
          </div>

          <div className="mt-6">
            <span className="inline-block px-3 py-1 rounded-full bg-muted text-muted-foreground text-sm capitalize">
              {currentJoke.category}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card rounded-3xl p-6"
        >
          <h2 className="text-lg font-bold font-display text-foreground mb-4">
            Why Laughter Helps
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { emoji: '😊', title: 'Reduces Stress', desc: 'Laughter decreases cortisol levels' },
              { emoji: '💪', title: 'Boosts Immunity', desc: 'Increases antibody production' },
              { emoji: '🧠', title: 'Improves Mood', desc: 'Releases endorphins naturally' },
            ].map((benefit, index) => (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-card rounded-xl p-4 text-center border border-border/50"
              >
                <span className="text-3xl mb-2 block">{benefit.emoji}</span>
                <h3 className="font-semibold text-foreground text-sm">{benefit.title}</h3>
                <p className="text-xs text-muted-foreground mt-1">{benefit.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </PageLayout>
  );
}
