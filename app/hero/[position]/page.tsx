import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { HERO_POSITIONS, type HeroPosition } from "@/components/home/hero/positions";
import { HomePage } from "@/components/home/home-page";

export const metadata: Metadata = { robots: { index: false } };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(HERO_POSITIONS).map((position) => ({ position }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ position: string }>;
}) {
  const { position } = await params;
  if (!(position in HERO_POSITIONS)) notFound();

  return <HomePage heroPreview={position as HeroPosition} />;
}
