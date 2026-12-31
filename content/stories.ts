export type StoryGroup = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  cards: { id: string; title: string; image?: string }[];
};

/** Figma 3539:58262 / 3539:58284. Card art is still to come. */
export const storyGroups: StoryGroup[] = [
  {
    id: "experience",
    kicker: "The perfect blend of",
    title: "Experience",
    body: "Great experiences turn complex technology into products people love to use. In a crowded market, thoughtful design builds trust and keeps customers coming back.",
    cards: [
      { id: "zero-to-expert", title: "Zero to expert" },
      { id: "connect-dots", title: "Connect the dots" },
      { id: "real-problem", title: "Solve the real problem" },
      { id: "metrics", title: "Metrics are just a number" },
    ],
  },
  {
    id: "curiosity",
    kicker: "and",
    title: "Curiosity",
    body: "Curiosity keeps me learning, exploring new ideas, and staying relevant in a world that never stands still.",
    cards: [
      { id: "builder", title: "Natural born builder" },
      { id: "improving", title: "Always improving" },
      { id: "curious", title: "Stay curious" },
      { id: "agentic", title: "Pulling agentic threads" },
    ],
  },
];
