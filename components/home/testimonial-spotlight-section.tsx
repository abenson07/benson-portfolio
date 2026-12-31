"use client";

import { Geist_Mono } from "next/font/google";
import Image from "next/image";
import { useEffect, useRef } from "react";

import { testimonials, type Testimonial } from "@/content/testimonials";
import { useTestimonialSpotlight } from "@/lib/motion/use-testimonial-spotlight";
import { splitEmphasis } from "@/lib/split-emphasis";

import { useCustomCursorController } from "./custom-cursor";

import "@/app/home/testimonial-spotlight.css";

// Stand-in for PP Neue Montreal Mono, which the repo does not have.
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-spotlight-mono" });

/** Full-size cutouts from Figma. Anyone missing is cut from their 440px photo. */
const LARGE_PHOTOS: Record<string, string> = {
  "winnie-liu": "/testimonials/winnie-large.webp",
  "mary-carnes": "/testimonials/mary-large.webp",
  "nate-olson": "/testimonials/nate-large.webp",
  "alison-stark": "/testimonials/alison-large.webp",
};

/** Same people as `photoSrc`, with the grey backdrop removed. */
const cutout = (photoSrc: string) => photoSrc.replace(/\.png$/, "-cutout.webp");

/** Open on the person pictured in the design. */
const slides: Testimonial[] = [...testimonials].sort(
  (a, b) => Number(b.id === "winnie-liu") - Number(a.id === "winnie-liu"),
);

function Quote({ quote, emphasis }: { quote: string; emphasis: string }) {
  // "first thought... second thought" reads as two paragraphs, as in the design.
  const paragraphs = quote.split(/(?<=\.\.\.)\s+/);

  return (
    <blockquote className="testimonial-spotlight__quote">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>
          {splitEmphasis(paragraph, emphasis).map((segment, segmentIndex) =>
            segment.text.split(/(\s+)/).map((word, wordIndex) =>
              word.trim() ? (
                <span
                  key={`${segmentIndex}-${wordIndex}`}
                  className={
                    segment.emphasized
                      ? "testimonial-spotlight__word testimonial-spotlight__word--emphasis"
                      : "testimonial-spotlight__word"
                  }
                >
                  {word}
                </span>
              ) : (
                word
              ),
            ),
          )}
        </p>
      ))}
    </blockquote>
  );
}

export function TestimonialSpotlightSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const { index, step, pointerHandlers } = useTestimonialSpotlight({
    sectionRef,
    stageRef,
    cursorRef,
    count: slides.length,
  });
  // The site's orange dot would sit on top of this section's own pill.
  const { setSuppressed } = useCustomCursorController("testimonials");
  useEffect(() => () => setSuppressed(false), [setSuppressed]);

  return (
    <section
      ref={sectionRef}
      className={`testimonial-spotlight ${mono.variable}`}
      aria-roledescription="carousel"
      aria-label="Testimonials"
      data-figma-node="3541:74851"
      data-footer-reset
    >
      <div
        ref={stageRef}
        className="testimonial-spotlight__stage"
        {...pointerHandlers}
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setSuppressed(true);
        }}
        onPointerLeave={() => {
          setSuppressed(false);
          pointerHandlers.onPointerLeave();
        }}
      >
        {slides.map((slide, slideIndex) => {
          const [, role, year] = slide.title.match(/^(.*?)\s*(\d{4})?$/) ?? [];
          const large = LARGE_PHOTOS[slide.id];

          return (
            <div
              key={slide.id}
              // The photo alternates sides from one person to the next.
            className={`testimonial-spotlight__slide testimonial-spotlight__slide--photo-${slideIndex % 2 ? "left" : "right"}`}
              aria-hidden={slideIndex !== index}
            >
              <div className="testimonial-spotlight__frame">
              <Image
                src="/testimonials/library.webp"
                alt=""
                fill
                sizes="(max-width: 768px) 100vw, 58vw"
              />
            </div>

            <div className="testimonial-spotlight__text">
                <Quote quote={slide.quote} emphasis={slide.emphasis} />
                <div className="testimonial-spotlight__meta">
                  <p className="testimonial-spotlight__name">{slide.name}</p>
                  <p className="testimonial-spotlight__role">{role}</p>
                  {year ? (
                    <p className="testimonial-spotlight__year">{year}</p>
                  ) : null}
                </div>
              </div>

              <div
                className={`testimonial-spotlight__person${large ? "" : " testimonial-spotlight__person--small"}`}
              >
                <Image
                  src={large ?? cutout(slide.photoSrc)}
                  alt={slide.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 55vw"
                />
              </div>
            </div>
          );
        })}

        <button
          type="button"
          className="testimonial-spotlight__hit testimonial-spotlight__hit--prev"
          aria-label="Previous testimonial"
          onClick={() => step(-1)}
        />
        <button
          type="button"
          className="testimonial-spotlight__hit testimonial-spotlight__hit--next"
          aria-label="Next testimonial"
          onClick={() => step(1)}
        />

        <div
          ref={cursorRef}
          className="testimonial-spotlight__cursor"
          aria-hidden="true"
        >
          ‹ {index + 1} / {slides.length} ›
        </div>
      </div>
    </section>
  );
}
