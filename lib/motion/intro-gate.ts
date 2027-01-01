/** Lets entrance animations wait until the page intro hands over. */

export const INTRO_REVEAL_EVENT = "intro:reveal";

export function isIntroPending() {
  return document.querySelector("[data-intro-root]:not([data-done])") !== null;
}
