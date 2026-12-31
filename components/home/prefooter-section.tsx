"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

import { prefooter } from "@/content/prefooter";
import { useScreenshotCycle } from "@/lib/motion/use-screenshot-cycle";

import "@/app/home/prefooter.css";

/** Back to front, so the front card paints last. */
const STACK = ["back", "middle", "front"] as const;

type ArchiveShotProps = {
  position: (typeof STACK)[number];
  /** Where this card starts in the list, so no two rest on the same image. */
  initialIndex: number;
  /** Keyboard stand-in for hover. */
  focused: boolean;
};

function ArchiveShot({ position, initialIndex, focused }: ArchiveShotProps) {
  const { screenshots } = prefooter.archive;
  const { current, advance, markLoaded, isNeeded } = useScreenshotCycle(
    screenshots,
    initialIndex,
  );

  useEffect(() => {
    if (focused) advance();
  }, [focused, advance]);

  return (
    <span
      className={`prefooter__shot prefooter__shot--${position}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse") advance();
      }}
    >
      {screenshots.map((src, index) =>
        isNeeded(index) ? (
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
}

export function PreFooterSection() {
  const { label, href } = prefooter.archive;
  const [focused, setFocused] = useState(false);

  return (
    <section className="prefooter" data-figma-node="3541:102537">
      <div className="prefooter__row">
        <Link
          href={href}
          className="prefooter__archive"
          onFocus={(event) =>
            setFocused(event.currentTarget.matches(":focus-visible"))
          }
          onBlur={() => setFocused(false)}
        >
          {STACK.map((position, depth) => (
            <ArchiveShot
              key={position}
              position={position}
              initialIndex={STACK.length - 1 - depth}
              focused={focused && position === "front"}
            />
          ))}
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
