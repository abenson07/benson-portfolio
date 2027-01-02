/**
 * The vault (/vault): every past project, grouped by company.
 * Webflow and Dave dates, roles and project names come from Alex's frames.
 * Other dates, all categories and most copy are still placeholders.
 */
export const vaultCategories = [
  "Research",
  "Agency",
  "Big Tech",
  "Personal Best",
  "Strategy",
  "AI",
] as const;

export type VaultCategory = (typeof vaultCategories)[number];

export type VaultEntry = {
  title: string;
  description: string;
  categories: VaultCategory[];
  /** Shown beside the row on hover. */
  image?: string;
  /** Case study slug; the row links to it once the case study is ready. */
  slug?: string;
};

export type VaultCompany = {
  id: string;
  name: string;
  years: string;
  role?: string;
  entries: VaultEntry[];
};

export const vaultIntro = {
  eyebrow: "The Vault",
  titleLines: ["A career,", "documented"],
};

export const vaultCompanies: VaultCompany[] = [
  {
    id: "webflow",
    name: "Webflow",
    years: "2024 – Present",
    role: "Staff Product Designer",
    entries: [
      { title: "Analyze", description: "Visual-first web analytics for everyone touching a website.", categories: ["Big Tech", "Strategy", "Research", "Personal Best"], image: "/work/analyze.png", slug: "analyze" },
      { title: "Ruler Gradient", description: "Making the dropoff gradient useful with an innovative ruler approach.", categories: ["Big Tech", "Personal Best"], image: "/case-studies/Analyze 02.png" },
      { title: "Financial Insights", description: "A short description of this project", categories: ["Big Tech", "Research"] },
      { title: "Insights Tab", description: "A short description of this project", categories: ["Big Tech", "Research"], image: "/case-studies/Analyze 03.png" },
      { title: "Consent Management Controls", description: "A short description of this project", categories: ["Big Tech"] },
      { title: "Visual View", description: "A short description of this project", categories: ["Big Tech", "AI"], image: "/case-studies/Analyze 04.png" },
    ],
  },
  {
    id: "dave",
    name: "Dave",
    years: "2021 – 2024",
    role: "Lead Product Designer",
    entries: [
      { title: "Financial Insights", description: "Making the dropoff gradient useful with an innovative ruler approach.", categories: ["Research"] },
      { title: "Banking App Architecture", description: "A short description of this project", categories: ["Strategy"] },
      { title: "2022 Credit Roadmapping", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Bill Pay Credit Builder", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Credit Builder", description: "Making the dropoff gradient useful with an innovative ruler approach.", categories: ["Research"] },
      { title: "Credit Card", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Dave Plus", description: "A short description of this project", categories: ["Strategy", "Research"] },
      { title: "Dave Promise", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Dave Rewards", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Dave+ Workshop", description: "A short description of this project", categories: ["Strategy", "Research"] },
      { title: "Extra Cash Focused Welcome Screen", description: "Making the dropoff gradient useful with an innovative ruler approach.", categories: ["Research"] },
      { title: "Earned Wage Access", description: "A short description of this project", categories: ["Strategy"] },
      { title: "FDI Alignment", description: "A short description of this project", categories: ["Strategy"] },
      { title: "Figma Fridays", description: "A short description of this project", categories: ["Personal Best"] },
      { title: "FlexCard", description: "A short description of this project", categories: ["Personal Best"], image: "/work/flexcard.png" },
      { title: "TrueBalance (Spend Better)", description: "A short description of this project", categories: ["Strategy", "Research"] },
      { title: "Subscriptions 2.0", description: "A short description of this project", categories: ["Strategy"] },
    ],
  },
  {
    id: "meta",
    name: "Meta",
    years: "2019 – 2021",
    entries: [
      { title: "Outcome Driven Signals Setup", description: "A short description of this project", categories: ["Big Tech", "Strategy"], image: "/work/outcome-driven-signals-setup.png" },
      { title: "Conversions API", description: "A short description of this project", categories: ["Big Tech"], image: "/work/conversions-api.png" },
      { title: "Event Setup Tool", description: "A short description of this project", categories: ["Big Tech", "AI"], image: "/work/event-setup-tool.png" },
    ],
  },
  {
    id: "midwestern-originals",
    name: "Midwestern Originals",
    years: "2017 – 2019",
    entries: [
      { title: "Midwestern Originals", description: "A short description of this project", categories: ["Agency"] },
    ],
  },
  {
    id: "crema",
    name: "Crema",
    years: "2014 – 2017",
    entries: [
      { title: "Eclipse RX", description: "A wearable UV exposure tracker for safer time in the sun.", categories: ["Agency", "Research"], image: "/work/eclipse-rx.png", slug: "eclipse-rx" },
      { title: "Secure Blueprint", description: "A short description of this project", categories: ["Agency"] },
      { title: "Sociy", description: "A short description of this project", categories: ["Agency"] },
    ],
  },
  {
    id: "omnibox",
    name: "Omnibox",
    years: "2013 – 2014",
    entries: [
      { title: "Omnibox", description: "A short description of this project", categories: ["Agency"] },
    ],
  },
  {
    id: "startups",
    name: "Startups",
    years: "2012 – Present",
    entries: [
      { title: "Journey Map", description: "Mapping the journey to align teams on priority pain points.", categories: ["Strategy", "Research"], image: "/case-studies/journey-1.png", slug: "journey-map" },
      { title: "Nutrilyze", description: "Macro logging made easy with photo recognition and suggestions.", categories: ["Personal Best", "AI"], image: "/work/nutrilyze-cover.png", slug: "nutrilyze" },
      { title: "Flight Pro", description: "A cockpit display concept for general aviation.", categories: ["Personal Best"], image: "/case-studies/flight-pro-1.png", slug: "flight-pro" },
      { title: "Boring App", description: "A short description of this project", categories: ["Personal Best"] },
    ],
  },
];
