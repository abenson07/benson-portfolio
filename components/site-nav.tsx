"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import "@/app/site-nav.css";

const LINKS = [
  { label: "Work", href: "/work" },
  { label: "Skills", href: "/skills" },
  { label: "Vault", href: "/vault" },
] as const;

type SiteNavProps = {
  /**
   * "overlay" sits over the top of the page and scrolls with it, "inflow" takes
   * up its own row, "fixed" stays on screen.
   */
  placement?: "overlay" | "inflow" | "fixed";
  /**
   * "cream" for dark pages and photos, "ink" for light pages, "blend" to flip
   * against whatever is scrolling underneath.
   */
  tone?: "cream" | "ink" | "blend";
  className?: string;
  /** Lets the homepage hero fade it in. */
  "data-hero-fade"?: boolean;
};

/** The one header used on every page. */
export function SiteNav({
  placement = "overlay",
  tone = "cream",
  className,
  ...rest
}: SiteNavProps) {
  const pathname = usePathname();
  const current = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined;

  return (
    <header
      {...rest}
      className={[
        "site-nav",
        `site-nav--${placement}`,
        `site-nav--${tone}`,
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Link href="/" className="site-nav__logo" aria-label="Home">
        <Image
          src="/signature-logo.png"
          alt=""
          width={117}
          height={59}
          loading="eager"
        />
      </Link>
      <nav className="site-nav__links" aria-label="Primary">
        {LINKS.map(({ label, href }) => (
          <Link key={href} href={href} aria-current={current(href)}>
            {label}
          </Link>
        ))}
      </nav>
      <Link
        href="/contact"
        className="site-nav__contact"
        aria-current={current("/contact")}
      >
        Contact
      </Link>
    </header>
  );
}
