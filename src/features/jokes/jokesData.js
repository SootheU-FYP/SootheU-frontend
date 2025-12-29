export const JOKES = [
  {
    id: 1,
    setup: "Why don't scientists trust atoms?",
    punchline: "Because they make up everything!",
    category: "science",
  },
  {
    id: 2,
    setup: "What did the ocean say to the beach?",
    punchline: "Nothing, it just waved.",
    category: "nature",
  },
  {
    id: 3,
    setup: "Why did the scarecrow win an award?",
    punchline: "He was outstanding in his field!",
    category: "classic",
  },
  {
    id: 4,
    setup: "What do you call a fake noodle?",
    punchline: "An impasta!",
    category: "food",
  },
  {
    id: 5,
    setup: "Why did the bicycle fall over?",
    punchline: "Because it was two-tired!",
    category: "classic",
  },
  {
    id: 6,
    setup: "What did the grape say when it got stepped on?",
    punchline: "Nothing, it just let out a little wine.",
    category: "food",
  },
  {
    id: 7,
    setup: "Why don't eggs tell jokes?",
    punchline: "They'd crack each other up!",
    category: "food",
  },
  {
    id: 8,
    setup: "What do you call a bear with no teeth?",
    punchline: "A gummy bear!",
    category: "animals",
  },
  {
    id: 9,
    setup: "Why did the math book look so sad?",
    punchline: "Because it had too many problems.",
    category: "school",
  },
  {
    id: 10,
    setup: "What do you call a fish without eyes?",
    punchline: "A fsh!",
    category: "animals",
  },
  {
    id: 11,
    setup: "Why do cows wear bells?",
    punchline: "Because their horns don't work!",
    category: "animals",
  },
  {
    id: 12,
    setup: "What's orange and sounds like a parrot?",
    punchline: "A carrot!",
    category: "food",
  },
  {
    id: 13,
    setup: "Why did the coffee file a police report?",
    punchline: "It got mugged!",
    category: "food",
  },
  {
    id: 14,
    setup: "What do you call a lazy kangaroo?",
    punchline: "A pouch potato!",
    category: "animals",
  },
  {
    id: 15,
    setup: "Why don't skeletons fight each other?",
    punchline: "They don't have the guts!",
    category: "classic",
  },
];

export const getRandomJoke = () => {
  const randomIndex = Math.floor(Math.random() * JOKES.length);
  return JOKES[randomIndex];
};

export const getDailyJoke = () => {
  const today = new Date();
  const dayOfYear = Math.floor(
    (today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24)
  );
  return JOKES[dayOfYear % JOKES.length];
};
