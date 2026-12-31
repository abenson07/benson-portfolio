"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type PointerEvent,
  type RefObject,
} from "react";
import gsap from "gsap";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

/** How long each person stays up before the timer moves on. */
const HOLD_MS = 6000;
/** Matches the 600ms crossfade in the case studies section. */
const FADE_OUT = 0.6;
const WORD_IN = 0.6;
const WORD_STAGGER = 0.035;
const PERSON_IN = 0.9;
/** The person follows this long after the text starts. */
const PERSON_DELAY = 0.45;
const DRIFT_SCALE = 1.05;
const SWIPE_PX = 50;

type Args = {
  sectionRef: RefObject<HTMLElement | null>;
  cursorRef: RefObject<HTMLDivElement | null>;
  count: number;
};

export function useTestimonialSpotlight({
  sectionRef,
  cursorRef,
  count,
}: Args) {
  const [index, setIndex] = useState(0);
  const [inView, setInView] = useState(false);
  const [seen, setSeen] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const swipeStart = useRef<number | null>(null);
  const swiped = useRef(false);

  const step = useCallback(
    (direction: 1 | -1) => {
      // A swipe also fires a click on the button under the finger.
      if (swiped.current) {
        swiped.current = false;
        return;
      }
      setIndex((current) => (current + direction + count) % count);
    },
    [count],
  );

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) setSeen(true);
      },
      { threshold: 0.4 },
    );
    observer.observe(section);

    const onVisibility = () => setTabVisible(!document.hidden);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [sectionRef]);

  // Timer. Restarts after every change, including manual ones.
  useEffect(() => {
    if (!inView || !tabVisible || prefersReducedMotion()) return;

    const timeout = window.setTimeout(
      () => setIndex((current) => (current + 1) % count),
      HOLD_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [index, inView, tabVisible, count]);

  // Text first, then the person.
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const slides = section.querySelectorAll<HTMLElement>(
      ".testimonial-spotlight__slide",
    );
    const incoming = slides[index];
    const outgoing = Array.from(slides).filter((_, i) => i !== index);

    if (!seen) {
      gsap.set(slides, { autoAlpha: 0 });
      return;
    }

    if (prefersReducedMotion()) {
      gsap.set(outgoing, { autoAlpha: 0 });
      gsap.set(incoming, { autoAlpha: 1 });
      return;
    }

    const select = gsap.utils.selector(incoming);
    const timeline = gsap.timeline();

    gsap.to(outgoing, {
      autoAlpha: 0,
      duration: FADE_OUT,
      ease: "power2.inOut",
      overwrite: true,
    });
    gsap.killTweensOf(incoming);

    timeline
      .set(incoming, { autoAlpha: 1 })
      .fromTo(
        select(".testimonial-spotlight__word"),
        { opacity: 0, y: "0.25em", filter: "blur(10px)" },
        {
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
          duration: WORD_IN,
          stagger: WORD_STAGGER,
          ease: "power2.out",
        },
        FADE_OUT / 2,
      )
      .fromTo(
        select(".testimonial-spotlight__meta"),
        { opacity: 0, y: 12 },
        { opacity: 1, y: 0, duration: WORD_IN, ease: "power2.out" },
        "-=0.35",
      )
      .fromTo(
        select(".testimonial-spotlight__person"),
        { opacity: 0, xPercent: 6, filter: "blur(14px)" },
        {
          opacity: 1,
          xPercent: 0,
          filter: "blur(0px)",
          duration: PERSON_IN,
          ease: "power3.out",
        },
        FADE_OUT / 2 + PERSON_DELAY,
      )
      .fromTo(
        select(".testimonial-spotlight__drift"),
        { scale: 1 },
        { scale: DRIFT_SCALE, duration: HOLD_MS / 1000, ease: "none" },
        FADE_OUT / 2 + PERSON_DELAY,
      );

    return () => {
      timeline.kill();
    };
  }, [index, seen, sectionRef]);

  const onPointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      const cursor = cursorRef.current;
      if (!cursor || event.pointerType !== "mouse") return;

      const bounds = event.currentTarget.getBoundingClientRect();
      gsap.to(cursor, {
        x: event.clientX - bounds.left,
        y: event.clientY - bounds.top,
        xPercent: -50,
        yPercent: -50,
        autoAlpha: 1,
        duration: 0.2,
        ease: "power2.out",
        overwrite: true,
      });
    },
    [cursorRef],
  );

  const onPointerLeave = useCallback(() => {
    if (cursorRef.current) {
      gsap.to(cursorRef.current, {
        autoAlpha: 0,
        duration: 0.2,
        overwrite: true,
      });
    }
  }, [cursorRef]);

  const onPointerDown = useCallback((event: PointerEvent<HTMLElement>) => {
    swiped.current = false;
    swipeStart.current = event.pointerType === "mouse" ? null : event.clientX;
  }, []);

  const onPointerUp = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (swipeStart.current === null) return;
      const distance = event.clientX - swipeStart.current;
      swipeStart.current = null;

      if (Math.abs(distance) < SWIPE_PX) return;
      step(distance < 0 ? 1 : -1);
      swiped.current = true;
    },
    [step],
  );

  return {
    index,
    step,
    pointerHandlers: {
      onPointerMove,
      onPointerLeave,
      onPointerDown,
      onPointerUp,
    },
  };
}
