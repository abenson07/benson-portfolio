import Image from "next/image";
import Link from "next/link";

export function FeaturedHeader() {
  return (
    <header className="featured-header">
      <Link href="/" className="featured-header__logo" aria-label="Home">
        <Image src="/signature-logo.png" alt="" width={69} height={35} />
      </Link>
      <nav className="featured-header__nav" aria-label="Primary">
        <Link href="/">About</Link>
        <Link href="/skills">Skills</Link>
        <Link href="/work" aria-current="page">
          Work
        </Link>
      </nav>
      <Link href="/contact" className="featured-header__contact">
        Contact me
      </Link>
    </header>
  );
}
