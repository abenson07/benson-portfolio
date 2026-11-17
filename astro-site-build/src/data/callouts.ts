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
    link: { label: "Case study ’25", text: "Analyze: strategy, design, research ↗", href: `${live}/work/analyze` },
    quote: "“I don't design for AI from a distance. I build with it on weekends.”",
  },
  {
    title: ["Reps, not", "theory"],
    body: [
      "You are never a good designer at the gate. You get there by trying, failing and trying again, across enough products that the patterns start to show. That's intuition, and intuition is what lets you move fast without guessing. No amount of research, human or AI, replaces it.",
    ],
    image: "/live/work/nutrilyze-cover.jpg",
    link: { label: "The reps", text: "15 years, since 2012 →", href: "#spread-timeline" },
  },
  {
    title: ["Opinions", "over options"],
    body: [
      "I sit with a problem for a minute, come to some opinions, and build around them. Then I learn. Because I've seen what everyone else is doing, I can see past it, and go after what's actually right instead of what's already been copied twice.",
    ],
    image: "/live/work/outcome-driven-signals-setup.jpg",
    link: { label: "Case study ’20", text: "Outcome Driven Signals Setup →", href: "#spread-gallery" },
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
    link: { label: "Case study ’17", text: "Uncovering UV safe exposure ↗", href: `${live}/work/eclipse-rx` },
    quote: "“Make an invisible risk readable in one glance.”",
  },
  {
    title: ["Flight", "Pro"],
    body: [
      "Cockpit-grade dashboards for pilots: dense, high-stakes information laid out so the right number is always the easiest one to find.",
    ],
    image: "/live/work/flight-pro.png",
    link: { label: "Case study ’18", text: "Flight Pro ↗", href: `${live}/work/flight-pro` },
  },
  {
    title: ["Journey", "Map"],
    body: [
      "Cross-functional journey mapping that aligned product, engineering and leadership on the user pain points that mattered most, and the order to fix them in.",
    ],
    image: "/live/work/journey-map.jpg",
    link: { label: "Strategy & research ’23", text: "See it in the work →", href: "#spread-gallery" },
    quote: "“One map, three teams, the same priorities.”",
  },
];
