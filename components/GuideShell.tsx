import Shell from "@/components/Shell";
import { SITE } from "@/lib/content";
import { guideLocale, guidesIndexPath, localizedGuidePath, type GuideLang } from "@/lib/guideLocales";

const MADE_BY = "Visto Apps";

/** The <html> document for a guide language without a home page: the brand links to the English home. */
export default function GuideShell({ lang, children }: { lang: GuideLang; children: React.ReactNode }) {
  const locale = guideLocale(lang);
  const ui = locale.ui;
  return (
    <Shell
      htmlLang={locale.htmlLang}
      skip={ui.skip}
      header={{
        homePath: locale.homePath,
        homeLabel: ui.homeLabel,
        menuLabel: ui.menu,
        getApp: ui.getApp,
        items: [{ href: guidesIndexPath(lang), label: ui.guides, plain: true }],
      }}
      footer={{
        homePath: locale.homePath,
        homeLabel: ui.homeLabel,
        blurb: ui.footerBlurb,
        badgeAlt: ui.badgeAlt,
        guides: {
          heading: ui.guides,
          href: guidesIndexPath(lang),
          links: locale.guides.map((guide) => ({ href: localizedGuidePath(lang, guide.slug), label: guide.name })),
        },
        legal: {
          heading: ui.legal,
          links: [
            { href: "/privacy.html", label: ui.privacy, hrefLang: "en" },
            { href: "/terms.html", label: ui.terms, hrefLang: "en" },
          ],
        },
        support: {
          heading: ui.support,
          links: [{ href: `mailto:${SITE.supportEmail}`, label: SITE.supportEmail }],
        },
        madeBy: MADE_BY,
      }}
    >
      {children}
    </Shell>
  );
}
