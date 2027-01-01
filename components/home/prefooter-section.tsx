"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import { prefooter } from "@/content/prefooter";
import { useScreenshotCycle } from "@/lib/motion/use-screenshot-cycle";

import "@/app/home/prefooter.css";

/** Back to front, so the front card paints last. */
const STACK = ["back", "middle", "front"] as const;
const FRONT = STACK.length - 1;
/** Screenshot each card rests on at load, in STACK order. */
const INITIAL = [2, 1, 0] as const;

export function PreFooterSection() {
  const { screenshots, label, href } = prefooter.archive;
  const { shown, advance, markLoaded, isNeeded } = useScreenshotCycle(
    screenshots,
    INITIAL,
  );
  const [spread, setSpread] = useState(false);
  const hoveredRef = useRef<number | null>(null);

  return (
    <section className="prefooter" data-figma-node="3541:102537">
      <div
        className={`prefooter__row${spread ? " prefooter__row--spread" : ""}`}
      >
        <Link
          href={href}
          className="prefooter__archive"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") setSpread(true);
          }}
          // Follows real mouse movement, so a card sliding under a still
          // cursor during the spread doesn't swap its image.
          onPointerMove={(event) => {
            if (event.pointerType !== "mouse") return;
            const card = (event.target as Element).closest("[data-slot]");
            const slot = card ? Number(card.getAttribute("data-slot")) : null;
            if (slot === hoveredRef.current) return;
            hoveredRef.current = slot;
            if (slot !== null) advance(slot);
          }}
          onPointerLeave={() => {
            hoveredRef.current = null;
            setSpread(false);
          }}
          onFocus={(event) => {
            if (!event.currentTarget.matches(":focus-visible")) return;
            setSpread(true);
            advance(FRONT);
          }}
          onBlur={() => setSpread(false)}
        >
          {STACK.map((position, slot) => (
            <span
              key={position}
              data-slot={slot}
              className={`prefooter__shot prefooter__shot--${position}`}
            >
              {screenshots.map((src, index) =>
                isNeeded(slot, index) ? (
                  <Image
                    key={src}
                    src={src}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 90vw, 30vw"
                    className="prefooter__image"
                    data-active={index === shown[slot]}
                    onLoad={() => markLoaded(slot, src)}
                  />
                ) : null,
              )}
              {slot === FRONT ? (
                <span className="prefooter__label prefooter__label--archive">
                  {label}
                </span>
              ) : null}
            </span>
          ))}
        </Link>

        {prefooter.contact.map((item) => (
          <Link key={item.href} href={item.href} className="prefooter__card">
            <span className="prefooter__label">
              {"eyebrow" in item ? (
                <span className="prefooter__eyebrow">{item.eyebrow} </span>
              ) : null}
              {item.label}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
