"use client";

const ROLE = "Full Stack Designer";
const DISCIPLINES = "Design • Strategy • Research • Code • AI";

/*
 * One two-sided card per character: the role on the front, the disciplines on
 * the back. The shorter line is padded on both sides so it sits centered.
 */
const LENGTH = Math.max(ROLE.length, DISCIPLINES.length);

function centered(text: string): string[] {
  const before = Math.floor((LENGTH - text.length) / 2);
  return Array.from({ length: LENGTH }, (_, i) => text[i - before] ?? "");
}

const FRONT = centered(ROLE);
const BACK = centered(DISCIPLINES);

export function HeroTagline() {
  return (
    <div className="hero__tagline" data-hero-fade>
      <p className="hero__sr-only">
        {ROLE}. {DISCIPLINES}
      </p>
      <div className="hero__flip" data-hero-flip aria-hidden>
        {BACK.map((back, index) => (
          <span key={index} className="hero__card" data-hero-card>
            <span className="hero__face hero__face--front">{FRONT[index]}</span>
            <span className="hero__face hero__face--back">{back}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
