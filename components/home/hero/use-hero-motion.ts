"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";

import { INTRO_REVEAL_EVENT, isIntroPending } from "@/lib/motion/intro-gate";
import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import { flipTagline } from "./flip-tagline";

// Tilt values match the reference site Alex pointed to.
const MAX_ROTATE_X = 6;
const MAX_ROTATE_X_TOP = 3;
const MAX_ROTATE_Y = 12;
const FOLLOW = 0.12;
const SETTLE = 0.06;

const LOAD_DURATION = 0.9;
const LOAD_STAGGER = 0.09;
// Quicker after the page intro, which has to wrap up inside 4s.
const AFTER_INTRO_DURATION = 0.6;
const AFTER_INTRO_STAGGER = 0.04;

/** Entrance animation, then every letter pivots toward the mouse. */
export function useHeroMotion(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const letters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]", root);
    const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", root);

    const context = gsap.context(() => {}, root);
    let revertFlip: (() => void) | undefined;

    const enter = (afterIntro: boolean) => {
      const duration = afterIntro ? AFTER_INTRO_DURATION : LOAD_DURATION;

      context.add(() => {
        gsap.from(letters, {
          yPercent: 30,
          opacity: 0,
          duration,
          stagger: afterIntro ? AFTER_INTRO_STAGGER : LOAD_STAGGER,
          ease: "power3.out",
        });

        if (afterIntro) {
          // The photo is already on screen; only the page slides in over it.
          gsap.from(".hero__header", { y: -32, opacity: 0, duration, ease: "power3.out" });
          gsap.from(".hero__lockup", { y: 90, duration: 0.8, ease: "power3.out" });
          gsap.from(".hero__tagline", { opacity: 0, duration, ease: "power2.out" });
        } else {
          gsap.from(fades, {
            opacity: 0,
            duration,
            delay: 0.35,
            ease: "power2.out",
          });
        }
      });

      const flip = root.querySelector<HTMLElement>("[data-hero-flip]");
      revertFlip = flip ? flipTagline(flip) : undefined;
    };

    const onReveal = () => enter(true);
    if (isIntroPending(root)) {
      window.addEventListener(INTRO_REVEAL_EVENT, onReveal, { once: true });
    } else {
      enter(false);
    }

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let inside = false;

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const nx = gsap.utils.clamp(-1, 1, (event.clientX / window.innerWidth) * 2 - 1);
      const ny = gsap.utils.clamp(-1, 1, (event.clientY / window.innerHeight) * 2 - 1);
      inside = true;
      target.x = Math.min(-ny * MAX_ROTATE_X, MAX_ROTATE_X_TOP);
      target.y = nx * MAX_ROTATE_Y;
    };

    const onLeave = () => {
      inside = false;
      target.x = 0;
      target.y = 0;
    };

    const tick = () => {
      const ease = inside ? FOLLOW : SETTLE;
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      if (Math.abs(dx) < 0.001 && Math.abs(dy) < 0.001) return;
      current.x += dx * ease;
      current.y += dy * ease;
      gsap.set(letters, { rotationX: current.x, rotationY: current.y });
    };

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);

    return () => {
      window.removeEventListener(INTRO_REVEAL_EVENT, onReveal);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
      context.revert();
      revertFlip?.();
      gsap.set(letters, { clearProps: "transform" });
    };
  }, [rootRef]);
}
