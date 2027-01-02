/**
 * Timing and easing versions of the page transition, switchable with
 * ?transition=1..6. Times are in seconds.
 * `cover`: black swipes down. `hold`: full black. `reveal`: black leaves.
 * `fadeAt`: when the quote starts fading in, as a share of `cover`.
 */
export const TRANSITION_VARIANTS = [
  { name: "Even", cover: 0.4, hold: 0.4, reveal: 0.4, coverEase: "power2.inOut", revealEase: "power2.inOut", fadeAt: 0.25 },
  { name: "Snap", cover: 0.3, hold: 0.6, reveal: 0.3, coverEase: "expo.out", revealEase: "expo.in", fadeAt: 0.1 },
  { name: "Glide", cover: 0.5, hold: 0.2, reveal: 0.5, coverEase: "power3.inOut", revealEase: "power3.inOut", fadeAt: 0.3 },
  { name: "Drop", cover: 0.4, hold: 0.45, reveal: 0.35, coverEase: "power4.in", revealEase: "power4.out", fadeAt: 0.5 },
  { name: "Flow", cover: 0.55, hold: 0.1, reveal: 0.55, coverEase: "power2.out", revealEase: "power2.in", fadeAt: 0.15 },
  { name: "Quick", cover: 0.25, hold: 0.4, reveal: 0.25, coverEase: "expo.inOut", revealEase: "expo.inOut", fadeAt: 0 },
] as const;

export const DEFAULT_VARIANT = 0;
