"use client";

import Image from "next/image";
import { useRef, useSyncExternalStore } from "react";

import {
  experienceCategories,
  experienceHeadline,
  experienceImages,
} from "@/content/homepage-experience";
import { useExperienceScroll } from "@/lib/motion/use-experience-scroll";

import "@/app/home/experience.css";

let shuffled: string[] | null = null;

/** One random order per page load (Fisher-Yates). */
function getShuffled() {
  if (!shuffled) {
    shuffled = [...experienceCategories];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
  }
  return shuffled;
}

const subscribe = () => () => {};

export function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  // The page is prerendered, so the shuffle has to happen in the browser.
  const categories = useSyncExternalStore(
    subscribe,
    getShuffled,
    () => experienceCategories,
  );
  const image = useExperienceScroll({
    sectionRef,
    listRef,
    imageCount: experienceImages.length,
  });

  return (
    <section
      ref={sectionRef}
      className="experience"
      aria-labelledby="experience-title"
      style={{ "--items": categories.length } as React.CSSProperties}
    >
      <div className="experience__stage">
        <div className="experience__images" aria-hidden="true">
          {experienceImages.map((src, index) => (
            <Image
              key={src}
              src={src}
              alt=""
              fill
              sizes="(max-width: 960px) 100vw, 46vw"
              className={`experience__image${index <= image ? " experience__image--shown" : ""}`}
            />
          ))}
        </div>
        <span className="experience__line" aria-hidden="true" />
        <ul ref={listRef} className="experience__list">
          {categories.map((category) => (
            <li key={category}>{category}</li>
          ))}
        </ul>
        <h2 id="experience-title" className="experience__title">
          {experienceHeadline}
        </h2>
      </div>
    </section>
  );
}
