import Link from "next/link";

import { HomePageShell } from "@/components/home/home-page-shell";
import { StoriesSection } from "@/components/home/stories-section";

import { MissionSection } from "./mission-section";
import { MISSION_VARIANTS, type MissionVariant } from "./variants";
import "./mission-demo.css";

/** Preview page only: a stand-in for the hero above, the real stories below. */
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
      <MissionSection variant={variant} next={<StoriesSection leadIn={1} />} />
    </HomePageShell>
  );
}
