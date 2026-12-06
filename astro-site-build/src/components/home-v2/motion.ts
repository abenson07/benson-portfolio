/**
 * Motion for the 2026 homepage. Everything after the hero intro is tied to
 * scroll (scrubbed), so it plays backwards as well as forwards.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/* ---- Tunables ------------------------------------------------------ */
const INTRO_DURATION = 1.4;
const INTRO_STAGGER = 0.12;
const SWAP_DURATION = 0.45;
/** Hero content drifts right while the page tears over it (parallax). */
const HERO_PARALLAX = 0.28;
/** Spread items start revealing when their left edge is this far across. */
const REVEAL_AT = 0.92;
/** Length of a spread item's reveal, in viewport widths of scroll. */
const REVEAL_LENGTH = 0.28;
/** Scroll per testimonial, in viewport heights. */
const QUOTE_SPAN = 0.5;
/** Marquee drift in px per second, and how much scroll speed adds. */
const MARQUEE_SPEED = 40;
const MARQUEE_BOOST = 0.9;

const HIDDEN = { opacity: 0, filter: "blur(16px)", scale: 0.96 };
const SHOWN = { opacity: 1, filter: "blur(0px)", scale: 1 };

const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
// Must mirror the stacked breakpoint in home-v2.css.
const stackedQuery = "(max-width: 47.99em), (orientation: portrait) and (max-width: 64em)";
const desktopQuery = "(min-width: 48em) and (orientation: landscape), (min-width: 64.01em)";

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  root.querySelector<T & Element>(sel) as T;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll(sel)) as T[];

