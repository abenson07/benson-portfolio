"use client";

import Image from "next/image";
import Link from "next/link";

import { prefooter } from "@/content/prefooter";
import { useScreenshotCycle } from "@/lib/motion/use-screenshot-cycle";

import "@/app/home/prefooter.css";

/** Back to front, so the front card paints last. */
const STACK = ["back", "middle", "front"] as const;

export function PreFooterSection() {
  const { screenshots, label, href } = prefooter.archive;
  const { step, armed, start, stop, markLoaded } =
    useScreenshotCycle(screenshots);

  return (
    <section className="prefooter" data-figma-node="3541:102537">
      <div className="prefooter__row">
        <Link
          href={href}
          className="prefooter__archive"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") start();
          }}
          onPointerLeave={stop}
          onFocus={start}
          onBlur={stop}
        >
          {STACK.map((position, depth) => {
            // Each card sits a different distance along the list.
            const offset = STACK.length - 1 - depth;
            const current = (step + offset) % screenshots.length;

            return (
              <span
                key={position}
                className={`prefooter__shot prefooter__shot--${position}`}
              >
                {screenshots.map((src, index) =>
                  // Only the resting frame loads until someone shows interest.
                  armed || index === offset ? (
                    <Image
                      key={src}
                      src={src}
                      alt=""
                      fill
                      sizes="(max-width: 768px) 90vw, 30vw"
                      className="prefooter__image"
                      data-active={index === current}
                      onLoad={() => markLoaded(src)}
                    />
                  ) : null,
                )}
              </span>
            );
          })}
          <span className="prefooter__label prefooter__label--archive">
            {label}
          </span>
        </Link>

        {prefooter.contact.map((item) => (
          <Link key={item.href} href={item.href} className="prefooter__card">
            <span className="prefooter__label">{item.label}</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
