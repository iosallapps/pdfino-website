import Link from "next/link";
import CTA from "@/components/CTA";
import GuideCards from "@/components/GuideCards";
import JsonLd from "@/components/JsonLd";
import AppStoreBadge from "@/components/ui/AppStoreBadge";
import { GUIDES, GUIDES_PATH, GUIDES_UPDATED, guidePath, type Guide, type GuideMethod } from "@/lib/guides";
import { breadcrumbTrail, guideStructuredData } from "@/lib/structuredData";

const UPDATED_LABEL = new Date(`${GUIDES_UPDATED}T00:00:00Z`).toLocaleDateString("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
  timeZone: "UTC",
});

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
function PdfinoWay({ pdfino }: { pdfino: Guide["pdfino"] }) {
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
      <AppStoreBadge size="lg" lang="en" />
    </section>
  );
}

/** A full English guide page. */
export default function GuidePage({ guide }: { guide: Guide }) {
  const related = guide.related.map((slug) => GUIDES.find((g) => g.slug === slug)).filter((g): g is Guide => Boolean(g));
  return (
    <>
      <JsonLd data={guideStructuredData(guide, GUIDES_UPDATED)} />
      <JsonLd
        data={breadcrumbTrail([
          { name: "Guides", path: GUIDES_PATH },
          { name: guide.name, path: guidePath(guide.slug) },
        ])}
      />
      <article className="guide-page">
        <nav aria-label="Breadcrumb" className="guide-breadcrumb">
          <ol>
            <li>
              <Link href="/">Pdfino</Link>
            </li>
            <li>
              <a href={GUIDES_PATH}>Guides</a>
            </li>
            <li aria-current="page">{guide.name}</li>
          </ol>
        </nav>
        <header className="guide-head">
          <span className="section-label">iPhone guide</span>
          <h1>{guide.h1}</h1>
          {guide.intro.map((paragraph) => (
            <p key={paragraph} className="guide-lead">
              {paragraph}
            </p>
          ))}
          <p className="guide-updated">
            Updated <time dateTime={GUIDES_UPDATED}>{UPDATED_LABEL}</time>, for iOS 26 and later
          </p>
        </header>
        <Method method={guide.builtIn} stepIds />
        {guide.alternative && <Method method={guide.alternative} stepIds={false} />}
        <PdfinoWay pdfino={guide.pdfino} />
        <section className="guide-section">
          <h2>{guide.tips.heading}</h2>
          <ul className="guide-tips">
            {guide.tips.items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
        <section className="guide-section" aria-labelledby="guide-faq">
          <h2 id="guide-faq">Questions</h2>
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
          <h2 id="guide-related">More iPhone PDF guides</h2>
          <GuideCards guides={related} />
          <p>
            <a href={GUIDES_PATH} className="text-link">
              All guides
            </a>
          </p>
        </section>
      </article>
      <CTA lang="en" />
    </>
  );
}
