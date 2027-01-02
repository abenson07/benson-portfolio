"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

import { isCaseStudyReady } from "@/content/is-case-study-ready";
import {
  vaultCategories,
  vaultCompanies,
  vaultIntro,
  type VaultCategory,
  type VaultEntry,
} from "@/content/vault";

const FOLLOW_DURATION = 0.45;
/** A company becomes current once it reaches this far down the screen. */
const ACTIVE_LINE = 0.35;

function RowBody({ entry, linked }: { entry: VaultEntry; linked: boolean }) {
  return (
    <>
      <span className="vp-row__main">
        <span className="vp-row__title">{entry.title}</span>
        <span className="vp-row__description">{entry.description}</span>
      </span>
      {linked ? (
        <span className="vp-row__more">
          <span className="vp-row__more-label">Learn more</span>
          <span aria-hidden>→</span>
        </span>
      ) : null}
    </>
  );
}

export function VaultIndex() {
  const [category, setCategory] = useState<VaultCategory | null>(null);
  const [activeId, setActiveId] = useState(vaultCompanies[0].id);
  const [preview, setPreview] = useState<string | null>(null);
  /** Keeps the last image up while the preview fades out. */
  const [lastPreview, setLastPreview] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const bodyRef = useRef<HTMLDivElement>(null);
  const guideRef = useRef<HTMLOListElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const companies = useMemo(
    () =>
      vaultCompanies
        .map((company) => ({
          ...company,
          entries: company.entries.filter(
            (entry) => !category || entry.categories.includes(category),
          ),
        }))
        .filter((company) => company.entries.length > 0),
    [category],
  );

  useEffect(() => {
    const body = bodyRef.current;
    const scroller = body?.closest<HTMLElement>(".page-wrapper");
    if (!body || !scroller) return;

    const update = () => {
      const line = scroller.clientHeight * ACTIVE_LINE;
      let current: string | null = null;
      for (const section of body.querySelectorAll<HTMLElement>(
        "[data-company]",
      )) {
        if (current === null || section.getBoundingClientRect().top <= line) {
          current = section.dataset.company ?? null;
        }
      }
      if (current !== null) setActiveId(current);
      // The rows have moved under the cursor, so the preview is stale.
      setPreview(null);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    return () => scroller.removeEventListener("scroll", update);
  }, [companies]);

  // On phones the guide is a sideways strip; keep the current company in view.
  useEffect(() => {
    const guide = guideRef.current;
    const item = guide?.querySelector<HTMLElement>("[aria-current]");
    if (!guide || !item || guide.scrollWidth <= guide.clientWidth) return;
    const offset =
      item.getBoundingClientRect().left - guide.getBoundingClientRect().left;
    guide.scrollTo({ left: guide.scrollLeft + offset - 16 });
  }, [activeId]);

  const showPreview = (image: string | undefined, row: HTMLElement) => {
    const card = previewRef.current;
    const column = card?.parentElement;
    if (!card || !column || !image) {
      setPreview(null);
      return;
    }

    const rowRect = row.getBoundingClientRect();
    const y =
      rowRect.top +
      rowRect.height / 2 -
      column.getBoundingClientRect().top -
      card.offsetHeight / 2;
    const still =
      preview === null ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.to(card, {
      y,
      duration: still ? 0 : FOLLOW_DURATION,
      ease: "power2.out",
      overwrite: true,
    });
    setSeen((images) =>
      images.includes(image) ? images : [...images, image],
    );
    setPreview(image);
    setLastPreview(image);
  };

  const behavior = (): ScrollBehavior =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";

  const jumpTo = (id: string) => {
    bodyRef.current
      ?.querySelector(`[data-company="${id}"]`)
      ?.scrollIntoView({ behavior: behavior() });
  };

  const pick = (next: VaultCategory | null) => {
    setCategory(next);
    setPreview(null);
    // Filtering from far down the list brings you back to its top.
    const body = bodyRef.current;
    if (body && body.getBoundingClientRect().top < 0) body.scrollIntoView();
  };

  return (
    <>
      <div className="vp-hero">
        <h1 className="vp-hero__heading">
          <span className="vp-hero__eyebrow">{vaultIntro.eyebrow}</span>
          <span className="vp-hero__title">
            {vaultIntro.titleLines.map((line) => (
              <span key={line}>{line} </span>
            ))}
          </span>
        </h1>
        <nav className="vp-hero__pills" aria-label="Companies">
          {companies.map((company) => (
            <button
              key={company.id}
              type="button"
              className="vp-pill"
              onClick={() => jumpTo(company.id)}
            >
              {company.name}
            </button>
          ))}
        </nav>
      </div>

      <div ref={bodyRef} className="vp-body" data-footer-reset>
        <aside className="vp-guide">
          <nav aria-label="On this page" className="vp-guide__nav">
            <ol ref={guideRef}>
              {vaultCompanies.map((company) => (
                <li key={company.id}>
                  <button
                    type="button"
                    disabled={!companies.some(({ id }) => id === company.id)}
                    aria-current={
                      company.id === activeId ? "location" : undefined
                    }
                    onClick={() => jumpTo(company.id)}
                  >
                    <span className="vp-guide__name">{company.name}</span>
                    <span className="vp-guide__years">{company.years}</span>
                  </button>
                </li>
              ))}
            </ol>
          </nav>

          <div
            className="vp-filters"
            role="group"
            aria-label="Filter by category"
          >
            {[null, ...vaultCategories].map((item) => (
              <button
                key={item ?? "All"}
                type="button"
                className="vp-filters__item"
                aria-pressed={category === item}
                onClick={() => pick(item === category ? null : item)}
              >
                {item ?? "All"}
              </button>
            ))}
          </div>
        </aside>

        <div className="vp-list" onPointerLeave={() => setPreview(null)}>
          {companies.map((company) => (
            <section
              key={company.id}
              className="vp-company"
              data-company={company.id}
              aria-labelledby={`vp-${company.id}`}
            >
              <h2 id={`vp-${company.id}`} className="vp-company__name">
                {company.name}
              </h2>
              <p className="vp-company__meta">
                {company.years}
                {company.role ? ` • ${company.role}` : null}
              </p>
              <ul>
                {company.entries.map((entry) => {
                  const linked = Boolean(
                    entry.slug && isCaseStudyReady(entry.slug),
                  );
                  const hover = (event: React.PointerEvent<HTMLElement>) => {
                    if (event.pointerType === "mouse") {
                      showPreview(entry.image, event.currentTarget);
                    }
                  };
                  return (
                    <li key={entry.title}>
                      {linked ? (
                        <Link
                          href={`/work/${entry.slug}`}
                          scroll={false}
                          className="vp-row"
                          onPointerEnter={hover}
                          onFocus={(event) =>
                            showPreview(entry.image, event.currentTarget)
                          }
                          onBlur={() => setPreview(null)}
                        >
                          <RowBody entry={entry} linked />
                        </Link>
                      ) : (
                        <div className="vp-row" onPointerEnter={hover}>
                          <RowBody entry={entry} linked={false} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>

        <div className="vp-aside" aria-hidden>
          <div
            ref={previewRef}
            className="vp-preview"
            data-visible={preview !== null}
          >
            {seen.map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="280px"
                data-active={src === lastPreview}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
