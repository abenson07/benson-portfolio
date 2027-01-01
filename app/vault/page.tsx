import type { Metadata } from "next";

import { VaultPage } from "@/components/vault/vault-page";

import "./vault-page.css";

export const metadata: Metadata = {
  title: "The Vault",
  description: "Every past project, all in one place.",
};

export default function VaultRoute() {
  return <VaultPage />;
}
