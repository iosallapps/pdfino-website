// Shared bodies of the guide route files (English, Romanian and the [lang] routes).
import type { Metadata } from "next";
import {
  findLocalizedGuide,
  guideLocale,
  guideTranslations,
  guidesIndexPath,
  indexTranslations,
  localizedGuidePath,
  type GuideLang,
} from "@/lib/guideLocales";
import { guideMetadata } from "@/lib/seo";

export function guidesIndexMetadata(lang: GuideLang): Metadata {
  const locale = guideLocale(lang);
  return guideMetadata(locale, guidesIndexPath(lang), locale.index.title, locale.index.description, indexTranslations(), "website");
}

export function guideSlugParams(lang: GuideLang): { slug: string }[] {
  return guideLocale(lang).guides.map((guide) => ({ slug: guide.slug }));
}

export function guidePageMetadata(lang: GuideLang, slug: string): Metadata {
  const guide = findLocalizedGuide(lang, slug);
  if (!guide) return {};
  return guideMetadata(guideLocale(lang), localizedGuidePath(lang, guide.slug), guide.title, guide.description, guideTranslations(guide.id));
}
