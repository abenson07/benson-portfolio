"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

import { isCaseStudyReady } from "@/content/is-case-study-ready";
import {
  vaultCategories,
  vaultEntries,
  type VaultCategory,
  type VaultEntry,
} from "@/content/vault";

const FOLLOW_DURATION = 0.45;
/** A year becomes current once it reaches this far from the top, just under
    the category bar. */
const ACTIVE_LINE_PX = 160;

const YEARS = [...new Set(vaultEntries.map((entry) => entry.year))].sort(
  (a, b) => b - a,
);

function RowBody({ entry }: { entry: VaultEntry }) {
  return (
    <>
      <span className="vp-row__thumb">
        <Image src={entry.image} alt="" fill sizes="96px" />
      </span>
      <span className="vp-row__main">
        <span className="vp-row__meta">
          {entry.year} · {entry.company}
        </span>
        <span className="vp-row__title">{entry.title}</span>
      </span>
      <span className="vp-row__description">{entry.description}</span>
      <span className="vp-row__tags">{entry.categories.join(", ")}</span>
    </>
  );
}

export function VaultIndex() {
  const [category, setCategory] = useState<VaultCategory | null>(null);
  const [activeYear, setActiveYear] = useState(YEARS[0]);
  const [preview, setPreview] = useState<string | null>(null);
  /** Keeps the last image up while the preview fades out. */
  const [lastPreview, setLastPreview] = useState<string | null>(null);
  const [seen, setSeen] = useState<string[]>([]);
  const rootRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  const groups = useMemo(
    () =>
      YEARS.map((year) => ({
        year,
        entries: vaultEntries.filter(
          (entry) =>
            entry.year === year &&
            (!category || entry.categories.includes(category)),
        ),
      })).filter((group) => group.entries.length > 0),
    [category],
  );

  useEffect(() => {
    const root = rootRef.current;
    const scroller = root?.closest<HTMLElement>(".page-wrapper");
    if (!root || !scroller) return;

    const update = () => {
      const line = ACTIVE_LINE_PX;
      let current: number | null = null;
      for (const group of root.querySelectorAll<HTMLElement>("[data-year]")) {
        if (current === null || group.getBoundingClientRect().top <= line) {
          current = Number(group.dataset.year);
        }
      }
      if (current !== null) setActiveYear(current);
      // The rows have moved under the cursor, so the preview is stale.
      setPreview(null);
    };

    update();
    scroller.addEventListener("scroll", update, { passive: true });
    return () => scroller.removeEventListener("scroll", update);
  }, [groups]);

  const showPreview = (entry: VaultEntry, row: HTMLElement) => {
    const card = previewRef.current;
    const list = card?.parentElement;
    if (!card || !list) return;

    const rowRect = row.getBoundingClientRect();
    const y =
      rowRect.top +
      rowRect.height / 2 -
      list.getBoundingClientRect().top -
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
      images.includes(entry.image) ? images : [...images, entry.image],
    );
    setPreview(entry.image);
    setLastPreview(entry.image);
  };

  const pick = (next: VaultCategory | null) => {
    setCategory(next);
    setPreview(null);
    // Filtering from far down the list brings you back to its top.
    const root = rootRef.current;
    if (root && root.getBoundingClientRect().top < 0) {
      root.scrollIntoView();
    }
  };

  const jumpTo = (year: number) => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    rootRef.current
      ?.querySelector(`[data-year="${year}"]`)
      ?.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
  };

  const activeIndex = YEARS.indexOf(activeYear);

  return (
    <section ref={rootRef} className="vp-index" data-footer-reset>
      <div className="vp-filters" role="group" aria-label="Filter by category">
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

      <div className="vp-body">
        <nav className="vp-timeline" aria-label="Jump to year">
          <ol>
            {YEARS.map((year, index) => {
              const empty = !groups.some((group) => group.year === year);
              return (
                <li
                  key={year}
                  style={{
                    opacity: Math.max(
                      1 - Math.abs(index - activeIndex) * 0.16,
                      0.25,
                    ),
                  }}
                >
                  <button
                    type="button"
                    disabled={empty}
                    aria-current={year === activeYear ? "true" : undefined}
                    onClick={() => jumpTo(year)}
                  >
                    {year}
                  </button>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="vp-list" onPointerLeave={() => setPreview(null)}>
          <div
            ref={previewRef}
            className="vp-preview"
            data-visible={preview !== null}
            aria-hidden
          >
            {seen.map((src) => (
              <Image
                key={src}
                src={src}
                alt=""
                fill
                sizes="300px"
                data-active={src === lastPreview}
              />
            ))}
          </div>

          {groups.map((group) => (
            <div key={group.year} className="vp-year" data-year={group.year}>
              <h2 className="vp-year__label">{group.year}</h2>
              <ul>
                {group.entries.map((entry) => {
                  const linked = entry.slug && isCaseStudyReady(entry.slug);
                  const hover = (event: React.PointerEvent<HTMLElement>) => {
                    if (event.pointerType === "mouse") {
                      showPreview(entry, event.currentTarget);
                    }
                  };
                  return (
                    <li key={entry.title}>
                      {linked ? (
                        <Link
                          href={`/work/${entry.slug}`}
                          scroll={false}
                          className="vp-row vp-row--link"
                          onPointerEnter={hover}
                          onPointerMove={preview ? undefined : hover}
                          onFocus={(event) =>
                            showPreview(entry, event.currentTarget)
                          }
                          onBlur={() => setPreview(null)}
                        >
                          <RowBody entry={entry} />
                        </Link>
                      ) : (
                        <div
                          className="vp-row"
                          onPointerEnter={hover}
                          onPointerMove={preview ? undefined : hover}
                        >
                          <RowBody entry={entry} />
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
