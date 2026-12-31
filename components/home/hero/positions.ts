/**
 * Vertical placement of the BENSON lockup, for comparison previews.
 * "current" is centered; "low" is where the previous homepage had it.
 */
export const HERO_POSITIONS = {
  current: "Centered",
  middle: "Halfway",
  low: "Where it was",
} as const;

export type HeroPosition = keyof typeof HERO_POSITIONS;
