import { notFound } from "next/navigation";

import { FooterDemo } from "@/components/home/footer/footer-demo";
import { FOOTER_VARIANTS, type FooterVariant } from "@/lib/motion/footer-variants";

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(FOOTER_VARIANTS).map((variant) => ({ variant }));
}

export default async function Page({
  params,
}: {
  params: Promise<{ variant: string }>;
}) {
  const { variant } = await params;
  if (!(variant in FOOTER_VARIANTS)) {
    notFound();
  }

  return <FooterDemo variant={variant as FooterVariant} />;
}
