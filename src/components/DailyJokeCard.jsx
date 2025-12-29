import { useState } from 'react';
import { motion } from 'framer-motion';
import { Laugh, ChevronRight, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getDailyJoke } from '../features/jokes/jokesData';
import { Button } from './ui/button';

export default function DailyJokeCard() {
  const navigate = useNavigate();
  const joke = getDailyJoke();
  const [showPunchline, setShowPunchline] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card rounded-3xl p-6"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-100 flex items-center justify-center">
            <Laugh className="w-5 h-5 text-yellow-600" />
          </div>
          <div>
            <h2 className="text-lg font-bold font-display text-foreground">Daily Joke</h2>
            <p className="text-sm text-muted-foreground">Brighten your day</p>
          </div>
        </div>
        <Button variant="ghost" size="sm" onClick={() => navigate('/jokes')}>
          More Jokes
          <ChevronRight className="w-4 h-4 ml-1" />
        </Button>
      </div>

      <div className="bg-card rounded-2xl p-5 border border-border/50">
        <p className="text-foreground font-medium mb-3">{joke.setup}</p>
        
        {showPunchline ? (
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-primary font-semibold flex items-center gap-2"
          >
            <span>😄</span> {joke.punchline}
          </motion.p>
        ) : (
          <Button
            variant="soft"
            size="sm"
            onClick={() => setShowPunchline(true)}
          >
            <Sparkles className="w-3 h-3 mr-2" />
            Show Punchline
          </Button>
        )}
      </div>
    </motion.div>
  );
}
