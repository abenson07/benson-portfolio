import Image from "next/image";
import type { CSSProperties } from "react";

import { StoriesSection } from "@/components/home/stories-section";
import { storyGroups } from "@/content/stories";
import type { StoryPage } from "@/content/story-pages";

import "@/app/stories/story.css";

/** Shorter passages stay in one column; splitting two lines reads badly. */
const LONG_BODY = 260;

type Section = { title?: string; columns?: string[][]; body?: string };

/** The story's words, in order, without the editorial layouts around them. */
function sectionsOf(story: StoryPage): Section[] {
  const intros = (story.groups ?? []).map(({ title, body }) => ({ title, body }));
  const text = story.blocks.flatMap((block): Section[] => {
    if (block.type === "columns") return [{ columns: block.columns }];
    if (block.type === "collage") return [];
    return [{ title: block.title, body: block.body }];
  });
  return [...intros, ...text];
}

/** The homepage's card row, minus the story being read. */
function otherStories(slug: string) {
  return storyGroups.map((group) => ({
    ...group,
    cards: group.cards.filter((card) => card.slug !== slug),
  }));
}

/** A short story, shown in the bottom sheet and on its own page. */
export function StoryArticle({ story }: { story: StoryPage }) {
  return (
    <article className="story story-article">
      <header
        className="story-top"
        style={{ "--chars": story.title.length } as CSSProperties}
      >
        <h1 className="story-top__heading">
          <span className="story-hero__kicker">{story.kicker}</span>{" "}
          <span className="story-hero__title">{story.title}</span>
        </h1>
        <div className="story-hero__media">
          {story.heroImage ? (
            <Image src={story.heroImage} alt="" fill priority sizes="100vw" />
          ) : null}
        </div>
      </header>

      <div className="story-text">
        {sectionsOf(story).map((section, index) => (
          <section key={index} className="story-text__section">
            {section.title ? (
              <h2 className="story-copy__title">{section.title}</h2>
            ) : null}
            {section.columns ? (
              <div className="story-text__pair">
                {section.columns.map((column) => (
                  <div key={column[0]}>
                    {column.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                ))}
              </div>
            ) : (
              <p
                className={
                  (section.body?.length ?? 0) > LONG_BODY ? "story-text__flow" : undefined
                }
              >
                {section.body}
              </p>
            )}
          </section>
        ))}
      </div>

      <StoriesSection groups={otherStories(story.slug)} tone="dark" />
    </article>
  );
}
