"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

/** Time each screenshot holds. The crossfade length lives in prefooter.css. */
const STEP_MS = 800;
const STACK_DEPTH = 3;

export function useScreenshotCycle(sources: readonly string[]) {
  const [step, setStep] = useState(0);
  const [armed, setArmed] = useState(false);
  const [active, setActive] = useState(false);
  const loadedRef = useRef(new Set<string>());

  const start = useCallback(() => {
    if (prefersReducedMotion()) return;
    setArmed(true);
    setActive(true);
  }, []);

  const stop = useCallback(() => setActive(false), []);

  const markLoaded = useCallback((src: string) => {
    loadedRef.current.add(src);
  }, []);

  useEffect(() => {
    if (!active) return;

    const interval = window.setInterval(() => {
      setStep((value) => {
        // Hold until every card's next frame is ready, so nothing fades to blank.
        const ready = Array.from({ length: STACK_DEPTH }, (_, offset) =>
          loadedRef.current.has(sources[(value + 1 + offset) % sources.length]),
        ).every(Boolean);
        return ready ? (value + 1) % sources.length : value;
      });
    }, STEP_MS);

    return () => window.clearInterval(interval);
  }, [active, sources]);

  return { step, armed, start, stop, markLoaded };
}
