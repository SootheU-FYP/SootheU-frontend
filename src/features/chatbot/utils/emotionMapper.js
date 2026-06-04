/**
 * Maps backend emotions to available Live2D motion groups.
 *
 * IMPORTANT:
 * Motion names must match the motion groups
 * defined inside Soothe_Avatar.model3.json
 */

export const emotionToMotion = {
  // Joy Family
  Joy: 'Joy',
  Excitement: 'Joy',
  Amusement: 'Joy',
  Gratitude: 'Joy',
  Optimism: 'Joy',
  Pride: 'Joy',
  Admiration: 'Joy',
  Approval: 'Joy',
  Love: 'Joy',
  Relief: 'Joy',
  Caring: 'Joy',

  // Anger Family
  Anger: 'Anger',
  Annoyance: 'Anger',
  Disapproval: 'Anger',
  Disgust: 'Anger',

  // Fear Family
  Fear: 'Fear',
  Nervousness: 'Fear',

  // Sad Family
  Sadness: 'Sadness',
  Grief: 'Sadness',
  Remorse: 'Sadness',
  Disappointment: 'Sadness',
  Embarrassment: 'Sadness',

  // Thinking / Curious Family
  Curiosity: 'Sadness',
  Confusion: 'Sadness',
  Realization: 'Sadness',

  // Surprise Family
  Surprise: 'Surprise',
  Desire: 'Surprise',

  // Default
  Neutral: 'Idle',
};
