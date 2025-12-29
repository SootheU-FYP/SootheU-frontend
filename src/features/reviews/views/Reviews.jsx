import { useState } from 'react';
import { motion } from 'framer-motion';
import { Star, ThumbsUp, Filter, User } from 'lucide-react';
import PageLayout from '../../../components/PageLayout';
import { Button } from '../../../components/ui/button';
import { REVIEWS, getAverageRating, getRatingBreakdown } from '../reviewsData';

function StarRating({ rating, size = 'sm' }) {
  const starSize = size === 'sm' ? 'w-4 h-4' : 'w-5 h-5';
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`${starSize} ${
            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-slate-200'
          }`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review, index }) {
  const [helpful, setHelpful] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpful);

  const handleHelpful = () => {
    if (!helpful) {
      setHelpful(true);
      setHelpfulCount((prev) => prev + 1);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      whileHover={{ y: -5 }}
      className="glass-card rounded-3xl p-6"
    >
      <div className="flex items-start gap-4 mb-4">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: index * 0.1 + 0.2, type: 'spring' }}
          className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center"
        >
          <User className="w-6 h-6 text-primary" />
        </motion.div>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-semibold text-foreground">{review.userName}</h3>
              <p className="text-sm text-muted-foreground">
                {new Date(review.date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </p>
            </div>
            <StarRating rating={review.rating} />
          </div>
        </div>
      </div>

      {review.therapistName && (
        <div className="mb-3">
          <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
            About: {review.therapistName}
          </span>
        </div>
      )}

      <p className="text-foreground mb-4">{review.content}</p>

      <div className="flex items-center justify-between pt-4 border-t border-border/50">
        <span className={`text-xs px-2 py-1 rounded-full ${
          review.type === 'therapist'
            ? 'bg-blue-100 text-blue-700'
            : 'bg-green-100 text-green-700'
        }`}>
          {review.type === 'therapist' ? 'Therapist Review' : 'Platform Review'}
        </span>

        <Button
          variant="ghost"
          size="sm"
          onClick={handleHelpful}
          className={helpful ? 'text-primary' : 'text-muted-foreground'}
        >
          <ThumbsUp className={`w-4 h-4 mr-1 ${helpful ? 'fill-current' : ''}`} />
          Helpful ({helpfulCount})
        </Button>
      </div>
    </motion.div>
  );
}

export default function Reviews() {
  const [filter, setFilter] = useState('all');
  const averageRating = getAverageRating();
  const ratingBreakdown = getRatingBreakdown();

  const filteredReviews = filter === 'all'
    ? REVIEWS
    : REVIEWS.filter((review) => review.type === filter);

  return (
    <PageLayout
      title="User Reviews"
      subtitle="See what our community says about SootheU"
    >
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <motion.aside
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="glass-card rounded-3xl p-6 sticky top-24">
            <div className="text-center mb-6">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', delay: 0.2 }}
                className="text-5xl font-bold text-foreground mb-2"
              >
                {averageRating}
              </motion.div>
              <StarRating rating={Math.round(averageRating)} size="lg" />
              <p className="text-sm text-muted-foreground mt-2">
                Based on {REVIEWS.length} reviews
              </p>
            </div>

            <div className="space-y-2 mb-6">
              {[5, 4, 3, 2, 1].map((rating) => (
                <div key={rating} className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground w-3">{rating}</span>
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${(ratingBreakdown[rating] / REVIEWS.length) * 100}%` }}
                      transition={{ delay: 0.5, duration: 0.5 }}
                      className="h-full bg-yellow-400 rounded-full"
                    />
                  </div>
                  <span className="text-sm text-muted-foreground w-6 text-right">
                    {ratingBreakdown[rating]}
                  </span>
                </div>
              ))}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-foreground flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter by
              </p>
              {[
                { key: 'all', label: 'All Reviews' },
                { key: 'platform', label: 'Platform' },
                { key: 'therapist', label: 'Therapists' },
              ].map((option) => (
                <Button
                  key={option.key}
                  variant={filter === option.key ? 'lavender' : 'ghost'}
                  size="sm"
                  className="w-full justify-start"
                  onClick={() => setFilter(option.key)}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </div>
        </motion.aside>

        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredReviews.map((review, index) => (
              <ReviewCard key={review.id} review={review} index={index} />
            ))}
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
