export const REVIEWS = [
  {
    id: 1,
    userName: 'Sarah M.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-25',
    type: 'platform',
    content: 'SootheU has been a game-changer for my mental health journey. The mood tracking feature helped me identify patterns I never noticed before. Highly recommend!',
    helpful: 24,
  },
  {
    id: 2,
    userName: 'Michael R.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-24',
    type: 'therapist',
    therapistName: 'Dr. Alan Watson',
    content: 'Dr. Watson is incredibly understanding and professional. He helped me work through my anxiety with practical techniques. The online sessions are convenient and effective.',
    helpful: 18,
  },
  {
    id: 3,
    userName: 'Emily K.',
    userAvatar: null,
    rating: 4,
    date: '2024-12-23',
    type: 'platform',
    content: 'Love the daily jokes feature! It is a small thing but really brightens my day. The coping mechanisms section is also very helpful during stressful moments.',
    helpful: 12,
  },
  {
    id: 4,
    userName: 'David L.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-22',
    type: 'therapist',
    therapistName: 'Dr. Lisa Park',
    content: 'Dr. Park specializes in child psychology but she has been amazing with my teenager. She created a safe space for my son to open up. Forever grateful.',
    helpful: 31,
  },
  {
    id: 5,
    userName: 'Jessica T.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-21',
    type: 'platform',
    content: 'The AI chatbot is surprisingly helpful at 3am when anxiety hits. It is not a replacement for real therapy but it is a great supplement. The whole platform feels caring and well-designed.',
    helpful: 27,
  },
  {
    id: 6,
    userName: 'Chris P.',
    userAvatar: null,
    rating: 4,
    date: '2024-12-20',
    type: 'platform',
    content: 'Easy to use, beautiful design, and genuinely helpful features. Would love to see more meditation content added in the future.',
    helpful: 9,
  },
  {
    id: 7,
    userName: 'Amanda W.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-19',
    type: 'therapist',
    therapistName: 'Dr. Alan Watson',
    content: 'Booking appointments is seamless, and Dr. Watson always starts on time. The reminders are helpful too. Great experience overall!',
    helpful: 15,
  },
  {
    id: 8,
    userName: 'Robert H.',
    userAvatar: null,
    rating: 5,
    date: '2024-12-18',
    type: 'platform',
    content: 'As someone who was skeptical about online therapy platforms, SootheU completely changed my mind. The quality of therapists and the user experience is top-notch.',
    helpful: 22,
  },
];

export const getAverageRating = () => {
  const total = REVIEWS.reduce((sum, review) => sum + review.rating, 0);
  return (total / REVIEWS.length).toFixed(1);
};

export const getRatingBreakdown = () => {
  const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
  REVIEWS.forEach((review) => {
    breakdown[review.rating]++;
  });
  return breakdown;
};
