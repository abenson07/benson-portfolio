"use client";

import gsap from "gsap";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

import { transitionQuotes } from "@/content/transition-quotes";
import { DEFAULT_VARIANT, TRANSITION_VARIANTS } from "./variants";

import "./page-transition.css";

const STORAGE_KEY = "page-transition";
/** Never leave the screen black if a route is slow or fails. */
const ROUTE_TIMEOUT_MS = 4000;

const HIDDEN_ABOVE = "inset(0% 0% 100% 0%)";
const COVERING = "inset(0% 0% 0% 0%)";
const GONE_BELOW = "inset(100% 0% 0% 0%)";

type Run = {
  target: string;
  from: string;
  held: boolean;
  arrived: boolean;
  revealing: boolean;
};

/** Where a link click should go, or null to leave it to the browser and Next. */
function destinationOf(event: MouseEvent): URL | null {
  if (event.defaultPrevented || event.button !== 0) return null;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return null;

  const link = (event.target as Element | null)?.closest?.("a[href]");
  if (!(link instanceof HTMLAnchorElement)) return null;
  if (link.hasAttribute("download") || (link.target && link.target !== "_self")) {
    return null;
  }

  const url = new URL(link.href);
  if (url.origin !== window.location.origin) return null;
  if (url.pathname === window.location.pathname) return null;
  // Files in /public, and anything that opens as a sheet with its own motion:
  // case studies anywhere, short stories from the homepage.
  if (/\.[a-z0-9]+$/i.test(url.pathname)) return null;
  if (/^\/work\/(?!template(\/|$))[^/]+/.test(url.pathname)) return null;
  if (window.location.pathname === "/" && url.pathname.startsWith("/stories/")) {
    return null;
  }
  return url;
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();

  const panelRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const quoteRef = useRef<HTMLParagraphElement>(null);
  const creditRef = useRef<HTMLParagraphElement>(null);

  const variantRef = useRef<number>(DEFAULT_VARIANT);
  const runRef = useRef<Run | null>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const timersRef = useRef<number[]>([]);
  const bagRef = useRef<number[]>([]);
  const lastQuoteRef = useRef(-1);

  const [variant, setVariant] = useState<number>(DEFAULT_VARIANT);
  const [pickerOpen, setPickerOpen] = useState(false);

  /** Every quote shows once before any repeats, and never twice in a row. */
  const showNextQuote = useCallback(() => {
    if (bagRef.current.length === 0) {
      bagRef.current = gsap.utils.shuffle(transitionQuotes.map((_, i) => i));
      if (bagRef.current.at(-1) === lastQuoteRef.current) bagRef.current.reverse();
    }
    const index = bagRef.current.pop()!;
    lastQuoteRef.current = index;
    const { quote, name, title } = transitionQuotes[index];
    quoteRef.current!.textContent = `“${quote}”`;
    creditRef.current!.textContent = `${name}, ${title}`;
  }, []);

  const clearTimers = () => {
    timersRef.current.forEach(window.clearTimeout);
    timersRef.current = [];
  };

  const reveal = useCallback(() => {
    const run = runRef.current;
    const panel = panelRef.current;
    if (!run || !panel || run.revealing || !run.held || !run.arrived) return;
    run.revealing = true;
    clearTimers();

    const timing = TRANSITION_VARIANTS[variantRef.current];
    timelineRef.current = gsap
      .timeline({
        onComplete: () => {
          panel.classList.remove("is-active");
          runRef.current = null;
        },
      })
      .to(panel, { clipPath: GONE_BELOW, duration: timing.reveal, ease: timing.revealEase }, 0)
      .to(contentRef.current, { opacity: 0, duration: timing.reveal * 0.7, ease: "power1.in" }, 0);
  }, []);

  /** `url` is null when previewing from the picker, which changes no page. */
  const play = useCallback(
    (url: URL | null) => {
      const panel = panelRef.current;
      if (!panel || runRef.current) return;

      const timing = TRANSITION_VARIANTS[variantRef.current];
      const run: Run = {
        target: url ? url.pathname + url.search + url.hash : "",
        from: window.location.pathname,
        held: false,
        arrived: url === null,
        revealing: false,
      };
      runRef.current = run;
      showNextQuote();
      if (url) router.prefetch(run.target);

      panel.classList.add("is-active");
      timelineRef.current = gsap
        .timeline({
          onComplete: () => {
            if (url) router.push(run.target);
            timersRef.current.push(
              window.setTimeout(() => {
                run.held = true;
                reveal();
              }, timing.hold * 1000),
              window.setTimeout(() => {
                run.held = run.arrived = true;
                reveal();
              }, ROUTE_TIMEOUT_MS),
            );
          },
        })
        .fromTo(
          panel,
          { clipPath: HIDDEN_ABOVE },
          { clipPath: COVERING, duration: timing.cover, ease: timing.coverEase },
          0,
        )
        .fromTo(
          contentRef.current,
          { opacity: 0 },
          { opacity: 1, duration: timing.cover * (1.4 - timing.fadeAt), ease: "power1.out" },
          timing.cover * timing.fadeAt,
        );
    },
    [reveal, router, showNextQuote],
  );

  // The new route has rendered: reveal once the hold is over too.
  useEffect(() => {
    const run = runRef.current;
    if (!run || pathname === run.from) return;
    run.arrived = true;
    reveal();
  }, [pathname, reveal]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const url = destinationOf(event);
      if (!url) return;
      // Next's <Link> stands down once the default is prevented.
      event.preventDefault();
      play(url);
    };
    // Back and forward get no transition, and cut short one in progress.
    const onPopState = () => {
      timelineRef.current?.kill();
      clearTimers();
      panelRef.current?.classList.remove("is-active");
      runRef.current = null;
    };

    window.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPopState);
    return () => {
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPopState);
    };
  }, [play]);

  // ?transition=1..6 opens the picker and remembers the choice for this tab.
  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("transition");
    const stored = window.sessionStorage.getItem(STORAGE_KEY);
    const choice = Number(param ?? stored) - 1;
    if (!TRANSITION_VARIANTS[choice]) return;
    window.sessionStorage.setItem(STORAGE_KEY, String(choice + 1));
    variantRef.current = choice;
    const frame = window.requestAnimationFrame(() => {
      setVariant(choice);
      setPickerOpen(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const choose = (index: number) => {
    if (runRef.current) return;
    variantRef.current = index;
    setVariant(index);
    window.sessionStorage.setItem(STORAGE_KEY, String(index + 1));
    play(null);
  };

  /** A click on the black skips ahead. */
  const skip = () => {
    const timeline = timelineRef.current;
    const run = runRef.current;
    if (!timeline || !run) return;
    if (run.revealing) {
      timeline.progress(1);
      return;
    }
    if (timeline.progress() < 1) timeline.progress(1);
    run.held = true;
    reveal();
  };

  return (
    <>
      <div ref={panelRef} className="page-transition" onClick={skip} aria-hidden>
        <div ref={contentRef} className="page-transition__content">
          <p ref={quoteRef} className="page-transition__quote" />
          <p ref={creditRef} className="page-transition__credit" />
        </div>
      </div>
      {pickerOpen ? (
        <div className="page-transition-picker" role="group" aria-label="Transition version">
          {TRANSITION_VARIANTS.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={index === variant}
              onClick={() => choose(index)}
            >
              {index + 1} {item.name}
            </button>
          ))}
        </div>
      ) : null}
    </>
  );
}