/* ---- Smooth scroll ------------------------------------------------- */
const lenis = reduced ? null : new Lenis({ lerp: 0.1 });
if (lenis) {
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

/* ---- Newspaper-justified lines ------------------------------------- */
const fitLines = () => {
  for (const box of $$("[data-fit]")) {
    const lines = $$<HTMLElement>(":scope > span", box);
    const width = box.clientWidth;
    // data-fit="first": size every line by the first one, ragged right.
    if (box.dataset.fit === "first") {
      box.style.fontSize = "";
      const base = parseFloat(getComputedStyle(box).fontSize);
      const natural = lines[0]?.getBoundingClientRect().width;
      if (natural) box.style.fontSize = `${(base * width) / natural}px`;
      continue;
    }
    for (const line of lines) {
      line.style.fontSize = "";
      const base = parseFloat(getComputedStyle(line).fontSize);
      const natural = line.getBoundingClientRect().width;
      if (natural > 0) line.style.fontSize = `${(base * width) / natural}px`;
    }
  }
};

/* ---- Wait for type and the hero images ----------------------------- */
const ready = () => {
  const images = $$<HTMLImageElement>("[data-hero] img").map((img) =>
    img.complete ? Promise.resolve() : new Promise((r) => (img.onload = img.onerror = r)),
  );
  return Promise.all([document.fonts?.ready, ...images]);
};

/* ---- Hero intro ---------------------------------------------------- */
const intro = () => {
  const items = $$("[data-intro]");
  if (reduced) return gsap.set(items, SHOWN);
  gsap.fromTo(
    items,
    { ...HIDDEN, filter: "blur(24px)", scale: 1.06 },
    {
      ...SHOWN,
      duration: INTRO_DURATION,
      ease: "power2.out",
      stagger: INTRO_STAGGER,
      clearProps: "filter,scale",
    },
  );
};

/* ---- Hero hover: swap the stacked phrase --------------------------- */
const phraseSwap = () => {
  const phrase = $("[data-phrase]");
  const from = $("[data-phrase-set='default']", phrase);
  const to = $("[data-phrase-set='alternate']", phrase);
  const swap = gsap
    .timeline({ paused: true, defaults: { duration: reduced ? 0 : SWAP_DURATION, ease: "power2.out" } })
    .to(from, { opacity: 0, filter: "blur(12px)", scale: 0.97 })
    .fromTo(to, { opacity: 0, filter: "blur(12px)", scale: 1.03 }, SHOWN, "<0.08");

  const on = () => {
    swap.play();
    from.setAttribute("aria-hidden", "true");
    to.removeAttribute("aria-hidden");
  };
  const off = () => {
    swap.reverse();
    to.setAttribute("aria-hidden", "true");
    from.removeAttribute("aria-hidden");
  };
  phrase.addEventListener("pointerenter", (e) => e.pointerType === "mouse" && on());
  phrase.addEventListener("pointerleave", (e) => e.pointerType === "mouse" && off());
  phrase.addEventListener("focus", on);
  phrase.addEventListener("blur", off);
  // Touch: tap to flip.
  phrase.addEventListener("pointerup", (e) => {
    if (e.pointerType === "mouse") return;
    swap.reversed() || swap.progress() === 0 ? on() : off();
  });
};

/* ---- Desktop stage: tear, spreads, testimonials --------------------- */
const buildStage = () => {
  const stage = $("[data-stage]");
  const track = $("[data-track]", stage);
  const heroInner = $("[data-hero-inner]", stage);
  const canvas = $("[data-canvas]", stage);
  const praise = $("[data-praise]", stage);
  const paper = $("[data-praise-paper]", stage);
  const quotes = $$("[data-quote]", stage);
  const reveals = $$("[data-reveal]", canvas);

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const sideways = canvas.offsetWidth; // hero panel + canvas − one viewport
  const quoteSpan = vh * QUOTE_SPAN;

  // Where each spread item sits along the track, measured before any tweens.
  const canvasLeft = canvas.getBoundingClientRect().left;
  const offsets = reveals.map((el) => el.getBoundingClientRect().left - canvasLeft);

  // The torn paper overhangs the hero; keep it hidden until the tear starts.
  const tear = $("[data-tear]", canvas);

  const tl = gsap.timeline({ defaults: { ease: "none" } });

  // 1. Tear + sideways scroll. One unit of timeline = one pixel of scroll.
  tl.to(track, { x: -sideways, duration: sideways }, 0);
  tl.fromTo(tear, { opacity: 0 }, { opacity: 1, duration: vw * 0.04 }, 0);
  tl.to(heroInner, { x: vw * HERO_PARALLAX, duration: vw }, 0);

  // 2. Spread items blur in as they come on screen.
  reveals.forEach((el, i) => {
    const at = Math.max(0, vw + offsets[i] - vw * REVEAL_AT);
    tl.fromTo(el, HIDDEN, { ...SHOWN, duration: vw * REVEAL_LENGTH, ease: "power2.out" }, at);
  });

  // 3. Fade over to the testimonials: spreads blur back into the paper.
  const praiseAt = sideways;
  tl.set(praise, { visibility: "visible" }, praiseAt);
  tl.to(track, { filter: "blur(10px)", opacity: 0.15, duration: quoteSpan, ease: "power2.inOut" }, praiseAt);
  tl.fromTo(paper, { opacity: 0 }, { opacity: 1, duration: quoteSpan, ease: "power2.inOut" }, praiseAt);

  const parts = quotes.map((q) => $$("[data-quote-part]", q));
  gsap.set(parts.flat(), HIDDEN);

  const quoteIn = (i: number, at: number, length: number) =>
    tl.to(parts[i], { ...SHOWN, duration: length * 0.6, stagger: length * 0.08, ease: "power2.out" }, at);
  const quoteOut = (i: number, at: number, length: number) =>
    tl.to(parts[i], { ...HIDDEN, scale: 1.02, duration: length * 0.5, stagger: length * 0.04, ease: "power2.in" }, at);

  quoteIn(0, praiseAt + quoteSpan * 0.3, quoteSpan * 0.7);
  for (let i = 1; i < quotes.length; i++) {
    const at = praiseAt + quoteSpan * i;
    quoteOut(i - 1, at, quoteSpan * 0.5);
    quoteIn(i, at + quoteSpan * 0.25, quoteSpan * 0.6);
  }

  // 4. Fade the last one out to plain paper, ready for the experience.
  const outAt = praiseAt + quoteSpan * quotes.length;
  quoteOut(quotes.length - 1, outAt, quoteSpan * 0.6);
  tl.to(track, { opacity: 0, duration: quoteSpan * 0.4 }, outAt);
  tl.to(paper, { opacity: 0, duration: quoteSpan * 0.6, ease: "power2.inOut" }, outAt + quoteSpan * 0.2);
  tl.set({}, {}, outAt + quoteSpan);

  const total = tl.duration();
  const active = (time: number) => {
    const i = Math.floor((time - praiseAt) / quoteSpan);
    quotes.forEach((q, n) => q.classList.toggle("is-active", n === i));
  };

  ScrollTrigger.create({
    trigger: stage,
    start: "top top",
    end: `+=${total}`,
    pin: true,
    scrub: true,
    animation: tl,
    onUpdate: () => active(tl.time()),
  });

  return () => {
    tl.kill();
    gsap.set([track, tear, heroInner, paper, praise, ...reveals, ...parts.flat()], { clearProps: "all" });
  };
};

/* ---- Phones: plain scroll-in reveals ------------------------------- */
const buildStacked = () => {
  const items = $$("[data-reveal], [data-quote-part]");
  const tweens = items.map((el) =>
    gsap.fromTo(el, HIDDEN, {
      ...SHOWN,
      ease: "none",
      scrollTrigger: { trigger: el, start: "top bottom", end: "top 80%", scrub: true },
    }),
  );
  return () => {
    tweens.forEach((t) => {
      t.scrollTrigger?.kill();
      t.kill();
    });
    gsap.set(items, { clearProps: "all" });
  };
};

/* ---- Experience: rows slide up, header swaps, curious fades in ------- */
const buildExperience = () => {
  const head = $("[data-xp-head]");
  const a = $("[data-xp-title='a']");
  const b = $("[data-xp-title='b']");

  // Swap the header as it crosses the middle of the screen, scrubbed.
  gsap
    .timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: head, start: "center 58%", end: "center 42%", scrub: true },
    })
    .to(a, { opacity: 0, filter: "blur(12px)", scale: 0.97, duration: 1 })
    .fromTo(b, { opacity: 0, filter: "blur(12px)", scale: 1.03 }, { ...SHOWN, duration: 1 }, 0.35);

  for (const row of $$("[data-row]")) {
    gsap.fromTo(
      row,
      { y: 80, opacity: 0, filter: "blur(12px)" },
      {
        y: 0,
        opacity: 1,
        filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: row, start: "top bottom", end: "top 70%", scrub: true },
      },
    );
  }

  gsap.fromTo(
    "[data-curious]",
    { y: 60, ...HIDDEN },
    {
      y: 0,
      ...SHOWN,
      ease: "none",
      scrollTrigger: { trigger: "[data-curious]", start: "top 95%", end: "top 65%", scrub: true },
    },
  );
};

