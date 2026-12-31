import gsap from "gsap";

// The role holds, then the letters turn over in a sweep from left to right.
const ROLE_HOLD = 2.2;
const HALF_TURN = 0.28;
const SWEEP = 0.9;

/**
 * Each role letter turns on its vertical axis until edge-on, then the
 * discipline letters at that spot come round. Returns a cleanup function.
 */
export function flipTagline(flip: HTMLElement): () => void {
  let cancelled = false;
  let context: gsap.Context | undefined;

  // Shows the role line and hides the disciplines until the sweep.
  flip.classList.add("is-flipping");

  void document.fonts.ready.then(() => {
    if (cancelled) return;

    context = gsap.context(() => {
      const { left, width } = flip.getBoundingClientRect();
      const chars = (name: string) =>
        Array.from(
          flip.querySelectorAll<HTMLElement>(
            `[data-hero-line="${name}"] .hero__char`,
          ),
        );
      // Timing follows position, so both lines turn together where they overlap.
      const startFor = (char: HTMLElement) => {
        const box = char.getBoundingClientRect();
        return ((box.left + box.width / 2 - left) / width) * SWEEP;
      };
      const timeline = gsap.timeline({ delay: ROLE_HOLD });

      chars("role").forEach((char) => {
        const at = startFor(char);
        gsap.set(char, { transformPerspective: 400, rotationY: 0 });
        timeline
          .to(char, { rotationY: 90, duration: HALF_TURN, ease: "power1.in" }, at)
          .set(char, { visibility: "hidden" }, at + HALF_TURN);
      });

      chars("disciplines").forEach((char) => {
        const at = startFor(char) + HALF_TURN;
        gsap.set(char, {
          transformPerspective: 400,
          rotationY: -90,
          visibility: "hidden",
        });
        timeline
          .set(char, { visibility: "visible" }, at)
          .to(char, { rotationY: 0, duration: HALF_TURN, ease: "power1.out" }, at);
      });
    }, flip);
  });

  return () => {
    cancelled = true;
    context?.revert();
    flip.classList.remove("is-flipping");
  };
}
