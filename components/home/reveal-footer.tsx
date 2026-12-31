"use client";

import Image from "next/image";
import { useCallback, useRef } from "react";

import { homepageFooter } from "@/content/homepage-footer";
import { useFooterReveal } from "@/lib/motion/use-footer-reveal";

import {
  useCustomCursorController,
  useCustomCursorEnabled,
} from "./custom-cursor";
import { TearTransition } from "./tear-transition";

import "@/app/home/footer.css";

const COMING_SOON_LABEL = "coming soon";

export function RevealFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const statementRef = useRef<HTMLParagraphElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const cursorEnabled = useCustomCursorEnabled();
  const { setLabel: setCursorLabel } = useCustomCursorController("footer");

  useFooterReveal({ footerRef, statementRef, contentRef });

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
                {column.items.map((item) => (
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
                ))}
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
          <text x="17" y="302" textLength="966" lengthAdjust="spacingAndGlyphs">
            {homepageFooter.wordmark}
          </text>
        </svg>
      </div>
    </footer>
  );
}
