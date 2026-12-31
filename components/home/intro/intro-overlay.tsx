"use client";

import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";

import { INTRO_REVEAL_EVENT, INTRO_SEEN_KEY } from "@/lib/motion/intro-gate";
import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import "@/app/home/intro.css";

// Seconds. The page finishes sliding in just under 4s after the start.
const DRAW = 1.9;
const PHOTO_FADE = 0.6;
const HOLD = 0.3;
const SIGNATURE_FADE = 0.35;
const REVEAL = 0.4;
const SKIP_REVEAL = 0.25;

const SKIP_EVENTS = ["pointerdown", "wheel", "touchstart", "keydown"] as const;

type IntroOverlayProps = {
  viewBox: string;
  paths: string[];
};

function hasSeenIntro() {
  try {
    return sessionStorage.getItem(INTRO_SEEN_KEY) !== null;
  } catch {
    return false;
  }
}

export function IntroOverlay({ viewBox, paths }: IntroOverlayProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const [x, y, width, height] = viewBox.split(/[\s,]+/).map(Number);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (hasSeenIntro() || prefersReducedMotion()) {
      root.dataset.done = "true";
      root.style.display = "none";
      return;
    }

    const strokes = Array.from(root.querySelectorAll("path"));
    const photo = root.querySelector(".intro__photo");
    const signature = root.querySelector(".intro__signature");
    const lengths = strokes.map((stroke) => stroke.getTotalLength());
    const total = lengths.reduce((sum, length) => sum + length, 0);
    let revealed = false;

    const stopListening = () => {
      SKIP_EVENTS.forEach((name) => window.removeEventListener(name, skip, true));
    };

    const reveal = (duration: number) => {
      if (revealed) return;
      revealed = true;
      stopListening();
      root.dataset.done = "true";
      try {
        sessionStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {
        // Storage blocked: the intro simply plays again next time.
      }
      window.dispatchEvent(new Event(INTRO_REVEAL_EVENT));
      gsap.to(root, {
        autoAlpha: 0,
        duration,
        ease: "power2.inOut",
        onComplete: () => {
          root.style.display = "none";
        },
      });
    };

    const timeline = gsap.timeline();
    let at = 0;
    strokes.forEach((stroke, index) => {
      const duration = (lengths[index] / total) * DRAW;
      // Hidden until its turn, or the round cap leaves a dot at the start.
      gsap.set(stroke, { strokeDasharray: "1 2", strokeDashoffset: 1, autoAlpha: 0 });
      timeline.set(stroke, { autoAlpha: 1 }, at);
      timeline.to(stroke, { strokeDashoffset: 0, duration, ease: "sine.inOut" }, at);
      at += duration;
    });
    timeline.to(photo, { opacity: 1, duration: PHOTO_FADE, ease: "power1.inOut" }, at);
    at += PHOTO_FADE + HOLD;
    timeline.to(signature, { opacity: 0, duration: SIGNATURE_FADE }, at);
    timeline.call(() => reveal(REVEAL), undefined, at + SIGNATURE_FADE);

    function skip() {
      timeline.kill();
      reveal(SKIP_REVEAL);
    }

    SKIP_EVENTS.forEach((name) => window.addEventListener(name, skip, true));

    return () => {
      stopListening();
      timeline.kill();
      gsap.killTweensOf(root);
    };
  }, []);

  return (
    <div ref={rootRef} className="intro" data-intro-root aria-hidden>
      <div className="intro__photo">
        {/* Same file and framing as the hero, so the hand-over is seamless. */}
        <Image
          src="/hero/hero-computer.png"
          alt=""
          fill
          sizes="(max-aspect-ratio: 16/9) 178dvh, 100vw"
          preload
        />
      </div>
      <svg className="intro__signature" viewBox={viewBox}>
        <defs>
          {/* Pen on paper: wobble the edges, then let some grain show through. */}
          <filter id="intro-pen" filterUnits="userSpaceOnUse" x={x} y={y} width={width} height={height}>
            <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="3" seed="7" result="wobble" />
            <feDisplacementMap in="SourceGraphic" in2="wobble" scale="6" xChannelSelector="R" yChannelSelector="G" result="rough" />
            <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed="3" result="grain" />
            <feColorMatrix in="grain" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -3 2.75" result="tooth" />
            <feComposite in="rough" in2="tooth" operator="in" />
          </filter>
        </defs>
        <g filter="url(#intro-pen)">
          {paths.map((d) => (
            <path key={d} d={d} pathLength={1} />
          ))}
        </g>
      </svg>
    </div>
  );
}
