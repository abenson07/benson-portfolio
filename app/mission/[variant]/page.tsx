import { notFound } from "next/navigation";

import { MissionDemo } from "@/components/home/mission/mission-demo";
import {
  MISSION_VARIANTS,
  type MissionVariant,
} from "@/components/home/mission/variants";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(MISSION_VARIANTS).map((variant) => ({ variant }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  if (!(variant in MISSION_VARIANTS)) {
    notFound();
  }

  return <MissionDemo variant={variant as MissionVariant} />;
}
