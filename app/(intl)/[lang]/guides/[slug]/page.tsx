import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidePage from "@/components/GuidePage";
import { INTL_LANGS, findLocalizedGuide, langFromSegment, segmentOf } from "@/lib/guideLocales";
import { guidePageMetadata, guideSlugParams } from "@/lib/guideRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_LANGS.flatMap((lang) => guideSlugParams(lang).map(({ slug }) => ({ lang: segmentOf(lang), slug })));
}

type Props = { params: Promise<{ lang: string; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang: segment, slug } = await params;
  const lang = langFromSegment(segment);
  return lang ? guidePageMetadata(lang, slug) : {};
}

export default async function Page({ params }: Props) {
  const { lang: segment, slug } = await params;
  const lang = langFromSegment(segment);
  const guide = lang && findLocalizedGuide(lang, slug);
  if (!lang || !guide) notFound();
  return <GuidePage lang={lang} guide={guide} />;
}
