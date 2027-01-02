export type StoryGroup = {
  id: string;
  kicker: string;
  title: string;
  body: string;
  cards: {
    id: string;
    title: string;
    description?: string;
    image?: string;
    /** Set to link the card to /stories/[slug]. */
    slug?: string;
  }[];
};

/** Figma 3539:58262 / 3539:58284. */
export const storyGroups: StoryGroup[] = [
  {
    id: "experience",
    kicker: "The perfect blend of",
    title: "Experience",
    body: "Great experiences turn complex technology into products people love to use. In a crowded market, thoughtful design builds trust and keeps customers coming back.",
    cards: [
      {
        id: "zero-to-expert",
        slug: "zero-to-expert",
        title: "Zero to expert",
        description: "Asking the right questions and focusing on what matters.",
        image: "/home/stories/zero-to-expert.jpg",
      },
      {
        id: "connect-dots",
        slug: "connect-the-dots",
        title: "Connect the dots",
        description: "Drawing on past context to solve the next problem.",
        image: "/home/stories/connect-the-dots.jpg",
      },
      {
        id: "real-problem",
        slug: "solve-the-real-problem",
        title: "Solve the real problem",
        description: "Digging deeper to find the real cause.",
        image: "/home/stories/real-problem.jpg",
      },
      {
        id: "metrics",
        slug: "metrics-are-just-a-number",
        title: "Metrics are just a number",
        description: "Metrics show whether we're hitting the goal. They aren't the goal.",
        image: "/home/stories/metrics.jpg",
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
        slug: "natural-born-builder",
        title: "Natural born builder",
        description: "From building a business to creating production software and tools for myself, I go beyond just the PRD.",
        image: "/home/stories/builder-lit-face.jpg",
      },
      {
        id: "improving",
        slug: "always-improving",
        title: "Always improving",
        description: "Changing my tools as the industry evolves.",
        image: "/home/stories/always-improving-handheld-glow.jpg",
      },
      {
        id: "curious",
        slug: "stay-curious",
        title: "Stay curious",
        description: "Lifelong learner and always expanding my inputs.",
        image: "/home/stories/stay-curious.jpg",
      },
      {
        id: "agentic",
        slug: "my-agentic-journey",
        title: "My agentic journey",
        description: "I've made agents part of how I work and live, and taught my team to do the same.",
        image: "/home/stories/agentic-journey.jpg",
      },
    ],
  },
];
