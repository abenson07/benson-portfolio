import Image from "next/image";
import Link from "next/link";

import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { StoryBlockView } from "@/components/stories/story-block";
import { skillsBlocks, skillsIntro } from "@/content/skills";

import { RoleCards } from "./role-cards";

import "@/app/stories/story.css";
import "@/app/skills/skills.css";

export function SkillsPageView() {
  return (
    <HomePageShell>
      <article className="story">
        <div className="skills-top">
          <Link href="/" className="story-hero__home">
            <Image src="/signature-logo.png" alt="Home" width={475} height={240} />
          </Link>
          <header className="skills-top__header">
            <h1 className="skills-top__heading">
              <span className="skills-top__kicker">{skillsIntro.kicker}</span>{" "}
              <span className="skills-top__title">{skillsIntro.title}</span>
            </h1>
            <p className="skills-top__lede">{skillsIntro.lede}</p>
          </header>
          <RoleCards />
        </div>

        {skillsBlocks.map((block, index) => (
          <StoryBlockView key={index} block={block} />
        ))}
      </article>
      <RevealFooter />
    </HomePageShell>
  );
}
