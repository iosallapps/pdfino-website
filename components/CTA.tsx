import AppStoreBadge from "@/components/ui/AppStoreBadge";
import Highlighted from "@/components/ui/Highlighted";
import { COPY, type Lang } from "@/lib/content";

/** Closing call to action. The guide languages without a home pass their own copy. */
export default function CTA({ lang = "en", copy }: { lang?: Lang; copy?: { title: string; lead: string; badgeAlt: string } }) {
  const c = copy ?? { ...COPY[lang].cta, badgeAlt: COPY[lang].ui.badgeAlt };
  return (
    <section className="cta-section">
      <div className="container">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/pdfino-icon-256.webp" width={88} height={88} alt="" loading="lazy" className="cta-icon" />
        <h2>
          <Highlighted text={c.title} />
        </h2>
        <p>{c.lead}</p>
        <div className="cta-buttons">
          <AppStoreBadge size="lg" alt={c.badgeAlt} />
        </div>
      </div>
    </section>
  );
}
