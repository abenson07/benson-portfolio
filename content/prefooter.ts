export const prefooter = {
  archive: {
    label: "Explore the archive",
    href: "/work",
    /** Each card steps to the next one when the mouse enters it. */
    screenshots: [
      "/work/analyze.png",
      "/work/eclipse-rx.png",
      "/work/flexcard.png",
      "/work/nutrilyze-cover.png",
      "/work/payroll-aggregation.png",
      "/work/conversions-api.png",
      "/work/event-setup-tool.png",
      "/case-studies/flight-pro-1.png",
    ],
  },
  contact: [
    { eyebrow: "Currently open to", label: "Opportunities", href: "/contact" },
    { label: "Mentorship", href: "/mentorship" },
  ],
} as const;
