"use client";

import Image from "next/image";
import Link from "next/link";
import {
  useCallback,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import {
  pillars,
  pillarsEyebrow,
  pillarsSkills,
} from "@/content/homepage-pillars";
import { prefersReducedMotion } from "@/lib/motion/lenis-gsap";

import {
  useCustomCursorController,
  useCustomCursorEnabled,
} from "../custom-cursor";

import "./pillars.css";

/** Scroll distance per role, in vh. Preview the other feel with ?pace=50. */
const DEFAULT_PACE = 75;
const SCRUB = 0.25;
const SWIPE_PX = 48;

export function PillarsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);

  const [active, setActive] = useState(() => pillars.map(() => 0));
  const [hover, setHover] = useState<{ group: number; dir: -1 | 1 } | null>(
    null,
  );
  const cursorEnabled = useCustomCursorEnabled();
  const { setSuppressed } = useCustomCursorController("pillars");

  const step = useCallback((group: number, dir: -1 | 1) => {
    setActive((current) =>
      current.map((index, i) => {
        const count = pillars[i].slides.length;
        return i === group ? (index + dir + count) % count : index;
      }),
    );
  }, []);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const pace = Number(new URLSearchParams(window.location.search).get("pace"));
    if (pace >= 25 && pace <= 200) {
      section.style.setProperty("--pillars-pace", String(pace));
    }

    gsap.registerPlugin(ScrollTrigger);

    const context = gsap.context(() => {
      const panels = gsap.utils.toArray<HTMLElement>(".pillars__panel");
      const roles = gsap.utils.toArray<HTMLElement>(".pillars__role");
      const timeline = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: prefersReducedMotion() ? true : SCRUB,
          invalidateOnRefresh: true,
          scroller:
            section.closest(".page-wrapper--scrolling-home") ?? undefined,
        },
      });

      // Small screens only ever show the current role.
      const compact = window.matchMedia("(max-width: 768px)").matches;

      for (let i = 0; i < pillars.length - 1; i += 1) {
        // The outgoing panel wipes up, uncovering the next one underneath.
        timeline.fromTo(
          panels[i],
          { clipPath: "inset(0% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 100% 0%)" },
          i,
        );
        timeline.to(
          roles[i],
          { y: () => -(roles[i].offsetTop + roles[i].offsetHeight), opacity: 0 },
          i,
        );
        timeline.to(
          roles[i + 1],
          { y: () => roles[0].offsetTop - roles[i + 1].offsetTop, opacity: 1 },
          i,
        );
        if (roles[i + 2] && !compact) {
          timeline.to(roles[i + 2], { opacity: 0.8 }, i);
        }
      }
    }, section);

    return () => context.revert();
  }, []);

  const scrollToGroup = (group: number) => {
    const section = sectionRef.current;
    const scroller = section?.closest<HTMLElement>(
      ".page-wrapper--scrolling-home",
    );
    if (!section || !scroller) return;

    const top =
      section.getBoundingClientRect().top -
      scroller.getBoundingClientRect().top +
      scroller.scrollTop;
    const travel = section.offsetHeight - scroller.clientHeight;
    scroller.scrollTo({
      top: top + (travel * group) / (pillars.length - 1),
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });
  };

  /** Which panel and which half is under the pointer (null over controls). */
  const hitTest = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return null;
    const panel = target.closest<HTMLElement>(".pillars__panel");
    if (!panel) return null;
    const rect = panel.getBoundingClientRect();
    const dir: -1 | 1 = event.clientX < rect.left + rect.width / 2 ? -1 : 1;
    return { group: Number(panel.dataset.group), dir };
  };

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const pill = pillRef.current;
    if (!cursorEnabled || !pill) return;
    pill.style.transform = `translate(${event.clientX}px, ${event.clientY}px) translate(-50%, -50%)`;
    const next = hitTest(event);
    setHover(next);
  };

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (swipedRef.current) {
      swipedRef.current = false;
      return;
    }
    // Touch devices swipe or use the arrows; a stray tap shouldn't flip.
    if (!cursorEnabled) return;
    const hit = hitTest(event);
    if (hit) step(hit.group, hit.dir);
  };

  const handlePointerDown = (event: PointerEvent<HTMLElement>) => {
    swipedRef.current = false;
    swipeRef.current =
      event.pointerType === "mouse"
        ? null
        : { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLElement>) => {
    const start = swipeRef.current;
    swipeRef.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < SWIPE_PX || Math.abs(dx) < Math.abs(event.clientY - start.y)) {
      return;
    }
    const panel = (event.target as HTMLElement).closest<HTMLElement>(
      ".pillars__panel",
    );
    if (!panel) return;
    swipedRef.current = true;
    step(Number(panel.dataset.group), dx < 0 ? 1 : -1);
  };

  const style = {
    "--pillars-pace": DEFAULT_PACE,
    "--pillars-count": pillars.length,
  } as CSSProperties;

  return (
    <section
      ref={sectionRef}
      className="pillars"
      style={style}
      aria-label={pillarsEyebrow}
      data-figma-node="3536:53038"
    >
      <div
        className={`pillars__stage${cursorEnabled ? " pillars__stage--fine" : ""}`}
        onMouseEnter={() => cursorEnabled && setSuppressed(true)}
        onMouseLeave={() => {
          setSuppressed(false);
          setHover(null);
        }}
        onMouseMove={handleMove}
        onClick={handleClick}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
      >
        {pillars.map((pillar, group) => (
          <div
            key={pillar.id}
            className="pillars__panel"
            data-group={group}
            style={{ zIndex: pillars.length - group }}
            role="group"
            aria-label={`${pillar.name} case studies`}
            onKeyDown={(event) => {
              if (event.key === "ArrowLeft") step(group, -1);
              if (event.key === "ArrowRight") step(group, 1);
            }}
            onFocus={(event) => {
              if (event.target.matches(":focus-visible")) scrollToGroup(group);
            }}
          >
            {pillar.slides.map((slide, index) => (
              <div
                key={`${slide.href}-${slide.image}`}
                className={`pillars__slide${index === active[group] ? " is-active" : ""}`}
              >
                <Image
                  className="pillars__image"
                  src={slide.image}
                  alt=""
                  fill
                  sizes="100vw"
                  draggable={false}
                />
                <div className="pillars__content">
                  <h3 className="pillars__title">{slide.title}</h3>
                  <p className="pillars__blurb">{slide.blurb}</p>
                  {/* A client-side link, so the case study comes up as a bottom sheet. */}
                  <Link
                    className="pillars__button pillars__button--learn"
                    href={slide.href}
                    scroll={false}
                  >
                    <span>Learn More</span>
                    <span aria-hidden>&gt;</span>
                  </Link>
                </div>
              </div>
            ))}

            <div className="pillars__arrows">
              <button type="button" aria-label="Previous case study" onClick={() => step(group, -1)}>
                &lt;
              </button>
              <span aria-live="polite">
                {active[group] + 1} / {pillar.slides.length}
              </span>
              <button type="button" aria-label="Next case study" onClick={() => step(group, 1)}>
                &gt;
              </button>
            </div>
          </div>
        ))}

        <div className="pillars__sidebar">
          <p className="pillars__eyebrow">{pillarsEyebrow}</p>
          {pillars.map((pillar, group) => (
            <h2 key={pillar.id} className={`pillars__role pillars__role--${group}`}>
              <button type="button" onClick={() => scrollToGroup(group)}>
                {pillar.name}
              </button>
            </h2>
          ))}
          <a className="pillars__button pillars__button--skills" href={pillarsSkills.href}>
            <span>{pillarsSkills.label}</span>
            <span aria-hidden className="pillars__chevron">&gt;</span>
          </a>
        </div>

        <div
          ref={pillRef}
          className={`pillars__pill${hover ? " is-visible" : ""}`}
          aria-hidden
        >
          {hover ? (
            <>
              {hover.dir < 0 ? <span>&lt;</span> : null}
              <span>
                {active[hover.group] + 1} / {pillars[hover.group].slides.length}
              </span>
              {hover.dir > 0 ? <span>&gt;</span> : null}
            </>
          ) : null}
        </div>
      </div>
    </section>
  );
}
