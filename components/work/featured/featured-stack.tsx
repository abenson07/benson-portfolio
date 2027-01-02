"use client";

import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";

import { featuredWork, type FeaturedWorkItem } from "@/content/featured-work";
import { isCaseStudyReady } from "@/content/is-case-study-ready";

import { useFeaturedStack } from "./use-featured-stack";

function FeaturedLinks({ item }: { item: FeaturedWorkItem }) {
  if (!isCaseStudyReady(item.slug)) {
    return <p className="featured-card__links">Case study coming soon</p>;
  }

  const href = `/work/${item.slug}`;

  return (
    <p className="featured-card__links">
      {/* Soft navigation is intercepted and opens the project modal. */}
      <Link href={href} scroll={false}>
        View project details
      </Link>
      {/* A hard navigation loads the full case study page. */}
      <a href={href}>View case study</a>
    </p>
  );
}

/** The phone layout's single row: what the project was, and one way in. */
function FeaturedSummary({ item }: { item: FeaturedWorkItem }) {
  return (
    <div className="featured-card__summary">
      <ul className="featured-card__tags">
        {item.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
      {isCaseStudyReady(item.slug) ? (
        <Link href={`/work/${item.slug}`} scroll={false}>
          View project
        </Link>
      ) : (
        <span>Coming soon</span>
      )}
    </div>
  );
}

export function FeaturedStack() {
  const rootRef = useFeaturedStack();

  return (
    <div ref={rootRef} className="featured">
      {featuredWork.map((item, index) => (
        <Fragment key={item.slug}>
          <article className="featured-card" data-featured-card>
            <div className="featured-card__stage">
              <div className="featured-card__marks" aria-hidden />
              <div className="featured-card__text">
                <h2 className="featured-card__title">
                  <span data-featured-title>{item.title}</span>
                </h2>
                <div className="featured-card__meta">
                  <p className="featured-card__tagline">{item.tagline}</p>
                  <FeaturedLinks item={item} />
                </div>
                <FeaturedSummary item={item} />
              </div>
              <div className="featured-card__image">
                <Image
                  src={item.imageSrc}
                  alt=""
                  fill
                  style={{ objectPosition: item.imagePosition }}
                  sizes="(max-width: 768px) 92vw, 26vw"
                  priority={index === 0}
                  unoptimized
                />
              </div>
            </div>
          </article>
          {/* Scroll distance that plays the card's reveal before the next one arrives. */}
          <div className="featured__runway" data-featured-runway aria-hidden />
        </Fragment>
      ))}
    </div>
  );
}
