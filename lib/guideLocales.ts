// Every language the iPhone guides exist in, and the one place that knows their URLs.
//
// A guide has a stable id (its English slug) and a slug per language. hreflang clusters, the
// language switcher and the sitemap alternates all come from guideTranslations(), so they agree.
// English and Romanian have a home page; the other languages have only the guides, which link
// to the English home.

import { GUIDES, GUIDES_INDEX, type Guide, type GuidesIndexCopy } from "@/lib/guides";
import { de } from "@/lib/guide-l10n/de";
import { es } from "@/lib/guide-l10n/es";
import { fr } from "@/lib/guide-l10n/fr";
import { it } from "@/lib/guide-l10n/it";
import { ja } from "@/lib/guide-l10n/ja";
import { ko } from "@/lib/guide-l10n/ko";
import { nl } from "@/lib/guide-l10n/nl";
import { pl } from "@/lib/guide-l10n/pl";
import { ptBR } from "@/lib/guide-l10n/pt-BR";
import { ro } from "@/lib/guide-l10n/ro";
import { tr } from "@/lib/guide-l10n/tr";

export const GUIDE_LANGS = ["en", "ro", "de", "fr", "es", "it", "pt-BR", "ja", "ko", "nl", "pl", "tr"] as const;
export type GuideLang = (typeof GUIDE_LANGS)[number];

/** Interface words around the guides, in one language. `{date}` and `{count}` are placeholders. */
export type GuideUi = {
  /** Nav link, breadcrumb and footer heading. */
  guides: string;
  /** Small label above a guide's h1. */
  eyebrow: string;
  /** "Updated {date}, for iOS 26 and later". */
  updated: string;
  questions: string;
  moreGuides: string;
  allGuides: string;
  readGuide: string;
  /** aria-label of the language switcher, and its visible label. */
  language: string;
  skip: string;
  menu: string;
  getApp: string;
  badgeAlt: string;
  homeLabel: string;
  /** Closing call to action. `**` marks the accent run (leave it out for ja and ko). */
  ctaTitle: string;
  ctaLead: string;
  footerBlurb: string;
  legal: string;
  support: string;
  /** Link texts for the English legal pages. */
  privacy: string;
  terms: string;
};

/** What a language file under lib/guide-l10n/ provides. */
export type GuideLocaleContent = { ui: GuideUi; index: GuidesIndexCopy; guides: Guide[] };

type LocaleMeta = {
  /** BCP 47 code for <html lang>, hreflang and JSON-LD inLanguage. */
  htmlLang: string;
  /** URL folder: "" for English, "ro", "de", "pt-br"... */
  segment: string;
  ogLocale: string;
  /** Language name in that language, for the switcher. */
  nativeName: string;
};

const META: Record<GuideLang, LocaleMeta> = {
  en: { htmlLang: "en", segment: "", ogLocale: "en_US", nativeName: "English" },
  ro: { htmlLang: "ro", segment: "ro", ogLocale: "ro_RO", nativeName: "Română" },
  de: { htmlLang: "de", segment: "de", ogLocale: "de_DE", nativeName: "Deutsch" },
  fr: { htmlLang: "fr", segment: "fr", ogLocale: "fr_FR", nativeName: "Français" },
  es: { htmlLang: "es", segment: "es", ogLocale: "es_ES", nativeName: "Español" },
  it: { htmlLang: "it", segment: "it", ogLocale: "it_IT", nativeName: "Italiano" },
  "pt-BR": { htmlLang: "pt-BR", segment: "pt-br", ogLocale: "pt_BR", nativeName: "Português (Brasil)" },
  ja: { htmlLang: "ja", segment: "ja", ogLocale: "ja_JP", nativeName: "日本語" },
  ko: { htmlLang: "ko", segment: "ko", ogLocale: "ko_KR", nativeName: "한국어" },
  nl: { htmlLang: "nl", segment: "nl", ogLocale: "nl_NL", nativeName: "Nederlands" },
  pl: { htmlLang: "pl", segment: "pl", ogLocale: "pl_PL", nativeName: "Polski" },
  tr: { htmlLang: "tr", segment: "tr", ogLocale: "tr_TR", nativeName: "Türkçe" },
};

