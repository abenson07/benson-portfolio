"use client";

import { useCallback, useRef, useState } from "react";

/** Steps one card through `sources`, one screenshot per `advance` call. */
export function useScreenshotCycle(
  sources: readonly string[],
  initialIndex: number,
) {
  const [current, setCurrent] = useState(initialIndex);
  const loadedRef = useRef(new Set<string>());

  const advance = useCallback(() => {
    setCurrent((value) => {
      const next = (value + 1) % sources.length;
      // Stay put until the next frame is ready, so nothing fades to blank.
      return loadedRef.current.has(sources[next]) ? next : value;
    });
  }, [sources]);

  const markLoaded = useCallback((src: string) => {
    loadedRef.current.add(src);
  }, []);

  /** The shown frame, the one fading out, and the one to have ready next. */
  const isNeeded = (index: number) =>
    [-1, 0, 1].some(
      (step) => (current + step + sources.length) % sources.length === index,
    );

  return { current, advance, markLoaded, isNeeded };
}
