"use client";

import { SiteNav } from "@/components/site-nav";
import type { WorkPageContent } from "@/content/work-page-template";

import { CaseStudyMedia } from "./case-study-media";
import { CaseStudyMobileModalBody } from "./case-study-mobile-modal-body";
import { CaseStudyScrollMotion } from "./case-study-scroll-motion";
import { CaseStudySidebar } from "./case-study-sidebar";
import { CaseStudyUpNextSection } from "./case-study-up-next";
import { useCaseStudyMobileModal } from "./use-case-study-mobile-modal";

type CaseStudyPageClientProps = {
  content: WorkPageContent;
  slug?: string;
  variant?: "page" | "modal";
};

export function CaseStudyPageClient({
  content,
  slug,
  variant = "page",
}: CaseStudyPageClientProps) {
  const isModal = variant === "modal";
  // Same reading order on phones in the sheet and on a reloaded page.
  const isMobileModal = useCaseStudyMobileModal(true);

  return (
    <div
      className={`case-study-page${isModal ? " case-study-page--modal" : ""}${
        isMobileModal ? " case-study-page--modal-mobile" : ""
      }`}
    >
      {isModal ? null : <SiteNav placement="inflow" tone="ink" />}

      <CaseStudyScrollMotion>
        <div className="case-study-scroll">
          {isMobileModal ? (
            <CaseStudyMobileModalBody content={content} />
          ) : (
            <div className="case-study-columns">
              <CaseStudySidebar
                title={content.title}
                websiteUrl={content.websiteUrl}
                primaryTag={content.primaryTag}
                lead={content.lead}
                paragraphs={content.paragraphs}
                services={content.services}
                capabilities={content.capabilities}
                collaboration={content.collaboration}
              />
              <CaseStudyMedia blocks={content.media} />
            </div>
          )}

          <CaseStudyUpNextSection upNext={content.upNext} currentSlug={slug} />
        </div>
      </CaseStudyScrollMotion>
    </div>
  );
}
