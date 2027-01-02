"use client";

import { useLayoutEffect, useState, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

type Args = {
  sectionRef: RefObject<HTMLElement | null>;
  listRef: RefObject<HTMLUListElement | null>;
  imageCount: number;
};

/**
 * While the section is pinned, runs the list from its first item on the centre
 * line to its last, and returns which photo should be showing.
 */
export function useExperienceScroll({ sectionRef, listRef, imageCount }: Args) {
  const [image, setImage] = useState(0);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list || prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    // The CSS starts the list with its first item centred on the line.
    const travel = () => {
      const first = list.firstElementChild as HTMLElement;
      const last = list.lastElementChild as HTMLElement;
      return last.offsetTop - first.offsetTop;
    };

    const update = (self: ScrollTrigger) => {
      gsap.set(list, { y: -self.progress * travel() });
      setImage(
        Math.min(imageCount - 1, Math.floor(self.progress * imageCount)),
      );
    };

    const trigger = ScrollTrigger.create({
      trigger: section,
      scroller: section.closest(".page-wrapper--scrolling-home") ?? undefined,
      start: "top top",
      end: "bottom bottom",
      onUpdate: update,
      onRefresh: update,
    });
    update(trigger);

    // Item heights change once the serif arrives.
    document.fonts.ready.then(() => update(trigger));

    return () => {
      trigger.kill();
      gsap.set(list, { clearProps: "transform" });
    };
  }, [sectionRef, listRef, imageCount]);

  return image;
}
