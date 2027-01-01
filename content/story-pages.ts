import { storyGroups, type StoryGroup } from "@/content/stories";

export type Tone = "dark" | "light";

/** One block of the editorial half of a story page. Stack them in any order. */
export type StoryBlock = { tone: Tone } & (
  | { type: "framed"; image?: string; title: string; body: string }
  | { type: "columns"; columns: string[][] }
  | { type: "spread"; headline: string[]; image: string; title: string; body: string }
  | { type: "centered"; title: string; body: string }
  | { type: "collage"; kicker?: string; headline: string; note?: string; images?: string[] }
);

export type StoryPage = {
  slug: string;
  /** The small handwritten line over the big headline. */
  kicker: string;
  title: string;
  heroImage?: string;
  /** The horizontal slider's categories. Leave out to hide the slider. */
  groups?: StoryGroup[];
  blocks: StoryBlock[];
};

const cards = (...titles: string[]) =>
  titles.map((title) => ({
    id: title.toLowerCase().replaceAll(" ", "-"),
    title,
  }));

/** Layout: Figma 3543:23458 and 3543:722. Copy: Alex's draft of Jan 1. */
const builder: StoryPage = {
  slug: "natural-born-builder",
  kicker: "Natural Born",
  title: "Builder",
  heroImage: "/stories/builder-hero.webp",
  groups: [
    {
      id: "work",
      kicker: "Driven to build",
      title: "At work",
      body: "When words and static screens aren't enough, I build it: tools for the team, or a version people can see and react to.",
      cards: cards("Building tools for designers and AI", "Building to convince team of potential"),
    },
    {
      id: "side",
      kicker: "Never stop learning",
      title: "On the side",
      body: "Outside the day job I build too, from starting a business to reviving a community organization. I learn by doing the thing.",
      cards: cards("Building a business at 22", "Reviving a community organization"),
    },
    {
      id: "home",
      kicker: "Always curious",
      title: "And at home",
      body: "At home it's the same itch. I tinker, I make things and I fix what bothers me, mostly because I want to know how it works.",
      cards: cards("Tinkering and creating", "Solving my open problems"),
    },
  ],
  blocks: [
    {
      type: "framed",
      tone: "dark",
      title: "I built things",
      body: "Plenty of designers will tell you they drew as a kid. I built things. At seven I was obsessed with SimCity. For a while it was ships and yachts, and how you'd lay out all the rooms. Weird stuff for a kid. It started with imagination, then it grew into the details and the logistics. I wanted to know how things were organized, how they were put together and how all the parts worked on each other.",
    },
    {
      type: "columns",
      tone: "dark",
      columns: [
        [
          "Then I became a designer. I had ideas I wanted out in the world, and I was always constrained by needing someone else to create them. I found myself drawn to that problem. How do I get this out of my head the way I see it?",
        ],
        [
          "So I taught myself motion graphics, video and code. I had a vision and I wanted to see it done, so I learned how. It means I can look at a problem and say, \u201cI think I know how I'd build something to solve this.\u201d",
        ],
      ],
    },
    {
      type: "spread",
      tone: "light",
      headline: ["Control", "the output"],
      image: "/stories/builder-phone-shadow.webp",
      title: "Curiosity came first",
      body: "Building isn't really the reason. It's what comes out. The reason is curiosity, and a drive to understand how something works and put myself in that mindset. Having tried a lot of different things makes me want to try doing this one too. I'm not content to say \u201cit should work like this\u201d and stop there. It's also why AI pulled me in. A lot of what used to stand between an idea and a working version is gone.",
    },
    {
      type: "centered",
      tone: "light",
      title: "When I pick it up",
      body: "It depends. Sometimes it's the real code, worked out with the product manager and the engineer. Sometimes it's a version you can see, so I don't have to explain it. Engineers and I care about different things, and they have a schedule. When I already know how to get the right result, I don't coach them through it. I do it, and they move on to other things. I'm not the expert, and I don't show up saying they're wrong. I get my hands dirty. I'm a team player.",
    },
    {
      type: "collage",
      tone: "light",
      kicker: "Analyze scroll depth ruler",
      headline: "I needed the right tool for this specific problem",
      note: "too subtle for static screens",
    },
  ],
};

/** Waiting on content: hero and one line from the homepage card. */
function placeholder(slug: string, kicker: string, title: string): StoryPage {
  const card = storyGroups.flatMap((group) => group.cards).find((item) => item.slug === slug);
  return {
    slug,
    kicker,
    title,
    heroImage: card?.image,
    blocks: [
      {
        type: "centered",
        tone: "dark",
        title: "Story coming soon",
        body: card?.description ?? "",
      },
    ],
  };
}

export const storyPages: StoryPage[] = [
  placeholder("zero-to-expert", "Zero to", "Expert"),
  placeholder("connect-the-dots", "Connect the", "Dots"),
  placeholder("solve-the-real-problem", "Solve the", "Real problem"),
  placeholder("metrics-are-just-a-number", "Metrics are just a", "Number"),
  builder,
  placeholder("always-improving", "Always", "Improving"),
  placeholder("stay-curious", "Stay", "Curious"),
  placeholder("my-agentic-journey", "My agentic", "Journey"),
];
