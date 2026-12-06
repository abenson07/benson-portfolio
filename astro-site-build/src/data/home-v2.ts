/**
 * Content for the 2026 homepage (index). Everything marked placeholder is
 * lorem or stand-in imagery until the real copy lands.
 */

/** Hero headline. Hovering swaps the default for the alternate. */
export const heroPhrases = {
  default: ["Full", "Stack", "Designer"],
  alternate: ["AI", "Craft", "Strategy"],
};

export const nav = [
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Vault", href: "/vault" },
];

const lorem =
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export const copy = {
  lorem,
  intro:
    "Benson is the most qualified designer you’re going to come across in the next year. A strong agentic foundation, a background as a builder and 15 years crafting strategy make him a triple threat in the age of AI.",
  projectBlurb:
    "Project description that <b>Bolds the name of the project</b> and summarizes why it’s relevant to this part of the story.",
};

/** Placeholder imagery, borrowed from the work folder. */
export const img = {
  a: "/live/work/eclipse-rx.jpg",
  b: "/live/work/flexcard.jpg",
  c: "/live/work/journey-map.jpg",
  d: "/live/work/payroll-aggregation.jpg",
  e: "/live/work/setup-quality.jpg",
  f: "/live/work/contextual-messaging.jpg",
  g: "/live/work/analyze.jpg",
  h: "/live/work/event-setup-tool.jpg",
  i: "/live/work/conversions-api.jpg",
  j: "/live/work/nutrilyze-cover.jpg",
};

export type Testimonial = {
  quote: [string, string, string];
  name: string;
  photo: string;
  projects: { name: string; href: string; image: string }[];
};

const placeholderProjects = (images: string[]) =>
  images.map((image) => ({ name: "Project name here", href: "#", image }));

/** The quote is split in three: lead, highlighted middle, tail. */
export const testimonials: Testimonial[] = [
  {
    quote: ["“He brings a unique blend of ", "experimentation and intentionality", " to the problems he solves”"],
    name: "Mary Carnes, Staff Product Designer, Webflow",
    photo: "/live/v2/t-mary.webp",
    projects: placeholderProjects([img.a, img.b, img.c]),
  },
  {
    quote: ["“He brings a unique blend of ", "experimentation and intentionality", " to the problems he solves”"],
    name: "Winnie Liu, User Experience Researcher, WhatsApp",
    photo: "/live/v2/t-winnie.webp",
    projects: placeholderProjects([img.d, img.e, img.f]),
  },
  {
    quote: ["“He brings a unique blend of ", "experimentation and intentionality", " to the problems he solves”"],
    name: "Winnie Liu, User Experience Researcher, WhatsApp",
    photo: "/live/v2/t-nate.webp",
    projects: placeholderProjects([img.g, img.h, img.i]),
  },
  {
    quote: ["“He brings a unique blend of ", "experimentation and intentionality", " to the problems he solves”"],
    name: "Winnie Liu, User Experience Researcher, WhatsApp",
    photo: "/live/v2/t-alison.webp",
    projects: placeholderProjects([img.j, img.a, img.d]),
  },
];

/**
 * Experience marquee rows. Each word gets a type style (a, b or c) so the
 * rows read like mixed newspaper type. Rows alternate direction.
 */
export type MarqueeWord = { text: string; style: "a" | "b" | "c"; tone: 1 | 2 | 3 };
export const marqueeRows: MarqueeWord[][] = [
  [
    { text: "Project name", style: "a", tone: 1 },
    { text: "Project name", style: "b", tone: 3 },
    { text: "Project name", style: "c", tone: 3 },
    { text: "Project name", style: "a", tone: 1 },
  ],
  [
    { text: "Project name", style: "b", tone: 2 },
    { text: "Industry name", style: "a", tone: 3 },
    { text: "Project name", style: "b", tone: 2 },
    { text: "Industry name", style: "a", tone: 3 },
  ],
  [
    { text: "Industry name", style: "a", tone: 2 },
    { text: "Industry name", style: "c", tone: 3 },
    { text: "Project name", style: "a", tone: 1 },
    { text: "Industry name", style: "a", tone: 2 },
  ],
  [
    { text: "Project name", style: "c", tone: 3 },
    { text: "Project name", style: "b", tone: 3 },
    { text: "Industry name", style: "c", tone: 3 },
    { text: "Project name", style: "b", tone: 3 },
  ],
];

export const marqueeImages = [img.a, img.b, img.c, img.d, img.e, img.f, img.g, img.h];

export const footerLinks = [
  { script: "My", label: "Work", href: "/work" },
  { script: "The", label: "Vault", href: "/vault" },
  { script: "Past", label: "Experience", href: "/experiences" },
  { script: "My", label: "Manifesto", href: "#" },
];
