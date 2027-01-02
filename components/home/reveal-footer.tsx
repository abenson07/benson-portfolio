"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useRef } from "react";

import { homepageFooter } from "@/content/homepage-footer";
import type { FooterVariant } from "@/lib/motion/footer-variants";
import { useFooterReveal } from "@/lib/motion/use-footer-reveal";

import {
  useCustomCursorController,
  useCustomCursorEnabled,
} from "./custom-cursor";
import { TearTransition } from "./tear-transition";

import "@/app/home/footer.css";

const COMING_SOON_LABEL = "coming soon";

/** Wordmark letters as [x, width] in the viewBox, so each can animate alone. */
const WORDMARK_SLOTS = [
  [17, 162.6],
  [179.6, 138.1],
  [317.8, 167.2],
  [484.9, 163.3],
  [648.2, 167.6],
  [815.8, 167.2],
] as const;

export function RevealFooter({ variant = "lift" }: { variant?: FooterVariant }) {
  const footerRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cursorEnabled = useCustomCursorEnabled();
  const { setLabel: setCursorLabel } = useCustomCursorController("footer");

  useFooterReveal({ variant, footerRef, statementRef, contentRef });

  const handleNavHover = useCallback(
    (active: boolean) => {
      setCursorLabel(active ? COMING_SOON_LABEL : null, { scale: 0.5 });
    },
    [setCursorLabel],
  );

  return (
    <footer
      ref={footerRef}
      className={`reveal-footer${cursorEnabled ? " reveal-footer--custom-cursor" : ""}`}
      data-figma-node="3542:102666"
    >
      <TearTransition variant="footer" />

      <p
        ref={statementRef}
        className="reveal-footer__statement"
        data-figma-node="3542:102651"
      >
        {homepageFooter.statement.map((line) => (
          <span key={line}>{line}</span>
        ))}
      </p>

      <div ref={contentRef} className="reveal-footer__content">
        <div className="reveal-footer__top">
          <Image
            className="reveal-footer__signature"
            src="/signature-logo.png"
            alt="Alex Benson signature"
            width={475}
            height={240}
          />

          <nav className="reveal-footer__nav" aria-label="Footer">
            {homepageFooter.columns.map((column) => (
              <div key={column.title} className="reveal-footer__column">
                <p className="reveal-footer__column-title">{column.title}</p>
                {column.items.map((item) =>
                  item === "The Vault" ? (
                    <Link
                      key={item}
                      href="/vault"
                      className="reveal-footer__nav-item"
                    >
                      {item}
                    </Link>
                  ) : (
                  <button
                    key={item}
                    type="button"
                    className="reveal-footer__nav-item"
                    aria-label={`${item} — coming soon`}
                    onMouseEnter={() => handleNavHover(true)}
                    onMouseLeave={() => handleNavHover(false)}
                    onFocus={() => handleNavHover(true)}
                    onBlur={() => handleNavHover(false)}
                  >
                    {item}
                  </button>
                  ),
                )}
              </div>
            ))}
          </nav>
        </div>

        <p className="reveal-footer__legal">
          <span>{homepageFooter.credit}</span>
          <span>{homepageFooter.copyright}</span>
        </p>

        <svg
          className="reveal-footer__wordmark"
          viewBox="0 0 1000 250"
          aria-hidden="true"
        >
          {WORDMARK_SLOTS.map(([x, width], index) => (
            <text
              key={x}
              x={x}
              y="302"
              textLength={width}
              lengthAdjust="spacingAndGlyphs"
            >
              {homepageFooter.wordmark[index]}
            </text>
          ))}
        </svg>
      </div>
    </footer>
  );
}
