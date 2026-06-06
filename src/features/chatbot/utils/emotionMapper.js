/**
 * Maps backend emotions to available Live2D motion groups.
 *
 * IMPORTANT:
 * Motion names must match the motion groups
 * defined inside Soothe_Avatar.model3.json
 */

export const emotionToMotion = {
  // Positive emotions
  Joy: 'Joy',
  Excitement: 'Excitement',
  Amusement: 'Joy',
  Gratitude: 'Joy',
  Optimism: 'Joy',
  Pride: 'Joy',
  Admiration: 'Joy',
  Approval: 'Joy',
  Love: 'Joy',

  // Care & comfort
  Caring: 'Caring',
  Relief: 'Relief',

  // Anger family
  Anger: 'Anger',
  Annoyance: 'Annoyance',
  Disapproval: 'Annoyance',
  Disgust: 'Annoyance',

  // Fear family
  Fear: 'Nervousness',
  Nervousness: 'Nervousness',

  // Sad family
  Sadness: 'Sadness',
  Grief: 'Grief',
  Remorse: 'Grief',
  Disappointment: 'Sadness',
  Embarrassment: 'Embarrassment',

  // Thinking family
  Curiosity: 'Curiosity',
  Confusion: 'Confusion',
  Realization: 'Confusion',

  // Surprise family
  Surprise: 'Surprise',

  // Desire can feel like excitement
  Desire: 'Excitement',

  // Fallback
  Neutral: 'Neutral',
  Idle: 'Idle',
};
