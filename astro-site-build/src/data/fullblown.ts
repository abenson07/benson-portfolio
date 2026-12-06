/**
 * Copy for the /full-blown issue.
 *
 * The "Ask me about the time I…" stories are drafts built from the projects
 * already on the site. Swap in the real ones; each becomes a hover card on the
 * spectrum and pre-fills the mail-in form.
 */

export type Stop = {
  /** Discipline on the spectrum. */
  name: string;
  /** Where I go deep, as opposed to solid. */
  deep?: boolean;
  /** Finishes "Ask me about the time I…". */
  stories: string[];
};

/** The full-stack spectrum, left to right. The first three are the old job. */
export const spectrum: Stop[] = [
  {
    name: "Research",
    deep: true,
    stories: [
      "mapped a journey that got three teams on the same priorities",
      "designed a UV readout that had to make sense at a glance, in full sun",
    ],
  },
  {
    name: "Strategy",
    deep: true,
    stories: [
      "shaped the Event Setup Tool at Meta",
      "argued for one best bet instead of nine options",
    ],
  },
  {
    name: "Design",
    deep: true,
    stories: ["designed the Conversions API setup at Meta", "designed FlexCard at Dave"],
  },
  {
    name: "Prototype",
    stories: [
      "prototyped photo-based macro logging for Nutrilyze",
      "brought a working prototype to a design review instead of a deck",
    ],
  },
  {
    name: "Front-end",
    deep: true,
    stories: ["built this magazine in Astro and GSAP", "turned a design system into real components"],
  },
  {
    name: "Back-end",
    stories: ["deployed a payments application", "wired up auth and a database for a side project"],
  },
  {
    name: "Data",
    stories: ["worked on payroll aggregation at Dave", "set up the analytics before launch, not after"],
  },
  {
    name: "AI",
    deep: true,
    stories: ["built agents to sort my notes and plan my week", "pointed a brand-new model at a real problem by Sunday"],
  },
  {
    name: "Ship",
    stories: ["launched a production app with real users and real security", "carried a feature from sketch to release"],
  },
  {
    name: "Teach",
    stories: ["led internal AI tooling and education at Webflow", "taught a team to build with AI, not just talk about it"],
  },
];

export type Personal = {
  /** Classified-ad style tag line. */
  tag: string;
  question: string;
  answer: string[];
};

/** The personals: the FAQ, as classified ads. */
export const personals: Personal[] = [
  {
    tag: "Skeptical hiring manager, seeks straight answer",
    question:
      "Why would anyone need all these skills in the age of AI? Soon the models will just do it all for you.",
    answer: [
      "Two things. One: we're not in the future yet. Two: have you tried?",
      "It's one thing to say it. Have you built and launched a production app? It isn't easy, even with AI. If anything AI makes it more dangerous, because now it's very easy to really mess something up, very quickly.",
    ],
  },
  {
    tag: "Old-fashioned recruiter, likes proverbs",
    question: "Isn't a jack of all trades a master of none?",
    answer: [
      "The full line is “…but oftentimes better than a master of one.” I go deep where it counts, and I can still carry the whole thing end to end.",
    ],
  },
  {
    tag: "Engineering lead, has been burned before",
    question: "Do you actually code, or just prototype?",
    answer: ["Production code. You're reading some of it."],
  },
  {
    tag: "Founder, short on time",
    question: "Hire young, or hire seasoned?",
    answer: ["Hire both, in one person: the reps of a seasoned designer and the appetite of a new one."],
  },
];
