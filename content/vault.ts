/**
 * The vault (/vault): every past project, grouped by year.
 * Years, companies, categories, copy and most images are placeholders
 * until Alex fills in the real ones.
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
  year: number;
  company: string;
  description: string;
  categories: VaultCategory[];
  image: string;
  /** Case study slug; the row links to it once the case study is ready. */
  slug?: string;
};

export const vaultIntro = {
  eyebrow: "A collection of all my past work. Yes, all of it.",
  title: "The vault",
};

export const vaultQuotes = [
  {
    quote:
      "Working with Alex is filled with surprise and delight because he is just one of those designers who can make a vision a reality quickly and at a very high fidelity.",
    emphasis: "a vision a reality quickly",
    name: "Nate Olson, VP of Sales @ Crema",
    photo: "/testimonials/nate.png",
  },
  {
    quote:
      "True product mindset, unmatchable design skills... one of the most talented designers I have worked with",
    emphasis: "most talented designers",
    name: "Alison Stark, Product Manager",
    photo: "/testimonials/alison.png",
  },
  {
    quote: "He is a visionary and I'd follow him anywhere.",
    emphasis: "I'd follow him anywhere.",
    name: "Nitar Lohaphasian, Product Manager",
    photo: "/testimonials/nitar.png",
  },
];

const SHOP =
  "A full e-commerce overhaul for a trailblazing CPG brand revolutionizing flour-based foods. Equipped with a stunning, easy-to-search recipe hub for 150+ recipes.";
const TAB = "A single tab to view total setup performance.";

export const vaultEntries: VaultEntry[] = [
  { year: 2025, company: "Webflow", title: "Analyze", description: TAB, categories: ["Big Tech", "Strategy", "Research", "Personal Best"], image: "/work/analyze.png", slug: "analyze" },
  { year: 2024, company: "Webflow", title: "Insights tab", description: SHOP, categories: ["Big Tech", "Research"], image: "/case-studies/Analyze 02.png" },
  { year: 2024, company: "Webflow", title: "Consent management controls", description: SHOP, categories: ["Big Tech"], image: "/case-studies/Analyze 03.png" },
  { year: 2024, company: "Webflow", title: "Visual view", description: SHOP, categories: ["Big Tech", "AI"], image: "/case-studies/Analyze 04.png" },
  { year: 2023, company: "Independent", title: "Journey Map", description: "Cross-functional journey mapping that aligned product, engineering, and leadership on priority user pain points.", categories: ["Strategy", "Research"], image: "/case-studies/journey-1.png", slug: "journey-map" },
  { year: 2022, company: "Dave", title: "2022 Credit Roadmapping", description: TAB, categories: ["Strategy"], image: "/work/setup-quality.png" },
  { year: 2021, company: "Dave", title: "TrueBalance (Spend Better)", description: SHOP, categories: ["Strategy", "Research"], image: "/work/contextual-messaging.png" },
  { year: 2021, company: "Dave", title: "Dave Credit Card", description: TAB, categories: ["Strategy"], image: "/work/10.png" },
  { year: 2021, company: "Dave", title: "FlexCard", description: "End-to-end product design for a flexible spending card that adapts to users' financial needs in real time.", categories: ["Personal Best"], image: "/work/flexcard.png" },
  { year: 2021, company: "Dave", title: "Dave+ vision", description: "Research-led positioning work that clarified the value proposition for Dave's premium membership offering.", categories: ["Strategy", "Research"], image: "/work/11.png" },
  { year: 2021, company: "Dave", title: "Dave Promise", description: TAB, categories: ["Strategy"], image: "/work/12.png" },
  { year: 2020, company: "Dave", title: "Subscriptions 2.0", description: TAB, categories: ["Strategy"], image: "/work/payroll-aggregation.png" },
  { year: 2020, company: "Dave", title: "Financial insights", description: TAB, categories: ["Research"], image: "/work/05.png" },
  { year: 2020, company: "Meta", title: "Outcome Driven Signals Setup", description: "Guided setup flows that help teams configure tracking events with confidence.", categories: ["Big Tech", "Strategy"], image: "/work/outcome-driven-signals-setup.png" },
  { year: 2019, company: "Meta", title: "Conversions API", description: "Streamlined event setup tooling that reduced integration friction for advertisers adopting server-side measurement.", categories: ["Big Tech"], image: "/work/conversions-api.png" },
  { year: 2019, company: "Meta", title: "Event Setup Tool", description: "Guided setup flows that help teams configure tracking events with confidence and fewer support escalations.", categories: ["Big Tech", "AI"], image: "/work/event-setup-tool.png" },
  { year: 2018, company: "Independent", title: "Nutrilyze", description: "A nutrition tracking app that makes macro logging effortless through photo recognition and smart suggestions.", categories: ["Personal Best", "AI"], image: "/work/nutrilyze-cover.png", slug: "nutrilyze" },
  { year: 2018, company: "Independent", title: "Flight Pro", description: SHOP, categories: ["Personal Best"], image: "/case-studies/flight-pro-1.png", slug: "flight-pro" },
  { year: 2017, company: "Crema", title: "Eclipse RX", description: "A wearable UV exposure tracker helping users understand safe sun exposure through real-time monitoring and personalized guidance.", categories: ["Agency", "Research"], image: "/work/eclipse-rx.png", slug: "eclipse-rx" },
  { year: 2016, company: "Crema", title: "Secure Blueprint", description: SHOP, categories: ["Agency"], image: "/work/03.png" },
  { year: 2015, company: "Crema", title: "Sociy", description: SHOP, categories: ["Agency"], image: "/work/04.png" },
  { year: 2014, company: "Midwestern Originals", title: "Omnibox", description: SHOP, categories: ["Agency"], image: "/work/02.png" },
  { year: 2013, company: "Independent", title: "Boring App", description: SHOP, categories: ["Personal Best"], image: "/work/07.png" },
  { year: 2012, company: "Midwestern Originals", title: "Midwestern Originals", description: SHOP, categories: ["Agency"], image: "/work/08.png" },
];
