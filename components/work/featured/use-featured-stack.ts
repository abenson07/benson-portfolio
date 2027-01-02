import { useEffect, useRef } from "react";

/** Figma frame the design was drawn in. */
const FRAME_WIDTH = 1728;
const FRAME_HEIGHT = 1117;
/** Largest title size, and widest a title may run, in frame pixels. */
const TITLE_MAX_SIZE = 574;
const TITLE_MAX_WIDTH = 1476;
const NARROW_QUERY = "(max-width: 768px)";
const NARROW_TITLE_WIDTH = 0.82;
const NARROW_TITLE_MAX_WIDTH = 520;

/** Share of the runway used by the reveal; the rest holds the finished card. */
const REVEAL_PORTION = 0.8;
/** Image height fraction at which the card starts moving up to center it. */
const LIFT_START = 0.6;

const clamp = (value: number) => Math.min(1, Math.max(0, value));
const easeInOut = (t: number) => t * t * (3 - 2 * t);

/**
 * Drives `--reveal` and `--lift` (0..1) on each card from scroll position, and
 * `--offset` so an arriving card wipes up over content that holds still.
 * Lenis already smooths the scroll, so values are applied directly.
 */
export function useFeaturedStack() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const scroller = root?.closest<HTMLElement>(".page-wrapper");
    if (!root || !scroller) {
      return;
    }

    const cards = [
      ...root.querySelectorAll<HTMLElement>("[data-featured-card]"),
    ];
    const runways = [
      ...root.querySelectorAll<HTMLElement>("[data-featured-runway]"),
    ];
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    );
    let frame = 0;

    const update = () => {
      frame = 0;
      const viewport = scroller.clientHeight;

      const still = reducedMotion.matches;

      cards.forEach((card, index) => {
        const rect = runways[index].getBoundingClientRect();
        // No runway (reduced motion) means the card is always finished.
        const progress = rect.height
          ? clamp((viewport - rect.top) / rect.height)
          : 1;
        const reveal = easeInOut(clamp(progress / REVEAL_PORTION));
        const lift = easeInOut(clamp((reveal - LIFT_START) / (1 - LIFT_START)));

        // How far an incoming card still has to travel before it covers.
        const offset =
          index > 0 && !still
            ? Math.max(0, card.getBoundingClientRect().top)
            : 0;

        card.style.setProperty("--offset", `${offset.toFixed(1)}px`);
        card.style.setProperty("--reveal", reveal.toFixed(4));
        card.style.setProperty("--lift", lift.toFixed(4));
      });
    };

    const schedule = () => {
      frame ||= requestAnimationFrame(update);
    };

    const fitTitles = () => {
      const width = root.clientWidth;
      const unit = Math.min(
        width / FRAME_WIDTH,
        scroller.clientHeight / FRAME_HEIGHT,
      );
      const narrow = window.matchMedia(NARROW_QUERY).matches;

      for (const card of cards) {
        const title = card.querySelector<HTMLElement>("[data-featured-title]");
        if (!title) {
          continue;
        }
        const ratio =
          title.offsetWidth / parseFloat(getComputedStyle(title).fontSize);
        const size = narrow
          ? Math.min(width * NARROW_TITLE_WIDTH, NARROW_TITLE_MAX_WIDTH) / ratio
          : Math.min(
              TITLE_MAX_SIZE * unit,
              (TITLE_MAX_WIDTH * unit) / ratio,
            );
        card.style.setProperty("--title-size", `${size}px`);
      }

      schedule();
    };

    let cancelled = false;
    document.fonts.ready.then(() => {
      if (cancelled) {
        return;
      }
      fitTitles();
      root.dataset.ready = "true";
    });

    const observer = new ResizeObserver(fitTitles);
    observer.observe(scroller);
    scroller.addEventListener("scroll", schedule, { passive: true });
    update();

    return () => {
      cancelled = true;
      observer.disconnect();
      scroller.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return rootRef;
}
