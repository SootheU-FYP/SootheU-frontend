/**
 * Maps backend emotions to available Live2D motion groups.
 *
 * IMPORTANT:
 * Motion names must match the motion groups
 * defined inside Soothe_Avatar.model3.json
 */

export const emotionToMotion = {
  // Joy Family
  Joy: "Joy",
  Excitement: "Joy",
  Amusement: "Joy",
  Gratitude: "Joy",
  Optimism: "Joy",
  Pride: "Joy",
  Admiration: "Joy",
  Approval: "Joy",
  Love: "Joy",
  Relief: "Joy",
  Caring: "Joy",

  // Anger Family
  Anger: "Anger",
  Annoyance: "Anger",
  Disapproval: "Anger",
  Disgust: "Anger",

  // Fear Family
  Fear: "Fear",
  Nervousness: "Fear",

  // Sad Family
  Sadness: "Sadness",
  Grief: "Sadness",
  Remorse: "Sadness",
  Disappointment: "Sadness",
  Embarrassment: "Sadness",

  // Thinking / Curious Family
  Curiosity: "Left_body_tilting",
  Confusion: "Left_body_tilting",
  Realization: "Left_body_tilting",

  // Surprise Family
  Surprise: "Waving_hands",
  Desire: "Waving_hands",

  // Default
  Neutral: null,
};