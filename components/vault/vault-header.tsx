import Image from "next/image";
import Link from "next/link";

/** Same signature and big condensed links as the homepage hero. */
export function VaultHeader() {
  return (
    <header className="vp-header">
      <Link href="/" className="vp-header__logo" aria-label="Home">
        <Image src="/signature-logo.png" alt="" width={117} height={59} priority />
      </Link>
      <nav className="vp-header__nav" aria-label="Primary">
        <Link href="/work">Work</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/vault" aria-current="page">
          Vault
        </Link>
      </nav>
      <Link href="/contact" className="vp-header__contact">
        Contact me
      </Link>
    </header>
  );
}
