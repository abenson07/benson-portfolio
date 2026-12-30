import Link from "next/link";

import { HomePageShell } from "@/components/home/home-page-shell";

import { MissionSection } from "./mission-section";
import { MISSION_VARIANTS, type MissionVariant } from "./variants";
import "./mission-demo.css";

/** Preview page only: stand-ins for the hero above and the stories below. */
export function MissionDemo({ variant }: { variant: MissionVariant }) {
  return (
    <HomePageShell>
      <header className="mission-demo__lead">
        <p>{MISSION_VARIANTS[variant].label}</p>
        <nav>
          {Object.entries(MISSION_VARIANTS).map(([key, { label }]) => (
            // Full page load so each variation starts from the top.
            <a
              key={key}
              href={`/mission/${key}`}
              aria-current={key === variant ? "page" : undefined}
            >
              {label}
            </a>
          ))}
          <Link href="/">Current home</Link>
        </nav>
        <span>Scroll</span>
      </header>
      <MissionSection variant={variant} next={<StoriesPlaceholder />} />
    </HomePageShell>
  );
}

function StoriesPlaceholder() {
  return (
    <div className="mission-demo__stories">
      <div className="mission-demo__stories-stage">
        {["Lessons from experience", "Work that shipped", "Story three"].map(
          (title) => (
            <div key={title} className="mission-demo__card">
              {title}
            </div>
          ),
        )}
      </div>
    </div>
  );
}
