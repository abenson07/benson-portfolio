"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";

import { MISSION_VARIANTS, type MissionVariant } from "./variants";
import { useMissionMotion } from "./use-mission-motion";
import "./mission.css";

type MissionSectionProps = {
  variant: MissionVariant;
  /** Slides in from the right over the statement. Must have an opaque background. */
  next?: ReactNode;
};

export function MissionSection({ variant, next }: MissionSectionProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const nextRef = useRef<HTMLDivElement>(null);
  const { beats, textScroll } = MISSION_VARIANTS[variant];

  useMissionMotion({ variant, rootRef, textRef, nextRef });

  return (
    <div ref={rootRef} className={`mission mission--${variant}`}>
      <section
        className="mission__stage"
        aria-label={beats.flat().join(" ")}
      >
        <div ref={textRef} className="mission__text" aria-hidden="true">
          {beats.map((lines) => (
            <h2 key={lines[0]} className="mission__beat">
              {lines.map((line) => (
                <span key={line} className="mission__line">
                  {line}
                </span>
              ))}
            </h2>
          ))}
        </div>
      </section>
      <div
        className="mission__spacer"
        style={{ "--mission-scroll": `${textScroll}vh` } as CSSProperties}
      />
      {next ? (
        <div ref={nextRef} className="mission__next">
          {next}
        </div>
      ) : null}
    </div>
  );
}
