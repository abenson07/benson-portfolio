/** Lets entrance animations wait until the page intro hands over. */

export const INTRO_REVEAL_EVENT = "intro:reveal";
export const INTRO_SEEN_KEY = "intro-seen";

export function isIntroPending() {
  if (document.documentElement.dataset.intro === "skip") return false;
  return document.querySelector("[data-intro-root]:not([data-done])") !== null;
}
