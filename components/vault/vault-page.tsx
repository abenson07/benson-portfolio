import { HomePageShell } from "@/components/home/home-page-shell";
import { RevealFooter } from "@/components/home/reveal-footer";
import { SiteNav } from "@/components/site-nav";

import { VaultIndex } from "./vault-index";

export function VaultPage() {
  return (
    <HomePageShell>
      <div className="vp">
        <SiteNav />
        <VaultIndex />
      </div>
      <RevealFooter />
    </HomePageShell>
  );
}
