"use client";

import type { CSSProperties, PointerEvent } from "react";

import { HERO_LETTER_VIDEOS } from "@/content/hero-letters";
import {
  HERO_TITLE_LETTERS,
  HERO_TITLE_VIEWBOX,
} from "@/content/hero-title-asset";

const { width: VIEW_WIDTH, height: VIEW_HEIGHT } = HERO_TITLE_VIEWBOX;

/** The glyph as a CSS mask, so video can be clipped to the letter shape. */
function letterMask(x: number, width: number, d: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${x} 0 ${width} ${VIEW_HEIGHT}" preserveAspectRatio="none"><path d="${d}"/></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
}

function playVideo(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse") return;
  const video = event.currentTarget.querySelector("video");
  // Rejects if the pointer leaves before playback starts; nothing to do then.
  video?.play().catch(() => {});
}

export function HeroWordmark() {
  return (
    <div className="hero-wordmark" aria-hidden>
      {HERO_TITLE_LETTERS.map(({ char, x, width, d }, index) => (
        <div
          key={index}
          className="hero-wordmark__letter"
          data-hero-letter={char}
          style={
            {
              left: `${(x / VIEW_WIDTH) * 100}%`,
              width: `${(width / VIEW_WIDTH) * 100}%`,
              "--letter-mask": letterMask(x, width, d),
            } as CSSProperties
          }
          onPointerEnter={playVideo}
          onPointerLeave={(event) =>
            event.currentTarget.querySelector("video")?.pause()
          }
        >
          <div className="hero-wordmark__mask">
            <video
              className="hero-wordmark__video"
              src={HERO_LETTER_VIDEOS[index]}
              muted
              loop
              playsInline
              preload="auto"
            />
          </div>
        </div>
      ))}
    </div>
  );
}
