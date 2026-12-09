import type { Metadata } from "next";
import Link from "next/link";
import CTA from "@/components/CTA";
import GuideCards from "@/components/GuideCards";
import JsonLd from "@/components/JsonLd";
import Highlighted from "@/components/ui/Highlighted";
import { GUIDES, GUIDES_INDEX, GUIDES_PATH } from "@/lib/guides";
import { englishOnlyMetadata } from "@/lib/seo";
import { breadcrumbTrail, guidesIndexStructuredData } from "@/lib/structuredData";

export const metadata: Metadata = englishOnlyMetadata(GUIDES_PATH, GUIDES_INDEX.title, GUIDES_INDEX.description, "website");

export default function Page() {
  return (
    <>
      <JsonLd data={guidesIndexStructuredData(GUIDES, GUIDES_INDEX.title, GUIDES_INDEX.description)} />
      <JsonLd data={breadcrumbTrail([{ name: "Guides", path: GUIDES_PATH }])} />
      <div className="guide-page guides-index">
        <nav aria-label="Breadcrumb" className="guide-breadcrumb">
          <ol>
            <li>
              <Link href="/">Pdfino</Link>
            </li>
            <li aria-current="page">Guides</li>
          </ol>
        </nav>
        <header className="guide-head">
          <span className="section-label">Guides</span>
          <h1>
            <Highlighted text={GUIDES_INDEX.h1} />
          </h1>
          <p className="guide-lead">{GUIDES_INDEX.lead}</p>
        </header>
        <GuideCards guides={GUIDES} headingLevel="h2" />
      </div>
      <CTA lang="en" />
    </>
  );
}
