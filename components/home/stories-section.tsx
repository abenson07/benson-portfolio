"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import type { CSSProperties } from "react";

import { storyGroups, type StoryGroup } from "@/content/stories";
import { useStoriesScroll } from "@/lib/motion/use-stories-scroll";

import "@/app/home/stories.css";

type StoriesSectionProps = {
  /**
   * Viewport heights the row holds still before it starts moving sideways.
   * Use 1 when a handoff slides the section in over that distance.
   */
  leadIn?: number;
  /** Categories in the row; defaults to the homepage's. */
  groups?: StoryGroup[];
  tone?: "light" | "dark";
};

export function StoriesSection({
  leadIn = 0,
  groups = storyGroups,
  tone = "light",
}: StoriesSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useStoriesScroll({ sectionRef, trackRef, leadIn });

  return (
    <section
      ref={sectionRef}
      className={`stories${tone === "dark" ? " stories--dark" : ""}`}
      style={{ "--stories-lead": leadIn } as CSSProperties}
    >
      <div className="stories__sticky">
        <div ref={trackRef} className="stories__track">
          {groups.map((group) => (
            <div key={group.id} className="stories__group">
              <header className="stories__header">
                <p className="stories__kicker">{group.kicker}</p>
                <h2 className="stories__title">{group.title}</h2>
              </header>
              <ul className="stories__cards">
                {group.cards.map((card) => (
                  <li
                    key={card.id}
                    className={`stories__card${card.image ? " stories__card--image" : ""}`}
                    tabIndex={card.slug ? undefined : 0}
                  >
                    {card.image ? (
                      <Image
                        src={card.image}
                        alt=""
                        fill
                        sizes="(max-width: 960px) 90vw, 357px"
                        className="stories__card-image"
                      />
                    ) : null}
                    <div className="stories__card-content">
                      <h3 className="stories__card-title">{card.title}</h3>
                      {card.description ? (
                        <div className="stories__card-reveal">
                          <p className="stories__card-description">
                            {card.description}
                          </p>
                        </div>
                      ) : null}
                    </div>
                    {card.slug ? (
                      <Link
                        href={`/stories/${card.slug}`}
                        scroll={false}
                        className="stories__card-link"
                        aria-label={card.title}
                      />
                    ) : null}
                  </li>
                ))}
              </ul>
              <p className="stories__body">{group.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
