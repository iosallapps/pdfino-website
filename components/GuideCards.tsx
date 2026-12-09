import type { Guide } from "@/lib/guides";
import { localizedGuidePath, type GuideLang } from "@/lib/guideLocales";

/** A grid of links to guides, used on the guides index, the home page and under each guide. */
export default function GuideCards({
  guides,
  lang = "en",
  readLabel,
  headingLevel = "h3",
}: {
  guides: Guide[];
  lang?: GuideLang;
  readLabel: string;
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  return (
    <ul className="guide-cards">
      {guides.map((guide) => (
        <li key={guide.id}>
          <a href={localizedGuidePath(lang, guide.slug)} className="glass-card guide-card">
            <Heading>{guide.name}</Heading>
            <p>{guide.summary}</p>
            <span className="guide-card-more" aria-hidden="true">
              {readLabel}
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
