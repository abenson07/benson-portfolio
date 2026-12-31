"use client";

import { useCallback, useRef, useState } from "react";

/** The next index after `shown[slot]` that no card is currently showing. */
function nextFree(shown: readonly number[], slot: number, total: number) {
  for (let step = 1; step < total; step += 1) {
    const index = (shown[slot] + step) % total;
    if (!shown.includes(index)) return index;
  }
  return shown[slot];
}

/**
 * Steps several cards through one list of screenshots, never letting two cards
 * show the same one. Needs more sources than cards.
 */
export function useScreenshotCycle(
  sources: readonly string[],
  initial: readonly number[],
) {
  const [shown, setShown] = useState<readonly number[]>(initial);
  const [previous, setPrevious] = useState<readonly number[]>(initial);
  const loadedRef = useRef(new Set<string>());

  const advance = useCallback(
    (slot: number) => {
      const next = nextFree(shown, slot, sources.length);
      // Stay put until the next frame is ready, so nothing fades to blank.
      if (!loadedRef.current.has(`${slot}:${sources[next]}`)) return;
      setPrevious(shown);
      setShown(shown.map((value, i) => (i === slot ? next : value)));
    },
    [shown, sources],
  );

  const markLoaded = useCallback((slot: number, src: string) => {
    loadedRef.current.add(`${slot}:${src}`);
  }, []);

  /** A card's shown frame, the one fading out, and the one to have ready next. */
  const isNeeded = (slot: number, index: number) =>
    index === shown[slot] ||
    index === previous[slot] ||
    index === nextFree(shown, slot, sources.length);

  return { shown, advance, markLoaded, isNeeded };
}
