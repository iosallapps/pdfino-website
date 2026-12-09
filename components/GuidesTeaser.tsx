import GuideCards from "@/components/GuideCards";
import SectionHeading from "@/components/ui/SectionHeading";
import { GUIDES, GUIDES_PATH } from "@/lib/guides";

const HOME_GUIDE_COUNT = 4;

/** Home page section (English only) that links into the guides. */
export default function GuidesTeaser() {
  return (
    <section id="guides" className="guides-teaser">
      <div className="container">
        <SectionHeading
          eyebrow="Guides"
          title="How to do it **on iPhone.**"
          lead="Step by step help for everyday PDF jobs, with the free built-in way first."
          align="center"
        />
        <GuideCards guides={GUIDES.slice(0, HOME_GUIDE_COUNT)} readLabel="Read the guide" />
        <p className="guides-teaser-more">
          <a href={GUIDES_PATH} className="text-link">
            See all {GUIDES.length} guides
          </a>
        </p>
      </div>
    </section>
  );
}
