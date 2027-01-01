"use client";

import { VaultSection } from "@/components/home/vault-section";

import { FeaturedHeader } from "./featured/featured-header";
import { FeaturedStack } from "./featured/featured-stack";
import { WorkIndexShell } from "./work-index-shell";

export function WorkIndexPage() {
  return (
    <WorkIndexShell>
      <FeaturedHeader />
      <div className="work-index">
        <h1 className="sr-only">Featured work</h1>
        <FeaturedStack />
        <div className="work-gallery-vault">
          <VaultSection
            id="vault"
            support="You thought that was all?"
            heading="THE VAULT"
            headingHref="/vault"
            cta="Enter if you dare..."
            showArrow={false}
            figmaNode="3041:52265"
            supportFigmaNode="3041:52267"
            headingFigmaNode="3041:52266"
            ctaFigmaNode="3041:52269"
          />
        </div>
      </div>
    </WorkIndexShell>
  );
}
