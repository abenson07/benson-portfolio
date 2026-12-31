"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

/** How far the rip has travelled up the viewport (0 = bottom, 1 = top). */
const STATEMENT_AT = 0.25;
/** 0.75 travelled = the rip is 25% from the top. */
const FOOTER_AT = 0.75;

const STATEMENT_IN = 0.8;
const STATEMENT_OUT = 0.4;
const FOOTER_IN = 0.7;

/**
 * Scrolling back up to this section re-arms the sequence. Without a match, it
 * re-arms once the footer has fully left the viewport.
 */
const RESET_SELECTOR = "[data-footer-reset], .testimonial-stack";

type Stage = "idle" | "statement" | "footer";

type UseFooterRevealArgs = {
  footerRef: RefObject<HTMLElement | null>;
  statementRef: RefObject<HTMLElement | null>;
  contentRef: RefObject<HTMLElement | null>;
};

export function useFooterReveal({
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

    gsap.registerPlugin(ScrollTrigger);

    const scroller =
      footer.closest<HTMLElement>(".page-wrapper--scrolling-home") ?? undefined;
    const reduced = prefersReducedMotion();
    const seconds = (value: number) => (reduced ? 0 : value);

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
      timeline = gsap
        .timeline()
        .to(statement, {
          opacity: 0,
          duration: seconds(STATEMENT_OUT),
          ease: "power2.inOut",
        })
        .to(content, {
          opacity: 1,
          duration: seconds(FOOTER_IN),
          ease: "power2.out",
        });
    };

    const reset = () => {
      stage = "idle";
      timeline?.kill();
      content.style.pointerEvents = "none";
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
      gsap.set([statement, content], { clearProps: "transform,opacity" });
    };
  }, [footerRef, statementRef, contentRef]);
}
