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
      { id: "opinions", title: "Fast, informed opinions" },
      { id: "trust", title: "Work that builds trust" },
      { id: "relevant", title: "Flexible and relevant" },
    ],
  },
  {
    id: "curiosity",
    kicker: "and",
    title: "Curiosity",
    body: "Curiosity keeps me learning, exploring new ideas, and staying relevant in a world that never stands still.",
    cards: [
      { id: "improving", title: "Always keep improving" },
      { id: "agentic", title: "My agentic journey" },
    ],
  },
];
