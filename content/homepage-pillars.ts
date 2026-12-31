/**
 * Homepage "Designer / Strategist / Builder" section.
 * Which case study sits under which role (and the copy) is placeholder.
 * Reorder or swap slides here.
 */
export type PillarSlide = {
  href: string;
  title: string;
  blurb: string;
  image: string;
};

export type Pillar = {
  id: string;
  name: string;
  slides: PillarSlide[];
};

export const pillarsEyebrow = "The ideal hire for the AI age";
export const pillarsSkills = { label: "Skills you need", href: "/skills" };

export const pillars: Pillar[] = [
  {
    id: "designer",
    name: "Designer",
    slides: [
      {
        href: "/work/analyze",
        title: "Scroll and awe",
        blurb: "How intentionally designed salesware became a fan favorite",
        // TODO: swap for the Figma photo (node 3536:53039).
        image: "/case-studies/Analyze 08.png",
      },
      {
        href: "/work/eclipse-rx",
        title: "Eclipse RX",
        blurb: "Product design",
        image: "/case-studies/eclipse-1.png",
      },
      {
        href: "/work/flight-pro",
        title: "Flight Pro",
        blurb: "Product design",
        image: "/case-studies/flight-pro-1.png",
      },
    ],
  },
  {
    id: "strategist",
    name: "Strategist",
    slides: [
      {
        href: "/work/journey-map",
        title: "Journey Map",
        blurb: "Strategy and research",
        image: "/case-studies/journey-1.png",
      },
      {
        href: "/work/analyze",
        title: "Analyze",
        blurb: "Strategy, design and research",
        image: "/case-studies/Analyze 01.png",
      },
    ],
  },
  {
    id: "builder",
    name: "Builder",
    slides: [
      {
        href: "/work/nutrilyze",
        title: "Nutrilyze",
        blurb: "Product design",
        image: "/case-studies/nutrilyze-1.png",
      },
      {
        href: "/work/flight-pro",
        title: "Flight Pro",
        blurb: "Product design",
        image: "/case-studies/flight-pro-4.png",
      },
    ],
  },
];
