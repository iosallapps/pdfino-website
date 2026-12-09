import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "@/components/GuidePage";
import { findLocalizedGuide } from "@/lib/guideLocales";
import { guidePageMetadata, guideSlugParams } from "@/lib/guideRoutes";

const LANG = "ro";

export const dynamicParams = false;

export function generateStaticParams() {
  return guideSlugParams(LANG);
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return guidePageMetadata(LANG, (await params).slug);
}

export default async function Page({ params }: Props) {
  const guide = findLocalizedGuide(LANG, (await params).slug);
  if (!guide) notFound();
  return <GuidePage lang={LANG} guide={guide} />;
}
