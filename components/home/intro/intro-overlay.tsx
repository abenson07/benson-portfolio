"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

import { INTRO_REVEAL_EVENT } from "@/lib/motion/intro-gate";
import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import { createPen } from "./pen-signature";

import "@/app/home/intro.css";

/**
 * Flipped through as the frame grows; the hero photo is always the last.
 * `focus` keeps the person in shot when the screen crops the photo.
 */
const SHOTS = [
  { src: "/home/stories/agentic-journey.jpg", focus: "68% 45%" },
  { src: "/home/stories/connect-the-dots.jpg", focus: "85% 50%" },
  { src: "/home/stories/real-problem.jpg", focus: "62% 25%" },
  // Framed exactly like the hero, so the hand-over is seamless.
  { src: "/hero/hero-computer.png", focus: "50% 50%" },
];

// Milliseconds.
const GROW = 2400;
const HOLD = 1000;
const DRAW = 2200;
const SIGNATURE_FADE = 300;
const REVEAL = 400;
const SKIP_REVEAL = 250;
/** Longest wait for the images before starting anyway. */
const ASSET_WAIT = 2000;

const START_SCALE = 0.16;
const SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"] as const;

// Lives as long as the document: replays on reload, not on in-app navigation.
let played = false;

function loadedOnHomepage() {
  const [entry] = performance.getEntriesByType("navigation");
  return !entry || new URL(entry.name).pathname === window.location.pathname;
}

type IntroOverlayProps = {
  viewBox: string;
  paths: string[];
};

export function IntroOverlay({ viewBox, paths }: IntroOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (played || !loadedOnHomepage() || prefersReducedMotion()) {
      root.dataset.done = "true";
      root.style.display = "none";
      return;
    }

    const frame = root.querySelector<HTMLElement>(".intro__frame")!;
    const shots = Array.from(root.querySelectorAll<HTMLElement>(".intro__shot"));
    const signature = root.querySelector<HTMLCanvasElement>(".intro__signature")!;
    const pen = createPen(
      signature,
      Array.from(root.querySelectorAll("path")),
      viewBox.split(/[\s,]+/).map(Number),
    );
    const animations: Animation[] = [];
    let revealed = false;
    let cancelled = false;

    const stopListening = () => {
      SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip, true));
    };

    const reveal = (duration: number) => {
      if (revealed) return;
      revealed = true;
      played = true;
      stopListening();
      pen.stop();
      root.dataset.done = "true";
      window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
      const out = root.animate([{ opacity: 1 }, { opacity: 0 }], {
        duration,
        easing: "ease-in-out",
        fill: "forwards",
      });
      animations.push(out);
      out.onfinish = () => {
        root.style.display = "none";
      };
    };

    function skip() {
      reveal(SKIP_REVEAL);
    }

    // Transform and opacity only, so the browser keeps them smooth while the
    // rest of the page is still loading.
    const play = () => {
      if (cancelled || revealed) return;
      const grow = frame.animate(
        [{ transform: `scale(${START_SCALE})` }, { transform: "scale(1)" }],
        { duration: GROW, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" },
      );
      animations.push(grow);
      shots.forEach((shot, index) => {
        if (index === 0) return;
        animations.push(
          shot.animate([{ opacity: 0 }, { opacity: 1 }], {
            delay: (GROW * 0.9 * index) / (shots.length - 1),
            duration: 1,
            fill: "both",
          }),
        );
      });
      frame.style.visibility = "visible";
      pen.draw(DRAW / 1000);

      const out = signature.animate([{ opacity: 1 }, { opacity: 0 }], {
        delay: GROW + HOLD - SIGNATURE_FADE,
        duration: SIGNATURE_FADE,
        fill: "forwards",
      });
      animations.push(out);
      out.onfinish = () => reveal(REVEAL);
    };

    SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, true));

    const decoded = Promise.all(
      Array.from(root.querySelectorAll("img"), (img) => img.decode().catch(() => {})),
    );
    const timeout = new Promise((resolve) => window.setTimeout(resolve, ASSET_WAIT));
    void Promise.race([decoded, timeout]).then(play);

    return () => {
      cancelled = true;
      stopListening();
      pen.stop();
      animations.forEach((animation) => {
        animation.onfinish = null;
        animation.cancel();
      });
    };
  }, [viewBox]);

  return (
    <div ref={rootRef} className="intro" data-intro-root aria-hidden>
      <div className="intro__frame">
        {SHOTS.map(({ src, focus }) => (
          <div key={src} className="intro__shot">
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-aspect-ratio: 16/9) 178dvh, 100vw"
              loading="eager"
              style={{ objectPosition: focus }}
            />
          </div>
        ))}
      </div>
      <canvas className="intro__signature" />
      {/* Never shown; the pen reads its points from these. */}
      <svg className="intro__source" viewBox={viewBox}>
        {paths.map((d) => (
          <path key={d} d={d} />
        ))}
      </svg>
    </div>
  );
}
