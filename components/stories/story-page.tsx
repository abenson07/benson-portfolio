import Image from "next/image";
import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { StoriesSection } from "@/components/home/stories-section";
import type { StoryPage } from "@/content/story-pages";

import { StoryBlockView } from "./story-block";

import "@/app/stories/story.css";

export function StoryPageView({
  story,
  children,
}: {
  story: StoryPage;
  /** Anything to show after the blocks, above the footer. */
  children?: ReactNode;
}) {
  return (
    <HomePageShell>
      <article className="story">
        <header
          className="story-hero"
          style={{ "--chars": story.title.length } as CSSProperties}
        >
          <Link href="/" className="story-hero__home">
            <Image src="/signature-logo.png" alt="Home" width={475} height={240} />
          </Link>
          <div className="story-hero__media">
            {story.heroImage ? (
              <Image src={story.heroImage} alt="" fill priority sizes="100vw" />
            ) : null}
          </div>
          <h1 className="story-hero__heading">
            <span className="story-hero__kicker">{story.kicker}</span>{" "}
            <span className="story-hero__title">{story.title}</span>
          </h1>
        </header>

        {story.groups ? <StoriesSection groups={story.groups} tone="dark" /> : null}

        {story.blocks.map((block, index) => (
          <StoryBlockView key={index} block={block} />
        ))}
        {children}
      </article>
      <RevealFooter />
    </HomePageShell>
  );
}
