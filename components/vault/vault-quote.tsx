"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import { vaultQuotes } from "@/content/vault";

const QUOTE_MS = 7000;

export function VaultQuote() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timeout = window.setTimeout(
      () => setIndex((current) => (current + 1) % vaultQuotes.length),
      QUOTE_MS,
    );
    return () => window.clearTimeout(timeout);
  }, [index, paused]);

  return (
    <div
      className="vp-quote"
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
    >
      {/* All quotes share one grid cell, so the height never jumps. */}
      <div className="vp-quote__stack">
        {vaultQuotes.map((item, i) => {
          const [before, after] = item.quote.split(item.emphasis);
          return (
            <figure
              key={item.name}
              className="vp-quote__item"
              data-active={i === index}
              aria-hidden={i !== index}
            >
              <blockquote>
                “{before}
                <em>{item.emphasis}</em>
                {after}”
              </blockquote>
              <figcaption>
                <Image src={item.photo} alt="" width={24} height={24} />
                {item.name}
              </figcaption>
            </figure>
          );
        })}
      </div>
      <svg className="vp-quote__timer" viewBox="0 0 12 12" aria-hidden>
        <circle cx="6" cy="6" r="5" />
        <circle
          key={`${index}-${paused}`}
          className="vp-quote__timer-fill"
          cx="6"
          cy="6"
          r="5"
          pathLength={1}
          style={{
            animationDuration: `${QUOTE_MS}ms`,
            animationPlayState: paused ? "paused" : "running",
          }}
        />
      </svg>
    </div>
  );
}
