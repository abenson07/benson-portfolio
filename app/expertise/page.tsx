import type { Metadata } from "next";

import { SiteNav } from "@/components/site-nav";

export const metadata: Metadata = {
  title: "Expertise",
};

export default function ExpertisePage() {
  return (
    <main className="page-wrapper">
      <SiteNav />
    </main>
  );
}
