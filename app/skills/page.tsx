import type { Metadata } from "next";

import { SkillsPageView } from "@/components/skills/skills-page";
import { skillsIntro } from "@/content/skills";

export const metadata: Metadata = {
  title: `${skillsIntro.kicker} ${skillsIntro.title}`,
};

export default function SkillsPage() {
  return <SkillsPageView />;
}
