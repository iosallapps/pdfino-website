import type { MetadataRoute } from "next";
import { SITE } from "@/lib/content";
import { GUIDES, GUIDES_UPDATED } from "@/lib/guides";
import { guideTranslations, hreflangMap, indexTranslations, type Translation } from "@/lib/guideLocales";

export const dynamic = "force-static";

const LASTMOD = "2026-11-15";

type Pair = { en: string; ro: string; priority: number; changeFrequency: "monthly" | "yearly" };

// The legal pages keep their .html URLs: every App Store listing links to them.
const PAGES: Pair[] = [
  { en: "/", ro: "/ro/", priority: 1, changeFrequency: "monthly" },
  { en: "/privacy.html", ro: "/ro/privacy.html", priority: 0.3, changeFrequency: "yearly" },
  { en: "/terms.html", ro: "/ro/terms.html", priority: 0.3, changeFrequency: "yearly" },
];

/** One sitemap entry per translation, each listing the whole cluster (itself included) plus x-default. */
function cluster(translations: Translation[], priority: number): MetadataRoute.Sitemap {
  const languages = hreflangMap(translations, SITE.url);
  return translations.map((t) => ({
    url: `${SITE.url}${t.path}`,
    lastModified: GUIDES_UPDATED,
    changeFrequency: "monthly",
    priority: t.lang === "en" ? priority : Math.max(priority - 0.1, 0.1),
    alternates: { languages },
  }));
}

/** Home and legal pages in both languages, then every guides index and guide in every language. */
export default function sitemap(): MetadataRoute.Sitemap {
  const pairs: MetadataRoute.Sitemap = PAGES.flatMap((page) =>
    (["en", "ro"] as const).map((lang) => ({
      url: `${SITE.url}${page[lang]}`,
      lastModified: LASTMOD,
      changeFrequency: page.changeFrequency,
      priority: lang === "en" ? page.priority : Math.max(page.priority - 0.1, 0.1),
      alternates: {
        languages: { en: `${SITE.url}${page.en}`, ro: `${SITE.url}${page.ro}`, "x-default": `${SITE.url}${page.en}` },
      },
    })),
  );
  const guides = [cluster(indexTranslations(), 0.7), ...GUIDES.map((guide) => cluster(guideTranslations(guide.id), 0.8))].flat();
  return [...pairs, ...guides];
}
