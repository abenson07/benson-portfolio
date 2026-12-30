"use client";

import { useLayoutEffect, type RefObject } from "react";
import gsap from "gsap";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

// Tilt values match the reference site Alex pointed to.
const MAX_ROTATE_X = 6;
const MAX_ROTATE_X_TOP = 3;
const MAX_ROTATE_Y = 12;
const FOLLOW = 0.12;
const SETTLE = 0.06;

const LOAD_DURATION = 0.9;
const LOAD_STAGGER = 0.09;

// "Full Stack Designer" holds, then rolls over to the list of disciplines.
const ROLE_HOLD = 2.2;
const ROLL_DURATION = 1;
/** Pivot sits behind the text so the two lines turn like faces of a drum. */
const ROLL_ORIGIN = "50% 50% -24px";

/** Entrance animation, then every letter pivots toward the mouse. */
export function useHeroMotion(rootRef: RefObject<HTMLElement | null>) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;

    const letters = gsap.utils.toArray<HTMLElement>("[data-hero-letter]", root);
    const fades = gsap.utils.toArray<HTMLElement>("[data-hero-fade]", root);

    const context = gsap.context(() => {
      gsap.from(letters, {
        yPercent: 30,
        opacity: 0,
        duration: LOAD_DURATION,
        stagger: LOAD_STAGGER,
        ease: "power3.out",
      });
      gsap.from(fades, {
        opacity: 0,
        duration: LOAD_DURATION,
        delay: 0.35,
        ease: "power2.out",
      });

      const face = (name: string) => `[data-hero-face="${name}"]`;
      const shared = { transformOrigin: ROLL_ORIGIN, transformPerspective: 600 };

      gsap.set(face("role"), { ...shared, rotationX: 0, autoAlpha: 1 });
      gsap.set(face("disciplines"), { ...shared, rotationX: -90, autoAlpha: 0 });

      gsap
        .timeline({
          delay: ROLE_HOLD,
          defaults: { duration: ROLL_DURATION, ease: "power3.inOut" },
        })
        .to(face("role"), { rotationX: 90, autoAlpha: 0 }, 0)
        .to(face("disciplines"), { rotationX: 0, autoAlpha: 1 }, 0);
    }, root);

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
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
      context.revert();
      gsap.set(letters, { clearProps: "transform" });
    };
  }, [rootRef]);
}
