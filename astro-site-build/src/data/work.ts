export type Project = {
  /** Project name. */
  title: string;
  /** Company the work was for, when it's worth naming. */
  client?: string;
  /** Discipline line. */
  role: string;
  /** Cover image under `public/`. */
  image: string;
};

/** Every portfolio project, high-profile work first. Used by the flash spreads. */
export const work: Project[] = [
  { title: "Conversions API", client: "Meta", role: "Product design", image: "/live/work/conversions-api.jpg" },
  { title: "Event Setup Tool", client: "Meta", role: "Product design & strategy", image: "/live/work/event-setup-tool.jpg" },
  { title: "Contextual Messaging", client: "Meta", role: "Product design", image: "/live/work/contextual-messaging.jpg" },
  { title: "Spend Better", client: "Meta", role: "Strategy, design, research", image: "/live/home/spend-better-image.png" },
  { title: "FlexCard", client: "Dave", role: "Product design", image: "/live/work/flexcard.jpg" },
  { title: "Setup Quality", client: "Dave", role: "Product design & research", image: "/live/work/setup-quality.jpg" },
  { title: "Payroll Aggregation", client: "Dave", role: "Product design", image: "/live/work/payroll-aggregation.jpg" },
  { title: "Outcome Driven Signals", role: "Strategy & design", image: "/live/work/outcome-driven-signals-setup.jpg" },
  { title: "Analyze", role: "Strategy, design, research", image: "/live/work/analyze.jpg" },
  { title: "Eclipse RX", role: "Product design & research", image: "/live/work/eclipse-rx.jpg" },
  { title: "Flight Pro", role: "Product design", image: "/live/work/flight-pro.png" },
  { title: "Nutrilyze", client: "Independent", role: "Product design & strategy", image: "/live/work/nutrilyze-cover.jpg" },
  { title: "Journey Map", client: "Independent", role: "Strategy & research", image: "/live/work/journey-map.jpg" },
];
