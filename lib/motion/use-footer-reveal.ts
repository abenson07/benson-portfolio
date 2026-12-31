"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

import { footerVariant, type FooterVariant } from "@/lib/motion/footer-variants";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

/** How far the rip has travelled up the viewport (0 = bottom, 1 = top). */
const STATEMENT_AT = 0.25;
/** 0.75 travelled = the rip is 25% from the top. */
const FOOTER_AT = 0.75;

const STATEMENT_IN = 0.8;
/** Footer text starts arriving this long before the statement is fully gone. */
const REVEAL_OVERLAP = 0.15;

/**
 * Scrolling back up to this section re-arms the sequence. Without a match, it
 * re-arms once the footer has fully left the viewport.
 */
const RESET_SELECTOR = "[data-footer-reset], .testimonial-stack";

type Stage = "idle" | "statement" | "footer";

type UseFooterRevealArgs = {
  variant: FooterVariant;
  footerRef: RefObject<HTMLElement | null>;
  statementRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
};

export function useFooterReveal({
  variant,
  footerRef,
  statementRef,
  contentRef,
}: UseFooterRevealArgs) {
  useLayoutEffect(() => {
    const footer = footerRef.current;
    const statement = statementRef.current;
    const content = contentRef.current;
    if (!footer || !statement || !content) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger, SplitText);

    const scroller =
      footer.closest<HTMLElement>(".page-wrapper--scrolling-home") ?? undefined;
    const reduced = prefersReducedMotion();
    const seconds = (value: number) => (reduced ? 0 : value);

    const config = footerVariant(variant);
    const split = reduced
      ? null
      : new SplitText(Array.from(statement.children), {
          // "words" keeps letters of one word from wrapping apart.
          type: "words,chars",
          mask: config.mask,
        });
    const select = (query: string) =>
      Array.from(content.querySelectorAll(query));
    const signature = content.querySelector(".reveal-footer__signature");
    const lines = select(".reveal-footer__column > *, .reveal-footer__legal > *");
    const letters = select(".reveal-footer__wordmark text");

    // Undo whatever the last run left on the animated text.
    const restore = () => {
      const animated = [...(split?.chars ?? []), signature, ...lines, ...letters];
      gsap.set(animated.filter(Boolean), {
        clearProps: "transform,opacity,filter,clipPath",
      });
    };

    let stage: Stage = "idle";
    let timeline: gsap.core.Timeline | null = null;

    // Stages only move forward; going back requires reset().
    const showStatement = () => {
      stage = "statement";
      timeline?.kill();
      timeline = gsap.timeline().to(statement, {
        opacity: 1,
        duration: seconds(STATEMENT_IN),
        ease: "power2.out",
      });
    };

    const showFooter = () => {
      if (stage === "footer") {
        return;
      }
      stage = "footer";
      content.style.pointerEvents = "auto";
      timeline?.kill();

      if (!split || !signature) {
        gsap.set(statement, { opacity: 0 });
        gsap.set(content, { opacity: 1 });
        return;
      }

      timeline = gsap.timeline();
      config.exit(timeline, split.chars);
      const start = Math.max(timeline.duration() - REVEAL_OVERLAP, 0);
      timeline.set(content, { opacity: 1 }, start);
      config.reveal(
        timeline,
        { chars: split.chars, signature, lines, letters },
        start,
      );
      timeline.set(statement, { opacity: 0 });
    };

    const reset = () => {
      stage = "idle";
      timeline?.kill();
      content.style.pointerEvents = "none";
      restore();
      gsap.set([statement, content], { opacity: 0 });
    };

    const update = (progress: number) => {
      // Keep the statement centred in the dark area below the rip.
      const viewport = scroller?.clientHeight ?? window.innerHeight;
      gsap.set(statement, { y: (-(1 - progress) * viewport) / 2 });

      if (progress >= FOOTER_AT) {
        showFooter();
      } else if (progress >= STATEMENT_AT && stage === "idle") {
        showStatement();
      }
    };

    reset();

    const resetTarget = document.querySelector<HTMLElement>(RESET_SELECTOR);

    const progressTrigger = ScrollTrigger.create({
      trigger: footer,
      scroller,
      start: "top bottom",
      end: "top top",
      onUpdate: (self) => update(self.progress),
      onRefresh: (self) => update(self.progress),
      onLeaveBack: resetTarget ? undefined : reset,
    });

    const resetTrigger = resetTarget
      ? ScrollTrigger.create({
          trigger: resetTarget,
          scroller,
          start: "bottom bottom",
          onLeaveBack: reset,
        })
      : null;

    // Keyboard users who tab into the hidden links should see them.
    content.addEventListener("focusin", showFooter);

    return () => {
      content.removeEventListener("focusin", showFooter);
      progressTrigger.kill();
      resetTrigger?.kill();
      timeline?.kill();
      restore();
      split?.revert();
      gsap.set([statement, content], { clearProps: "transform,opacity" });
    };
  }, [variant, footerRef, statementRef, contentRef]);
}
