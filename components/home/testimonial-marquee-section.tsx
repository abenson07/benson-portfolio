import { Geist } from "next/font/google";
import Image from "next/image";
import type { CSSProperties } from "react";

import { testimonials } from "@/content/testimonials";

import "@/app/home/testimonial-marquee.css";

// The small, plain type from the reference; the repo has no text grotesk.
const sans = Geist({ subsets: ["latin"] });

/** Placeholder crops: swap `photo` here as new photography arrives. */
const PHOTOS: Record<string, string> = {
  "mary-carnes": "/testimonials/mary-large.webp",
  "nitar-lohaphasian": "/testimonials/nitar-cutout.webp",
  "nate-olson": "/testimonials/nate-large.webp",
  "alison-stark": "/testimonials/alison-large.webp",
  "winnie-liu": "/testimonials/winnie-large.webp",
};

type Shape = "landscape" | "portrait";

/**
 * One lap of the strip. Items alternate between the top and bottom rows, so an
 * even count keeps the rhythm across the seam; everyone appears twice, in the
 * other shape the second time.
 */
const LAP: { id: string; shape: Shape; gap: number; tone: string }[] = [
  { id: "winnie-liu", shape: "landscape", gap: 2, tone: "#b9ae9c" },
  { id: "nate-olson", shape: "portrait", gap: 5, tone: "#c9c6bf" },
  { id: "mary-carnes", shape: "landscape", gap: 9, tone: "#8d9184" },
  { id: "alison-stark", shape: "portrait", gap: 3, tone: "#d8cfc0" },
  { id: "nitar-lohaphasian", shape: "landscape", gap: 7, tone: "#a7adb0" },
  { id: "winnie-liu", shape: "portrait", gap: 4, tone: "#cbbba8" },
  { id: "nate-olson", shape: "landscape", gap: 8, tone: "#7f8a8c" },
  { id: "mary-carnes", shape: "portrait", gap: 2, tone: "#c2b8a6" },
  { id: "alison-stark", shape: "landscape", gap: 6, tone: "#9a8f83" },
  { id: "nitar-lohaphasian", shape: "portrait", gap: 4, tone: "#d3cdc4" },
];

function Lap({ copy }: { copy?: boolean }) {
  return (
    <ul className="testimonial-marquee__lap" aria-hidden={copy}>
      {LAP.map(({ id, shape, gap, tone }, index) => {
        const person = testimonials.find((entry) => entry.id === id);
        if (!person) return null;

        const [, role, year] = person.title.match(/^(.*?)\s*(\d{4})?$/) ?? [];
        // Screen readers should hear each person once.
        const repeat = LAP.findIndex((entry) => entry.id === id) !== index;

        return (
          <li
            key={`${id}-${shape}`}
            className={`testimonial-marquee__item testimonial-marquee__item--${shape} testimonial-marquee__item--${index % 2 ? "low" : "high"}`}
            style={{ "--gap": `${gap}vw` } as CSSProperties}
            aria-hidden={repeat || undefined}
          >
            <figure>
              <div
                className="testimonial-marquee__photo"
                style={{ backgroundColor: tone }}
              >
                <Image
                  src={PHOTOS[id]}
                  alt={copy || repeat ? "" : person.name}
                  fill
                  sizes="(max-width: 768px) 80vw, 25vw"
                />
              </div>
              <figcaption>
                <blockquote>
                  “{person.quote.charAt(0).toUpperCase() + person.quote.slice(1)}”
                </blockquote>
                <p className="testimonial-marquee__name">{person.name}</p>
                <p className="testimonial-marquee__role">
                  <strong>{role}</strong>
                  {year ? ` – ${year}` : null}
                </p>
              </figcaption>
            </figure>
          </li>
        );
      })}
    </ul>
  );
}

export function TestimonialMarqueeSection() {
  return (
    <section
      className={`testimonial-marquee ${sans.className}`}
      aria-label="Testimonials"
      data-footer-reset
    >
      {/* Two identical laps; sliding by exactly one makes the loop seamless. */}
      <div className="testimonial-marquee__track">
        <Lap />
        <Lap copy />
      </div>
    </section>
  );
}
