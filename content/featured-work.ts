export type FeaturedWorkItem = {
  /** Matches the case study at /work/[slug]. */
  slug: string;
  title: string;
  tagline: string;
  imageSrc: string;
};

/** Cards stack in this order on /work. */
export const featuredWork: FeaturedWorkItem[] = [
  {
    slug: "eclipse-rx",
    title: "Eclipse RX",
    tagline: "Enjoy the sun. Protect your skin.",
    imageSrc: "/work/featured/eclipse-rx.png",
  },
  {
    slug: "flexcard",
    title: "Spend Better",
    tagline: "A bank for those who live paycheck to paycheck.",
    imageSrc: "/work/featured/flexcard.png",
  },
];
