import { guidePath, type Guide } from "@/lib/guides";

/** A grid of links to guides, used on the guides index, the home page and under each guide. */
export default function GuideCards({ guides, headingLevel = "h3" }: { guides: Guide[]; headingLevel?: "h2" | "h3" }) {
  const Heading = headingLevel;
  return (
    <ul className="guide-cards">
      {guides.map((guide) => (
        <li key={guide.slug}>
          <a href={guidePath(guide.slug)} className="glass-card guide-card">
            <Heading>{guide.name}</Heading>
            <p>{guide.summary}</p>
            <span className="guide-card-more" aria-hidden="true">
              Read the guide
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
