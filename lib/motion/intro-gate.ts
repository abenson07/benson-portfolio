/** Lets entrance animations wait until the page intro hands over. */

export const INTRO_REVEAL_EVENT = "intro:reveal";

export function isIntroPending(hero: HTMLElement) {
  return hero.dataset.intro === "pending" || hero.dataset.intro === "playing";
}
