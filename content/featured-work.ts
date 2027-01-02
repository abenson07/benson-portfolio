export type FeaturedWorkItem = {
  /** Matches the case study at /work/[slug]. */
  slug: string;
  title: string;
  tagline: string;
  imageSrc: string;
  /** Shown under the title on phones. */
  tags: string[];
  /** CSS object-position, for photos whose subject is off center. */
  imagePosition?: string;
};

/** Cards stack in this order on /work. */
export const featuredWork: FeaturedWorkItem[] = [
  {
    slug: "eclipse-rx",
    title: "Eclipse RX",
    tagline: "Enjoy the sun. Protect your skin.",
    imageSrc: "/work/featured/eclipse-rx.png",
    imagePosition: "center 15%",
    tags: ["Product Design"],
  },
  {
    slug: "flexcard",
    title: "Spend Better",
    tagline: "A bank for those who live paycheck to paycheck.",
    imageSrc: "/work/featured/flexcard.png",
    tags: ["Design", "Strategy"],
  },
  {
    slug: "analyze",
    title: "Shock and Awe",
    tagline: "Web analytics is complicated, but it doesn't have to be.",
    imageSrc: "/case-studies/Analyze 01_background.png",
    imagePosition: "30% center",
    tags: ["Strategy", "Design", "Research"],
  },
];
