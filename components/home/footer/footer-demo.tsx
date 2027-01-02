import Link from "next/link";

import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { FOOTER_VARIANTS, type FooterVariant } from "@/lib/motion/footer-variants";

import "./footer-demo.css";

/** Preview page only: scroll down to play, back up to replay. */
export function FooterDemo({ variant }: { variant: FooterVariant }) {
  return (
    <HomePageShell>
      <header className="footer-demo__lead" data-footer-reset>
        <p>{FOOTER_VARIANTS[variant].label}</p>
        <nav>
          {Object.entries(FOOTER_VARIANTS).map(([key, { label }]) => (
            // Full page load so each variation starts from the top.
            <a
              key={key}
              href={`/footer/${key}`}
              aria-current={key === variant ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <Link href="/">Home</Link>
        </nav>
        <span>Scroll down, then back up to replay</span>
      </header>
      <RevealFooter variant={variant} />
    </HomePageShell>
  );
}
