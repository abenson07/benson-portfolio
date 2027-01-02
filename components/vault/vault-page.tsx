import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { SiteNav } from "@/components/site-nav";
import { vaultIntro } from "@/content/vault";

import { VaultIndex } from "./vault-index";
import { VaultQuote } from "./vault-quote";

export function VaultPage() {
  return (
    <HomePageShell>
      <div className="vp">
        <SiteNav placement="inflow" />
        <div className="vp-hero">
          <h1 className="vp-hero__heading">
            <span className="vp-hero__eyebrow">{vaultIntro.eyebrow}</span>
            <span className="vp-hero__title">{vaultIntro.title}</span>
          </h1>
          <VaultQuote />
        </div>
        <VaultIndex />
      </div>
      <RevealFooter />
    </HomePageShell>
  );
}
