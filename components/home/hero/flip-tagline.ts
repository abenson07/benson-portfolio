import gsap from "gsap";

// The role holds, then the letters turn over, from the center out to both ends.
const ROLE_HOLD = 2.2;
const HALF_TURN = 0.28;
const SWEEP = 0.6;
// Hover turns it back a bit quicker than the first reveal.
const HOVER_SPEED = 1.6;

/**
 * Each role letter turns on its vertical axis until edge-on, then the
 * discipline letters at that spot come round. Hovering turns it back to the
 * role until the mouse leaves. Returns a cleanup function.
 */
export function flipTagline(flip: HTMLElement): () => void {
  let cancelled = false;
  let context: gsap.Context | undefined;
  let timeline: gsap.core.Timeline | undefined;
  let hovered = false;

  const onEnter = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return;
    hovered = true;
    // Still holding on the role: nothing to turn back yet.
    if (timeline && timeline.time() > 0) timeline.timeScale(HOVER_SPEED).reverse();
    else timeline?.pause();
  };
  const onLeave = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || !hovered) return;
    hovered = false;
    timeline?.play();
  };
  flip.addEventListener("pointerenter", onEnter);
  flip.addEventListener("pointerleave", onLeave);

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
        const fromCenter = box.left + box.width / 2 - (left + width / 2);
        return (Math.abs(fromCenter) / (width / 2)) * SWEEP;
      };
      const tl = gsap.timeline({ delay: ROLE_HOLD, paused: hovered });
      timeline = tl;

      chars("role").forEach((char) => {
        const at = startFor(char);
        gsap.set(char, { transformPerspective: 400, rotationY: 0 });
        tl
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
        tl
          .set(char, { visibility: "visible" }, at)
          .to(char, { rotationY: 0, duration: HALF_TURN, ease: "power1.out" }, at);
      });
    }, flip);
  });

  return () => {
    cancelled = true;
    flip.removeEventListener("pointerenter", onEnter);
    flip.removeEventListener("pointerleave", onLeave);
    context?.revert();
    flip.classList.remove("is-flipping");
  };
}
