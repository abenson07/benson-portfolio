import { readFileSync } from "node:fs";
import path from "node:path";

import { INTRO_SEEN_KEY } from "@/lib/motion/intro-gate";

import { InlineScript } from "./inline-script";
import { IntroOverlay } from "./intro-overlay";

/**
 * Page intro. The signature comes from public/signature.svg: every <path> is
 * drawn as a stroke, in document order, so keep them in writing order and
 * without transforms.
 */
export function Intro() {
  const svg = readFileSync(
    path.join(process.cwd(), "public", "signature.svg"),
    "utf8",
  );
  const viewBox = svg.match(/viewBox="([^"]+)"/)?.[1] ?? "0 0 1425 720";
  const paths = Array.from(svg.matchAll(/<path\b[^>]*?\sd="([^"]+)"/g), (m) => m[1]);

  return (
    <>
      <IntroOverlay viewBox={viewBox} paths={paths} />
      {/* Runs before first paint, so returning visitors never see a flash. */}
      <InlineScript
        html={`try{if(sessionStorage.getItem("${INTRO_SEEN_KEY}")||matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.dataset.intro="skip"}catch(e){}`}
      />
      <noscript>
        <style>{`.intro{display:none}`}</style>
      </noscript>
    </>
  );
}
