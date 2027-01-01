"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";

import { INTRO_REVEAL_EVENT } from "@/lib/motion/intro-gate";
import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import { createPen } from "./pen-signature";
import type { Signature } from "./read-signature";

import "@/app/home/intro.css";

/**
 * Flipped through as the photo grows, before the hero photo itself shows.
 * `focus` keeps the person in shot when the screen crops them.
 */
const SHOTS = [
  { src: "/home/stories/agentic-journey.jpg", focus: "68% 45%" },
  { src: "/home/stories/connect-the-dots.jpg", focus: "85% 50%" },
  { src: "/home/stories/real-problem.jpg", focus: "62% 25%" },
];
const SIZES = "(max-aspect-ratio: 16/9) 196dvh, 100vw";

// Milliseconds.
const GROW = 2400;
const HOLD = 1000;
const DRAW = 2200;
const SIGNATURE_FADE = 300;
const SKIP_FADE = 150;
/** Longest wait for the images before starting anyway. */
const ASSET_WAIT = 2000;

const START_SCALE = 0.16;
const SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "touchmove", "keydown"] as const;

// Lives as long as the document: replays on reload, not on in-app navigation.
let played = false;

function loadedOnHomepage() {
  const [entry] = performance.getEntriesByType("navigation");
  return !entry || new URL(entry.name).pathname === window.location.pathname;
}

/**
 * The hero's background photo. On page load this same element is the intro: it
 * starts small on black and scales up, so there is nothing to hand over to.
 */
export function HeroPortrait({ signature }: { signature?: Signature }) {
  const portraitRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sourceRef = useRef<SVGSVGElement>(null);

  useLayoutEffect(() => {
    const portrait = portraitRef.current;
    const canvas = canvasRef.current;
    const source = sourceRef.current;
    const hero = portrait?.closest<HTMLElement>(".hero");
    if (!portrait || !canvas || !source || !hero) return;

    // Runs before the hero's own entrance, which reads this attribute.
    if (played || !loadedOnHomepage() || prefersReducedMotion()) {
      hero.dataset.intro = "done";
      return;
    }

    const shots = Array.from(portrait.querySelectorAll<HTMLElement>(".intro__shot"));
    const pen = createPen(
      canvas,
      Array.from(source.querySelectorAll("path")),
      source.getAttribute("viewBox")!.split(/[\s,]+/).map(Number),
    );
    const animations: Animation[] = [];
    let revealed = false;
    let cancelled = false;

    const stopListening = () => {
      SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip, true));
    };

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      played = true;
      stopListening();
      pen.stop();
      hero.dataset.intro = "done";
      window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
    };

    const fadeSignature = (delay: number, duration: number) => {
      const fade = canvas.animate([{ opacity: 1 }, { opacity: 0 }], {
        delay,
        duration,
        fill: "forwards",
      });
      animations.push(fade);
      return fade;
    };

    function skip(event: Event) {
      // Skipping shouldn't also scroll the page.
      if (event.cancelable) event.preventDefault();
      event.stopPropagation();
      animations.forEach((animation) => animation.cancel());
      fadeSignature(0, SKIP_FADE);
      reveal();
    }

    // Transform and opacity only, so the browser keeps them smooth while the
    // rest of the page is still loading.
    const play = () => {
      if (cancelled || revealed) return;
      hero.dataset.intro = "playing";
      animations.push(
        portrait.animate(
          [{ transform: `scale(${START_SCALE})` }, { transform: "scale(1)" }],
          { duration: GROW, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "backwards" },
        ),
      );
      shots.forEach((shot, index) => {
        animations.push(
          shot.animate([{ opacity: 1 }, { opacity: 0 }], {
            delay: (GROW * 0.9 * (index + 1)) / shots.length,
            duration: 1,
            fill: "both",
          }),
        );
      });
      pen.draw(DRAW / 1000);
      fadeSignature(GROW + HOLD - SIGNATURE_FADE, SIGNATURE_FADE).onfinish = reveal;
    };

    SKIP_EVENTS.forEach((name) =>
      window.addEventListener(name, skip, { capture: true, passive: false }),
    );

    const decoded = Promise.all(
      Array.from(portrait.querySelectorAll("img"), (img) => img.decode().catch(() => {})),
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
  }, []);

  return (
    <>
      <div ref={portraitRef} className="hero__portrait" data-hero-fade aria-hidden>
        <Image
          src="/hero/hero-computer.png"
          alt=""
          fill
          sizes={SIZES}
          preload
        />
        {signature
          ? SHOTS.map(({ src, focus }, index) => (
              <div key={src} className="intro__shot" style={{ zIndex: SHOTS.length - index }}>
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes={SIZES}
                  loading="eager"
                  style={{ objectPosition: focus }}
                />
              </div>
            ))
          : null}
      </div>
      {signature ? (
        <>
          <canvas ref={canvasRef} className="intro__signature" aria-hidden />
          {/* Never shown; the pen reads its points from these. */}
          <svg ref={sourceRef} className="intro__source" viewBox={signature.viewBox} aria-hidden>
            {signature.paths.map((d) => (
              <path key={d} d={d} />
            ))}
          </svg>
          <noscript>
            <style>{`.hero .hero__stage,.hero .hero__portrait{visibility:visible!important}.intro__shot{display:none}`}</style>
          </noscript>
        </>
      ) : null}
    </>
  );
}
