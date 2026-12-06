export type Callout = {
  title: [string, string];
  body: string[];
  image: string;
  link?: { label: string; text: string; href: string };
  quote?: string;
};

const live = "https://www.alex-benson.com";

export const pillars: [Callout, Callout, Callout] = [
  {
    title: ["Curious", "by default"],
    body: [
      "AI-native isn't an age, it's an appetite. I build at work, I explore on the side, and I've shipped it for clients. When a new tool lands I've usually broken it by Sunday night, which is exactly why I can tell you what it's actually good for.",
      "That curiosity is the young-hire half of the pitch: no attachment to how things used to be done, and a habit of asking “what if” out loud. The difference is that it's applied, not theoretical.",
    ],
    image: "/live/work/analyze.jpg",
    link: { label: "Case study", text: "Analyze: strategy, design, research ↗", href: `${live}/work/analyze` },
    quote: "“I don't design for AI from a distance. I build with it on weekends.”",
  },
  {
    title: ["Reps, not", "theory"],
    body: [
      "You are never a good designer at the gate. You get there by trying, failing and trying again, across enough products that the patterns start to show. That's intuition, and intuition is what lets you move fast without guessing. No amount of research, human or AI, replaces it.",
    ],
    image: "/live/work/nutrilyze-cover.jpg",
    link: { label: "The reps", text: "See the work →", href: "#spread-gallery" },
  },
  {
    title: ["Opinions", "over options"],
    body: [
      "I sit with a problem for a minute, come to some opinions, and build around them. Then I learn. Because I've seen what everyone else is doing, I can see past it, and go after what's actually right instead of what's already been copied twice.",
    ],
    image: "/live/work/outcome-driven-signals-setup.jpg",
    link: { label: "Case study", text: "Outcome Driven Signals Setup →", href: "#spread-gallery" },
    quote: "“Not nine options, test, iterate. The best bet, shipped, then learned from.”",
  },
];

export const projects: [Callout, Callout, Callout] = [
  {
    title: ["Eclipse", "RX"],
    body: [
      "A wearable UV exposure tracker that helps people understand safe sun exposure, through real-time monitoring and personalised guidance.",
      "Product design and research for a device that has to explain an invisible risk at a glance, outdoors, in bright light.",
    ],
    image: "/live/work/eclipse-rx.jpg",
    link: { label: "Case study", text: "Uncovering UV safe exposure ↗", href: `${live}/work/eclipse-rx` },
    quote: "“Make an invisible risk readable in one glance.”",
  },
  {
    title: ["Flight", "Pro"],
    body: [
      "Cockpit-grade dashboards for pilots: dense, high-stakes information laid out so the right number is always the easiest one to find.",
    ],
    image: "/live/work/flight-pro.png",
    link: { label: "Case study", text: "Flight Pro ↗", href: `${live}/work/flight-pro` },
  },
  {
    title: ["Journey", "Map"],
    body: [
      "Cross-functional journey mapping that aligned product, engineering and leadership on the user pain points that mattered most, and the order to fix them in.",
    ],
    image: "/live/work/journey-map.jpg",
    link: { label: "Strategy & research", text: "See it in the work →", href: "#spread-gallery" },
    quote: "“One map, three teams, the same priorities.”",
  },
];

/** Two sides of the same coin: judgment, curiosity, and the blend. */
export const coin: [Callout, Callout, Callout] = [
  {
    title: ["Judgment", "& context"],
    body: [
      "You are never a good designer at the gate. You get there by trying, failing and trying again, across enough products that the patterns start to show. That's intuition, and intuition is what lets you move fast without guessing. No amount of research, human or AI, replaces it.",
      "It's also why I can hold an opinion. I sit with a problem, come to a point of view, build around it, then learn, instead of handing over nine options and hoping one sticks.",
    ],
    image: "/live/work/event-setup-tool.jpg",
    link: { label: "The reps", text: "See the work →", href: "#spread-gallery" },
    quote: "“Knowing what's worth building is the part AI can't do for you.”",
  },
  {
    title: ["Curious", "by default"],
    body: [
      "AI-native isn't an age, it's an appetite. I build at work, I explore on the side, and I've shipped it for clients. When a new tool lands I've usually broken it by Sunday night, which is exactly why I can tell you what it's actually good for.",
    ],
    image: "/live/work/analyze.jpg",
    link: { label: "Off the clock", text: "Curious on purpose →", href: "#spread-curious" },
  },
  {
    title: ["Both sides", "of the coin"],
    body: [
      "Judgment without curiosity ships last year's product. Curiosity without judgment ships a demo. You need both to ship AI that people actually use.",
      "Most designers bring one side. Years of reps on products at Meta and Dave, plus a habit of building with every new model the week it lands: that's the blend, and it's the whole pitch.",
    ],
    image: "/live/work/outcome-driven-signals-setup.jpg",
    link: { label: "The proof", text: "Three products →", href: "#spread-projects" },
    quote: "“The full package, in one hire.”",
  },
];
