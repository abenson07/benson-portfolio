"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/** Matches the stacked layout breakpoint in stories.css. */
const PINNED_MQ = "(min-width: 961px) and (prefers-reduced-motion: no-preference)";

type UseStoriesScrollArgs = {
  sectionRef: RefObject<HTMLElement | null>;
  trackRef: RefObject<HTMLElement | null>;
  leadIn: number;
};

/** Vertical scroll drives the card row sideways while the stage stays stuck. */
export function useStoriesScroll({
  sectionRef,
  trackRef,
  leadIn,
}: UseStoriesScrollArgs) {
  useLayoutEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const media = gsap.matchMedia();
    media.add(PINNED_MQ, () => {
      const scroller =
        section.closest(".page-wrapper--scrolling-home, .work-modal__panel") ??
        undefined;
      const viewport = () => track.parentElement?.clientHeight ?? window.innerHeight;
      const travel = () =>
        Math.max(0, track.offsetWidth - (track.parentElement?.clientWidth ?? 0));
      const setHeight = () => {
        section.style.height = `${viewport() * (1 + leadIn) + travel()}px`;
      };

      setHeight();
      ScrollTrigger.addEventListener("refreshInit", setHeight);

      gsap.to(track, {
        x: () => -travel(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          scroller,
          start: () => `top+=${viewport() * leadIn} top`,
          end: () => `+=${travel()}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      return () => {
        ScrollTrigger.removeEventListener("refreshInit", setHeight);
        section.style.removeProperty("height");
      };
    });

    return () => media.revert();
  }, [sectionRef, trackRef, leadIn]);
}
