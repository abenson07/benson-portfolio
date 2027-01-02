"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import type { MissionVariant } from "./variants";

const CHAR_STAGGER = 0.02;
const CHAR_DURATION = 0.3;
/** How far into a beat's exit the next beat starts (0 = together). */
const SWAP_OFFSET = 0.9;
/** Still time after each beat, in timeline units. */
const BEAT_HOLD = 0.4;
const GHOST_OPACITY = 0.15;
/** Keep in step with the max-width breakpoint in mission.css. */
const DESKTOP_MQ = "(min-width: 961px)";
/** Statement opacity once the next section has fully covered it. */
const EXIT_OPACITY = 0;

type UseMissionMotionArgs = {
  variant: MissionVariant;
  rootRef: RefObject<HTMLDivElement | null>;
  textRef: RefObject<HTMLDivElement | null>;
  nextRef: RefObject<HTMLDivElement | null>;
};

export function useMissionMotion({
  variant,
  rootRef,
  textRef,
  nextRef,
}: UseMissionMotionArgs) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    const text = textRef.current;
    if (!root || !text || prefersReducedMotion()) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const scroller =
      root.closest(".page-wrapper--scrolling-home") ?? undefined;
    const spacer = root.querySelector<HTMLElement>(".mission__spacer");

    const media = gsap.matchMedia(root);
    media.add(DESKTOP_MQ, () => {
      const splits = Array.from(
        text.querySelectorAll<HTMLElement>(".mission__beat"),
      ).map(
        // "words" keeps letters of one word from wrapping apart.
        (beat) => new SplitText(beat, { type: "words,chars" }),
      );

      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: CHAR_DURATION },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${spacer?.offsetHeight ?? window.innerHeight}`,
          scrub: true,
          scroller,
          invalidateOnRefresh: true,
        },
      });

      if (variant === "ghost") {
        gsap.set(splits[0].chars, { opacity: GHOST_OPACITY });
        timeline.to(splits[0].chars, { opacity: 1, stagger: CHAR_STAGGER });
      } else {
        splits.slice(1).forEach((split) => {
          gsap.set(split.chars, { opacity: 0 });
        });

        splits.slice(1).forEach((split, index) => {
          const exitStart = timeline.duration() + BEAT_HOLD;
          const stagger = { each: CHAR_STAGGER, from: "start" as const };

          timeline
            .to(splits[index].chars, { opacity: 0, stagger }, exitStart)
            .to(
              split.chars,
              { opacity: 1, stagger },
              exitStart + SWAP_OFFSET * splits[index].chars.length * CHAR_STAGGER,
            );
        });
      }

      // Rest on the finished statement before the next section arrives.
      timeline.to({}, { duration: BEAT_HOLD });

      const next = nextRef.current;
      if (next) {
        const handoff = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: next,
            start: "top top",
            end: () => `+=${window.innerHeight}`,
            scrub: true,
            scroller,
            invalidateOnRefresh: true,
          },
        });

        handoff
          .fromTo(
            next,
            {
              // Start with the soft edge fully off screen too.
              x: () =>
                next.offsetWidth +
                parseFloat(getComputedStyle(next, "::before").width),
            },
            { x: 0 },
            0,
          )
          .to(text, { opacity: EXIT_OPACITY }, 0);
      }
    });

    return () => media.revert();
  }, [variant, rootRef, textRef, nextRef]);
}
