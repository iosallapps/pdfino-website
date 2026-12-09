import CTA from "@/components/CTA";
import GuideCards from "@/components/GuideCards";
import JsonLd from "@/components/JsonLd";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import AppStoreBadge from "@/components/ui/AppStoreBadge";
import { GUIDES_UPDATED, type Guide, type GuideMethod } from "@/lib/guides";
import {
  guideLocale,
  guideTranslations,
  guidesIndexPath,
  localizedGuidePath,
  relatedGuides,
  updatedLabel,
  type GuideLang,
  type GuideLocale,
} from "@/lib/guideLocales";
import { breadcrumbTrail, guideStructuredData } from "@/lib/structuredData";

/** One built-in method: heading, intro, numbered steps (ids match the HowTo JSON-LD) and a note. */
function Method({ method, stepIds }: { method: GuideMethod; stepIds: boolean }) {
  return (
    <section className="guide-section">
      <h2>{method.heading}</h2>
      <p>{method.intro}</p>
      <ol className="guide-steps">
        {method.steps.map((step, index) => (
          <li key={step} id={stepIds ? `step-${index + 1}` : undefined}>
            {step}
          </li>
        ))}
      </ol>
      {method.note && <p className="guide-note">{method.note}</p>}
    </section>
  );
}

/** Pdfino's way: steps, verified feature points and the App Store badge. */
function PdfinoWay({ pdfino, badgeAlt }: { pdfino: Guide["pdfino"]; badgeAlt: string }) {
  return (
    <section className="guide-section guide-pdfino glass-card">
      <div className="guide-pdfino-head">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/pdfino-icon-256.webp" width={56} height={56} alt="" loading="lazy" />
        <h2>{pdfino.heading}</h2>
      </div>
      <p>{pdfino.intro}</p>
      <ol className="guide-steps">
        {pdfino.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <ul className="chips guide-points">
        {pdfino.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      <AppStoreBadge size="lg" alt={badgeAlt} />
    </section>
  );
}

function Breadcrumb({ locale, guide }: { locale: GuideLocale; guide: Guide }) {
  return (
    <nav aria-label="Breadcrumb" className="guide-breadcrumb">
      <ol>
        <li>
          <a href={locale.homePath}>Pdfino</a>
        </li>
        <li>
          <a href={guidesIndexPath(locale.lang)}>{locale.ui.guides}</a>
        </li>
        <li aria-current="page">{guide.name}</li>
      </ol>
    </nav>
  );
}

/** A full guide page in one language. */
export default function GuidePage({ lang, guide }: { lang: GuideLang; guide: Guide }) {
  const locale = guideLocale(lang);
  const ui = locale.ui;
  const path = localizedGuidePath(lang, guide.slug);
  return (
    <>
      <JsonLd data={guideStructuredData(guide, GUIDES_UPDATED, path, locale.htmlLang)} />
      <JsonLd
        data={breadcrumbTrail(
          [
            { name: ui.guides, path: guidesIndexPath(lang) },
            { name: guide.name, path },
          ],
          locale.homePath,
        )}
      />
      <article className="guide-page">
        <Breadcrumb locale={locale} guide={guide} />
        <LanguageSwitcher current={lang} label={ui.language} translations={guideTranslations(guide.id)} />
        <header className="guide-head">
          <span className="section-label">{ui.eyebrow}</span>
          <h1>{guide.h1}</h1>
          {guide.intro.map((paragraph) => (
            <p key={paragraph} className="guide-lead">
              {paragraph}
            </p>
          ))}
          <p className="guide-updated">{updatedLabel(locale, GUIDES_UPDATED)}</p>
        </header>
        <Method method={guide.builtIn} stepIds />
        {guide.alternative && <Method method={guide.alternative} stepIds={false} />}
        <PdfinoWay pdfino={guide.pdfino} badgeAlt={ui.badgeAlt} />
        <section className="guide-section">
          <h2>{guide.tips.heading}</h2>
          <ul className="guide-tips">
            {guide.tips.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="guide-section" aria-labelledby="guide-faq">
          <h2 id="guide-faq">{ui.questions}</h2>
          <div className="faq-list">
            {guide.faqs.map((faq) => (
              <details key={faq.question} className="faq-item">
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="guide-section" aria-labelledby="guide-related">
          <h2 id="guide-related">{ui.moreGuides}</h2>
          <GuideCards guides={relatedGuides(lang, guide)} lang={lang} readLabel={ui.readGuide} />
          <p>
            <a href={guidesIndexPath(lang)} className="text-link">
              {ui.allGuides}
            </a>
          </p>
        </section>
      </article>
      <CTA copy={{ title: ui.ctaTitle, lead: ui.ctaLead, badgeAlt: ui.badgeAlt }} />
    </>
  );
}
