"use client";

import { useRef } from "react";

import { HeroPortrait } from "@/components/home/intro/hero-portrait";
import type { Signature } from "@/components/home/intro/read-signature";
import { SiteNav } from "@/components/site-nav";

import { useHeroContentParallax } from "@/lib/motion/use-hero-content-parallax";

import { HERO_POSITIONS, type HeroPosition } from "./positions";
import { HeroTagline } from "./hero-tagline";
import { HeroWordmark } from "./hero-wordmark";
import { useHeroMotion } from "./use-hero-motion";

import "@/app/home/hero.css";

/** `preview` is set only on the /hero/* comparison pages. */
export function Hero({
  preview,
  signature,
}: {
  preview?: HeroPosition;
  /** Passed on the homepage only; it turns on the page intro. */
  signature?: Signature;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useHeroMotion(rootRef);
  useHeroContentParallax({ contentRef });

  return (
    <div
      ref={rootRef}
      className="hero"
      data-position={preview ?? "low"}
      data-figma-node="3536:53115"
      data-intro={signature ? "pending" : undefined}
    >
      <HeroPortrait signature={signature} />

      <div className="hero__stage">
        <SiteNav className="hero__header" data-hero-fade />

        <div ref={contentRef} className="hero__content">
          <div className="hero__lockup">
            <h1 className="hero__sr-only">Alex Benson</h1>
            <HeroTagline />
            <HeroWordmark />
          </div>
        </div>
        {preview ? (
          <nav className="hero__preview" aria-label="Hero height">
            {Object.entries(HERO_POSITIONS).map(([key, label]) => (
              <a
                key={key}
                href={`/hero/${key}`}
                aria-current={key === preview ? "page" : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
        ) : null}
      </div>
    </div>
  );
}
