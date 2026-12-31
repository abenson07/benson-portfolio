"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";

import { useHeroContentParallax } from "@/lib/motion/use-hero-content-parallax";

import { HERO_POSITIONS, type HeroPosition } from "./positions";
import { HeroTagline } from "./hero-tagline";
import { HeroWordmark } from "./hero-wordmark";
import { useHeroMotion } from "./use-hero-motion";

import "@/app/home/hero.css";

const NAV_ITEMS = [
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Vault", href: "/work" },
] as const;

/** `preview` is set only on the /hero/* comparison pages. */
export function Hero({ preview }: { preview?: HeroPosition }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useHeroMotion(rootRef);
  useHeroContentParallax({ contentRef });

  return (
    <div
      ref={rootRef}
      className="hero"
      data-position={preview ?? "current"}
      data-figma-node="3536:53115"
    >
      <div className="hero__portrait" data-hero-fade aria-hidden>
        <Image
          src="/alex-bg2.png"
          alt=""
          width={1320}
          height={1242}
          sizes="(max-width: 768px) 100vw, 86vw"
          priority
        />
      </div>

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
