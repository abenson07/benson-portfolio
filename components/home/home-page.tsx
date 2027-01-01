import { ExperienceSection } from "./experience-section";
import { Hero } from "./hero/hero";
import type { HeroPosition } from "./hero/positions";
import { HomePageShell } from "./home-page-shell";
import type { Signature } from "./intro/read-signature";
import { MissionSection } from "./mission/mission-section";
import type { MissionVariant } from "./mission/variants";
import { PillarsSection } from "./pillars/pillars-section";
import { PreFooterSection } from "./prefooter-section";
import { RevealFooter } from "./reveal-footer";
import { StoriesSection } from "./stories-section";
import { TearTransition } from "./tear-transition";
import { TestimonialSpotlightSection } from "./testimonial-spotlight-section";
import { VaultSection } from "./vault-section";

/** Text animation for the mission statement; see ./mission/variants.ts. */
const MISSION_VARIANT: MissionVariant = "ghost";

/** "More Soon" is hidden for now; flip to bring it back. */
const SHOW_MORE_SOON: boolean = false;

export function HomePage({
  heroPreview,
  signature,
}: {
  heroPreview?: HeroPosition;
  signature?: Signature;
}) {
  return (
    <HomePageShell>
      <section className="home-hero-section" data-figma-node="3536:53115">
        <div className="home-hero-section__masked">
          <Hero preview={heroPreview} signature={signature} />
        </div>
        <TearTransition variant="hero" />
      </section>
      <MissionSection
        variant={MISSION_VARIANT}
        next={<StoriesSection leadIn={1} />}
      />
      <div className="home-gallery-vault">
        <PillarsSection />
        {SHOW_MORE_SOON ? (
          <VaultSection
            support="15 years of experience doesn't fit on one page"
            heading="MORE SOON"
            headingHref="/work"
            cta="Watch This Space"
            figmaNode="3051:39501"
            supportFigmaNode="3051:40790"
            headingFigmaNode="3051:40789"
            ctaFigmaNode="3051:40791"
          />
        ) : null}
      </div>
      <TestimonialSpotlightSection />
      <ExperienceSection />
      <PreFooterSection />
      <RevealFooter />
    </HomePageShell>
  );
}
