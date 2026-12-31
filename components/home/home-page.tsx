import { HeadlineScrollSection } from "./headline-scroll-section";
import { Hero } from "./hero/hero";
import { HomePageShell } from "./home-page-shell";
import { PillarsSection } from "./pillars/pillars-section";
import { RevealFooter } from "./reveal-footer";
import { StoriesSection } from "./stories-section";
import { TearTransition } from "./tear-transition";
import { TestimonialSpotlightSection } from "./testimonial-spotlight-section";
import { VaultSection } from "./vault-section";

export function HomePage() {
  return (
    <HomePageShell>
      <section className="home-hero-section" data-figma-node="3536:53115">
        <div className="home-hero-section__masked">
          <Hero />
        </div>
        <TearTransition variant="hero" />
      </section>
      <HeadlineScrollSection />
      <StoriesSection />
      <div className="home-gallery-vault">
        {/* Previous section kept in ./work-gallery-section.tsx. */}
        <PillarsSection />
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
      </div>
      <TestimonialSpotlightSection />
      <RevealFooter />
    </HomePageShell>
  );
}
