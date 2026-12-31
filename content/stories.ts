export type StoryGroup = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  cards: { id: string; title: string; description: string; image?: string }[];
};

/** Figma 3539:58262 / 3539:58284. Cards without an image are still waiting on art. */
export const storyGroups: StoryGroup[] = [
  {
    id: "experience",
    kicker: "The perfect blend of",
    title: "Experience",
    body: "Great experiences turn complex technology into products people love to use. In a crowded market, thoughtful design builds trust and keeps customers coming back.",
    cards: [
      {
        id: "zero-to-expert",
        title: "Zero to expert",
        description: "I know which questions to ask, so I get up to speed fast.",
      },
      {
        id: "connect-dots",
        title: "Connect the dots",
        description: "What I learned on one project usually helps on the next.",
        image: "/home/stories/connect-the-dots.jpg",
      },
      {
        id: "real-problem",
        title: "Solve the real problem",
        description: "I question things until we're fixing the right one.",
      },
      {
        id: "metrics",
        title: "Metrics are just a number",
        description: "I care more about the goal behind it.",
      },
    ],
  },
  {
    id: "curiosity",
    kicker: "and",
    title: "Curiosity",
    body: "Curiosity keeps me learning, exploring new ideas, and staying relevant in a world that never stands still.",
    cards: [
      {
        id: "builder",
        title: "Natural born builder",
        description: "If the thing I need doesn't exist, I make it.",
      },
      {
        id: "improving",
        title: "Always improving",
        description: "I keep changing how I work when there's a better way.",
      },
      {
        id: "curious",
        title: "Stay curious",
        description: "Things keep changing, and I like finding out how.",
      },
      {
        id: "agentic",
        title: "Pulling agentic threads",
        description: "How I went from chatting with AI to building with it, and brought my team along.",
      },
    ],
  },
];
