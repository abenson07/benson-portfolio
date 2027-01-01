"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { HeroPortrait } from "@/components/home/intro/hero-portrait";
import type { Signature } from "@/components/home/intro/read-signature";

import { useHeroContentParallax } from "@/lib/motion/use-hero-content-parallax";

import { HERO_POSITIONS, type HeroPosition } from "./positions";
import { HeroTagline } from "./hero-tagline";
import { HeroWordmark } from "./hero-wordmark";
import { useHeroMotion } from "./use-hero-motion";

import "@/app/home/hero.css";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Vault", href: "/vault" },
] as const;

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
        <header className="hero__header" data-hero-fade>
          <Link href="/" className="hero__logo" aria-label="Home">
            <Image
              src="/signature-logo.png"
              alt=""
              width={117}
              height={59}
              priority
            />
          </Link>
          <nav className="hero__nav" aria-label="Primary">
            {NAV_ITEMS.map((item) => (
              <Link key={item.label} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>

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
