"use client";

const ROLE = "Full Stack Designer";
const DISCIPLINES = "Design • Strategy • Research • Code • AI";

function Line({ name, text }: { name: "role" | "disciplines"; text: string }) {
  return (
    <div className={`hero__line hero__line--${name}`} data-hero-line={name}>
      {Array.from(text, (char, index) => (
        <span key={index} className="hero__char">
          {char}
        </span>
      ))}
    </div>
  );
}

/*
 * Both lines share one grid cell. Each is laid out and centered on its own, so
 * turning the letters never shifts anything.
 */
export function HeroTagline() {
  return (
    <div className="hero__tagline" data-hero-fade>
      <p className="hero__sr-only">
        {ROLE}. {DISCIPLINES}
      </p>
      <div className="hero__flip" data-hero-flip aria-hidden>
        <Line name="role" text={ROLE} />
        <Line name="disciplines" text={DISCIPLINES} />
      </div>
    </div>
  );
}