const EN_UI: GuideUi = {
  guides: "Guides",
  eyebrow: "iPhone guide",
  updated: "Updated {date}, for iOS 26 and later",
  questions: "Questions",
  moreGuides: "More iPhone PDF guides",
  allGuides: "All guides",
  readGuide: "Read the guide",
  language: "Language",
  skip: "Skip to main content",
  menu: "Toggle menu",
  getApp: "Get the app",
  badgeAlt: "Download on the App Store",
  homeLabel: "Pdfino home",
  ctaTitle: "Put 39 PDF tools **in your pocket.**",
  ctaLead: "Free to download. No account to create.",
  footerBlurb: "PDF tools for iPhone and iPad. Your documents stay on your device.",
  legal: "Legal",
  support: "Support",
  privacy: "Privacy Policy",
  terms: "Terms of Use",
};

const CONTENT: Record<GuideLang, GuideLocaleContent> = {
  en: { ui: EN_UI, index: GUIDES_INDEX, guides: GUIDES },
  ro,
  de,
  fr,
  es,
  it,
  "pt-BR": ptBR,
  ja,
  ko,
  nl,
  pl,
  tr,
};

export type GuideLocale = LocaleMeta & GuideLocaleContent & { lang: GuideLang; homePath: string };

export function guideLocale(lang: GuideLang): GuideLocale {
  return { ...META[lang], ...CONTENT[lang], lang, homePath: lang === "ro" ? "/ro/" : "/" };
}

/** Languages served by the app/(intl)/[lang] routes: no home page of their own. */
export const INTL_LANGS = GUIDE_LANGS.filter((lang) => lang !== "en" && lang !== "ro");

export function langFromSegment(segment: string): GuideLang | undefined {
  return GUIDE_LANGS.find((lang) => META[lang].segment === segment);
}

export function segmentOf(lang: GuideLang): string {
  return META[lang].segment;
}

const prefix = (lang: GuideLang) => (META[lang].segment ? `/${META[lang].segment}` : "");

/** Trailing slash: the build copies each page to <path>/index.html, a real file on GitHub Pages. */
export const guidesIndexPath = (lang: GuideLang) => `${prefix(lang)}/guides/`;
export const localizedGuidePath = (lang: GuideLang, slug: string) => `${prefix(lang)}/guides/${slug}/`;

export function findLocalizedGuide(lang: GuideLang, slug: string): Guide | undefined {
  return CONTENT[lang].guides.find((guide) => guide.slug === slug);
}

/** The related guides that exist in this language, in the English order of preference. */
export function relatedGuides(lang: GuideLang, guide: Guide): Guide[] {
  const guides = CONTENT[lang].guides;
  return guide.related.map((id) => guides.find((g) => g.id === id)).filter((g): g is Guide => Boolean(g));
}

export type Translation = { lang: GuideLang; hreflang: string; nativeName: string; path: string };

const translation = (lang: GuideLang, path: string): Translation => ({
  lang,
  hreflang: META[lang].htmlLang,
  nativeName: META[lang].nativeName,
  path,
});

/** Every language a guide exists in, English first. */
export function guideTranslations(id: string): Translation[] {
  return GUIDE_LANGS.flatMap((lang) => {
    const guide = CONTENT[lang].guides.find((g) => g.id === id);
    return guide ? [translation(lang, localizedGuidePath(lang, guide.slug))] : [];
  });
}

/** Every language with a guides index (all of them). */
export function indexTranslations(): Translation[] {
  return GUIDE_LANGS.filter((lang) => CONTENT[lang].guides.length > 0).map((lang) => translation(lang, guidesIndexPath(lang)));
}

/** hreflang map for Next metadata and the sitemap: every translation plus x-default (English). */
export function hreflangMap(translations: Translation[], base = ""): Record<string, string> {
  const map: Record<string, string> = {};
  for (const t of translations) map[t.hreflang] = `${base}${t.path}`;
  const english = translations.find((t) => t.lang === "en");
  if (english) map["x-default"] = `${base}${english.path}`;
  return map;
}

/** "Updated {date}…" with the date written the local way. */
export function updatedLabel(locale: GuideLocale, isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00Z`).toLocaleDateString(locale.htmlLang, {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
  return locale.ui.updated.replace("{date}", date);
}