/* ---- Marquees: always running, scroll adds speed --------------------- */
const marquees = () => {
  const rows = $$("[data-row]").map((row) => ({
    track: $("[data-row-track]", row),
    dir: Number(row.dataset.dir) || 1,
    x: 0,
    width: 0,
  }));
  const measure = () => rows.forEach((r) => (r.width = r.track.scrollWidth / 2));
  measure();
  window.addEventListener("resize", measure);
  if (reduced) return;

  gsap.ticker.add((_, delta) => {
    const boost = Math.abs(lenis?.velocity ?? 0) * MARQUEE_BOOST;
    const step = ((MARQUEE_SPEED + boost * 60) * delta) / 1000;
    for (const r of rows) {
      if (!r.width) continue;
      r.x = (((r.x + r.dir * step) % r.width) + r.width) % r.width;
      // Rightward rows start one set to the left so the loop has content.
      r.track.style.transform = `translate3d(${-r.width + r.x}px,0,0)`;
    }
  });
};

/* ---- Boot ---------------------------------------------------------- */
const boot = async () => {
  gsap.set("[data-intro]", { opacity: 0 });
  await ready();
  fitLines();
  intro();
  phraseSwap();
  marquees();

  const mm = gsap.matchMedia();
  mm.add({ desktop: desktopQuery, stacked: stackedQuery }, (ctx) => {
    if (!ctx.conditions?.desktop) return buildStacked();
    let dispose = buildStage();
    let timer = 0;
    const rebuild = () => {
      clearTimeout(timer);
      timer = window.setTimeout(() => {
        dispose();
        fitLines();
        dispose = buildStage();
        ScrollTrigger.sort();
        ScrollTrigger.refresh();
      }, 200);
    };
    window.addEventListener("resize", rebuild);
    return () => {
      window.removeEventListener("resize", rebuild);
      dispose();
    };
  });
  // Created after the pinned stage so their start points include its scroll.
  buildExperience();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
};

boot();
