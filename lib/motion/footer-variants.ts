import gsap from "gsap";

/**
 * Text animations for the footer: how the statement leaves, then how the
 * footer arrives. Preview each at /footer/<key>.
 */
type FooterParts = {
  chars: Element[];
  signature: Element;
  /** Column titles, links and legal lines, in reading order. */
  lines: Element[];
  letters: Element[];
};

type FooterVariantConfig = {
  label: string;
  /** SplitText mask, for exits that slide out of a clipped line. */
  mask?: "words";
  exit: (timeline: gsap.core.Timeline, chars: Element[]) => void;
  /** Uses `from` tweens, so every part starts hidden at `start`. */
  reveal: (
    timeline: gsap.core.Timeline,
    parts: FooterParts,
    start: number,
  ) => void;
};

export const FOOTER_VARIANTS = {
  lift: {
    label: "Lift",
    mask: "words",
    exit: (timeline, chars) => {
      timeline.to(chars, {
        yPercent: -115,
        duration: 0.45,
        ease: "power3.in",
        stagger: { amount: 0.3 },
      });
    },
    reveal: (timeline, { signature, lines, letters }, start) => {
      timeline
        .from(
          signature,
          {
            clipPath: "inset(0% 100% 0% 0%)",
            duration: 1.2,
            ease: "power2.inOut",
          },
          start,
        )
        .from(
          lines,
          {
            y: 24,
            clipPath: "inset(0% 0% 100% 0%)",
            duration: 0.6,
            ease: "power3.out",
            stagger: 0.035,
          },
          start,
        )
        .from(
          letters,
          { y: 300, duration: 0.9, ease: "power4.out", stagger: 0.07 },
          start + 0.1,
        );
    },
  },
  blur: {
    label: "Blur",
    exit: (timeline, chars) => {
      timeline.to(chars, {
        opacity: 0,
        filter: "blur(14px)",
        scale: 1.25,
        duration: 0.45,
        ease: "power1.in",
        stagger: { amount: 0.45, from: "random" },
      });
    },
    reveal: (timeline, { signature, lines, letters }, start) => {
      const hidden = { opacity: 0, filter: "blur(14px)" };
      timeline
        .from(signature, { ...hidden, duration: 0.9 }, start)
        .from(
          lines,
          {
            ...hidden,
            duration: 0.6,
            stagger: { amount: 0.6, from: "random" },
          },
          start,
        )
        .from(
          letters,
          {
            ...hidden,
            duration: 0.8,
            stagger: { amount: 0.4, from: "random" },
          },
          start + 0.2,
        );
    },
  },
  squash: {
    label: "Squash",
    exit: (timeline, chars) => {
      timeline.to(chars, {
        scaleY: 0,
        transformOrigin: "50% 100%",
        duration: 0.35,
        ease: "back.in(2)",
        stagger: { amount: 0.35, from: "center" },
      });
    },
    reveal: (timeline, { signature, lines, letters }, start) => {
      timeline
        .from(
          letters,
          {
            scaleY: 0,
            svgOrigin: "500 250",
            duration: 0.9,
            ease: "elastic.out(1, 0.7)",
            stagger: { amount: 0.3, from: "center" },
          },
          start,
        )
        .from(
          lines,
          {
            x: -28,
            opacity: 0,
            duration: 0.5,
            ease: "power3.out",
            stagger: 0.035,
          },
          start + 0.15,
        )
        .from(signature, { opacity: 0, x: -28, duration: 0.6 }, start + 0.15);
    },
  },
} satisfies Record<string, FooterVariantConfig>;

export type FooterVariant = keyof typeof FOOTER_VARIANTS;

export const footerVariant = (key: FooterVariant): FooterVariantConfig =>
  FOOTER_VARIANTS[key];
