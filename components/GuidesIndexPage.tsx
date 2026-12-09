import CTA from "@/components/CTA";
import GuideCards from "@/components/GuideCards";
import JsonLd from "@/components/JsonLd";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import Highlighted from "@/components/ui/Highlighted";
import { guideLocale, guidesIndexPath, indexTranslations, localizedGuidePath, type GuideLang } from "@/lib/guideLocales";
import { breadcrumbTrail, guidesIndexStructuredData } from "@/lib/structuredData";

/** The list of guides in one language. */
export default function GuidesIndexPage({ lang }: { lang: GuideLang }) {
  const locale = guideLocale(lang);
  const { ui, index, guides } = locale;
  const path = guidesIndexPath(lang);
  return (
    <>
      <JsonLd
        data={guidesIndexStructuredData(guides, index.title, index.description, path, locale.htmlLang, (guide) =>
          localizedGuidePath(lang, guide.slug),
        )}
      />
      <JsonLd data={breadcrumbTrail([{ name: ui.guides, path }], locale.homePath)} />
      <div className="guide-page guides-index">
        <nav aria-label="Breadcrumb" className="guide-breadcrumb">
          <ol>
            <li>
              <a href={locale.homePath}>Pdfino</a>
            </li>
            <li aria-current="page">{ui.guides}</li>
          </ol>
        </nav>
        <LanguageSwitcher current={lang} label={ui.language} translations={indexTranslations()} />
        <header className="guide-head">
          <span className="section-label">{ui.guides}</span>
          <h1>
            <Highlighted text={index.h1} />
          </h1>
          <p className="guide-lead">{index.lead}</p>
        </header>
        <GuideCards guides={guides} lang={lang} readLabel={ui.readGuide} headingLevel="h2" />
      </div>
      <CTA copy={{ title: ui.ctaTitle, lead: ui.ctaLead, badgeAlt: ui.badgeAlt }} />
    </>
  );
}
