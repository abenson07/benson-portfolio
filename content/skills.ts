import type { StoryPage } from "@/content/story-pages";

/**
 * "The Skills You Need for the AI Age" (/skills) and the three role pages.
 * All copy here is placeholder until the real content arrives.
 */
export const skillsIntro = {
  kicker: "The skills you need",
  title: "For the AI Age",
  lede: "Anyone can build anything now. Building is cheap. Hire for intuition, experience and ability, in one person who works as all three of these.",
};

export type RoleId = "designer" | "strategist" | "builder";

export type Role = {
  id: RoleId;
  name: string;
  /** One line on the card. */
  promise: string;
  page: StoryPage;
};

/** The narrative under the three cards on /skills. */
export const skillsBlocks: StoryPage["blocks"] = [
  {
    type: "centered",
    tone: "light",
    title: "Building got cheap",
    body: "A working prototype used to take a team and a quarter. Now it takes an afternoon. When anyone can make the thing, making it stops being the advantage. Knowing which thing to make, and whether it is any good, is what's left.",
  },
  {
    type: "columns",
    tone: "dark",
    columns: [
      [
        "Intuition. You can generate fifty versions of a screen before lunch. Someone still has to know which one a real person will understand, and why the other forty-nine will quietly fail.",
        "Experience. I've watched good ideas ship badly and plain ideas do very well. That pattern library is how I spot the expensive mistake while it is still a sketch.",
      ],
      [
        "Ability. Taste without follow-through is just an opinion. I can take the idea from a rough conversation to something you can click, test and put in front of a customer.",
        "Split across three people, these skills cost you handoffs, meetings and translation. In one person they cost you a conversation.",
      ],
    ],
  },
  {
    type: "framed",
    tone: "light",
    title: "The generalist advantage",
    body: "For years the advice was to pick a lane. I picked several, because every problem I cared about crossed all of them. The specialist is still the right call for the deepest work. For finding the right problem and getting a first real answer to it, you want someone who can see the whole thing.",
  },
];

const role = (
  id: RoleId,
  name: string,
  promise: string,
  heroImage: string,
  blocks: StoryPage["blocks"],
): Role => ({
  id,
  name,
  promise,
  page: { slug: id, kicker: "Me as a", title: name, heroImage, blocks },
});

export const roles: Role[] = [
  role("designer", "Designer", "I know what good feels like before it ships.", "/home/pillars/designer.png", [
    {
      type: "centered",
      tone: "dark",
      title: "Where I started",
      body: "I came up designing products people had to use every day, where a confusing screen meant a support call. That taught me to sweat the small decisions and to test them on someone who wasn't in the room.",
    },
    {
      type: "framed",
      tone: "light",
      title: "What I've done",
      body: "Product design across dashboards, sales tools and mobile apps. Design systems that other teams picked up without a meeting. Research sessions that changed the roadmap, and a few that proved my favorite idea was wrong.",
    },
    {
      type: "columns",
      tone: "dark",
      columns: [
        [
          "How it merges now. I design in the real material. Instead of a static mockup and a long explanation, I hand over something that moves and responds.",
        ],
        [
          "The strategist in me keeps the design pointed at a goal. The builder in me knows what it will cost before I promise it.",
        ],
      ],
    },
  ]),
  role("strategist", "Strategist", "I find the real problem before we spend on it.", "/case-studies/journey-1.png", [
    {
      type: "centered",
      tone: "dark",
      title: "Asking why first",
      body: "The request is rarely the problem. I got into strategy because I kept being asked to design answers to questions nobody had checked.",
    },
    {
      type: "framed",
      tone: "light",
      title: "What I've done",
      body: "Journey maps that got sales, product and support looking at the same picture. Positioning work that cut a feature list in half. Prioritization with leadership when everything was marked urgent.",
    },
    {
      type: "columns",
      tone: "dark",
      columns: [
        [
          "How it merges now. Research and framing used to end in a deck. Now they end in a prototype that tests the bet directly.",
        ],
        [
          "The designer in me makes the strategy easy to see. The builder in me finds out in days whether it holds up.",
        ],
      ],
    },
  ]),
  role("builder", "Builder", "I make it real, so we can judge the real thing.", "/stories/builder-hero.webp", [
    {
      type: "centered",
      tone: "dark",
      title: "I built things",
      body: "I have always wanted to know how things are put together. When words and static screens weren't enough, I learned enough code to show what I meant.",
    },
    {
      type: "framed",
      tone: "light",
      title: "What I've done",
      body: "Internal tools that saved the team hours a week. Working prototypes that won support for an idea faster than any pitch. Front-end work shipped next to engineers, on their terms.",
    },
    {
      type: "columns",
      tone: "dark",
      columns: [
        [
          "How it merges now. With AI the distance between an idea and a working version is tiny. I use that to try more, and to throw more away.",
        ],
        [
          "The designer in me won't let a working version stay ugly or confusing. The strategist in me stops me from building the wrong thing quickly.",
        ],
      ],
    },
  ]),
];
