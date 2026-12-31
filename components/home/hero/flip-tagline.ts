import gsap from "gsap";

// The role holds, then each letter turns over in sequence, left to right.
const ROLE_HOLD = 2.2;
const HALF_TURN = 0.28;
const LETTER_STAGGER = 0.025;

/**
 * Each card turns on its vertical axis until edge-on, then comes back round
 * showing the discipline letter. Returns a cleanup function.
 */
export function flipTagline(flip: HTMLElement): () => void {
  let cancelled = false;
  let context: gsap.Context | undefined;

  // Stacks both faces and hides the back until the letter widths are known.
  flip.classList.add("is-flipping");

  void document.fonts.ready.then(() => {
    if (cancelled) return;

    context = gsap.context(() => {
      const timeline = gsap.timeline({ delay: ROLE_HOLD });

      flip.querySelectorAll<HTMLElement>("[data-hero-card]").forEach((card, i) => {
        const [front, back] = Array.from(card.children) as HTMLElement[];
        const frontWidth = front.offsetWidth;
        const backWidth = back.offsetWidth;
        const at = i * LETTER_STAGGER;

        // Widths are in em so they keep up when the type resizes.
        const fontSize = parseFloat(getComputedStyle(card).fontSize);
        gsap.set(card, { width: `${frontWidth / fontSize}em` });
        gsap.set(front, { transformPerspective: 400, rotationY: 0 });
        gsap.set(back, {
          transformPerspective: 400,
          rotationY: -90,
          visibility: "hidden",
        });

        timeline
          .to(
            card,
            {
              width: `${backWidth / fontSize}em`,
              duration: HALF_TURN * 2,
              ease: "power1.inOut",
            },
            at,
          )
          .to(front, { rotationY: 90, duration: HALF_TURN, ease: "power1.in" }, at)
          .set(front, { visibility: "hidden" }, at + HALF_TURN)
          .set(back, { visibility: "visible" }, at + HALF_TURN)
          .to(
            back,
            { rotationY: 0, duration: HALF_TURN, ease: "power1.out" },
            at + HALF_TURN,
          );
      });
    }, flip);
  });

  return () => {
    cancelled = true;
    context?.revert();
    flip.classList.remove("is-flipping");
  };
}
