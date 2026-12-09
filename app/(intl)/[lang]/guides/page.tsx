import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuidesIndexPage from "@/components/GuidesIndexPage";
import { INTL_LANGS, langFromSegment, segmentOf } from "@/lib/guideLocales";
import { guidesIndexMetadata } from "@/lib/guideRoutes";

export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_LANGS.map((lang) => ({ lang: segmentOf(lang) }));
}

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = langFromSegment((await params).lang);
  return lang ? guidesIndexMetadata(lang) : {};
}

export default async function Page({ params }: Props) {
  const lang = langFromSegment((await params).lang);
  if (!lang) notFound();
  return <GuidesIndexPage lang={lang} />;
}
