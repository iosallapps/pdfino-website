import Shell from "@/components/Shell";
import type { FooterLink } from "@/components/Footer";
import type { NavItem } from "@/components/Header";
import { COPY, SITE, type Lang } from "@/lib/content";
import { guideLocale, guidesIndexPath, localizedGuidePath } from "@/lib/guideLocales";

const NAV_IDS = ["features", "tools", "privacy", "faq"] as const;

const LEGAL_LINKS: Record<Lang, FooterLink[]> = {
  en: [
    { href: "/privacy.html", label: "Privacy Policy", hrefLang: "en", lang: "en" },
    { href: "/terms.html", label: "Terms of Use", hrefLang: "en", lang: "en" },
  ],
  ro: [
    { href: "/ro/privacy.html", label: "Politica de confidențialitate", hrefLang: "ro", lang: "ro" },
    { href: "/ro/terms.html", label: "Termeni de utilizare", hrefLang: "ro", lang: "ro" },
  ],
};
const OFFICIAL_NOTE: Record<Lang, string> = {
  en: SITE.officialNote,
  ro: "Pdfino este o aplicație iOS și iPadOS disponibilă în App Store. pdfino.com este singurul său site oficial.",
};
const MADE_BY: Record<Lang, string> = { en: "Made by Visto Apps", ro: "Creat de Visto Apps" };
const STUDIO_APPS_URL = "https://vistoapps.com/apps.html";

/** The <html> document for a language with a home page (English, Romanian). */
export default function SiteShell({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  const c = COPY[lang];
  const other = COPY[lang === "en" ? "ro" : "en"];
  const guides = guideLocale(lang);
  const items: NavItem[] = [
    ...NAV_IDS.map((id) => ({ href: `${c.homePath}#${id}`, label: c.ui.nav[id] })),
    { href: guidesIndexPath(lang), label: guides.ui.guides, plain: true },
    { href: other.homePath, label: c.ui.switchLabel, hrefLang: other.htmlLang, lang: other.htmlLang, className: "lang-switch", plain: true },
  ];
  return (
    <Shell
      htmlLang={c.htmlLang}
      skip={c.ui.skip}
      header={{ homePath: c.homePath, homeLabel: c.ui.homeLabel, menuLabel: c.ui.menu, getApp: c.ui.getApp, items }}
      footer={{
        homePath: c.homePath,
        homeLabel: c.ui.homeLabel,
        blurb: c.ui.footerBlurb,
        badgeAlt: c.ui.badgeAlt,
        guides: {
          heading: guides.ui.guides,
          href: guidesIndexPath(lang),
          links: guides.guides.map((guide) => ({ href: localizedGuidePath(lang, guide.slug), label: guide.name })),
        },
        legal: { heading: c.ui.legal, links: LEGAL_LINKS[lang] },
        support: {
          heading: c.ui.support,
          links: [
            { href: `mailto:${SITE.supportEmail}`, label: SITE.supportEmail },
            { href: other.homePath, label: c.ui.switchLabel, hrefLang: other.htmlLang, lang: other.htmlLang },
            { href: STUDIO_APPS_URL, label: c.ui.more },
          ],
        },
        official: { lead: c.ui.officialLead, note: OFFICIAL_NOTE[lang] },
        madeBy: MADE_BY[lang],
      }}
    >
      {children}
    </Shell>
  );
}
