import { COPY, SITE, type Lang } from "@/lib/content";

const BADGE_SRC = "/brand/app-store-badge.svg";
const WIDTH = 120;
const HEIGHT = 40;

/** Apple's badge linking to the App Store page. `alt` overrides the en/ro text for the guide languages. */
export default function AppStoreBadge({ size = "lg", lang = "en", alt }: { size?: "sm" | "lg"; lang?: Lang; alt?: string }) {
  return (
    <a
      href={SITE.appStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`badge-link ${size === "lg" ? "badge-lg" : "badge-sm"}`}
    >
      {/* Apple's official badge, kept on this site so no page loads anything from Apple. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BADGE_SRC} width={WIDTH} height={HEIGHT} alt={alt ?? COPY[lang].ui.badgeAlt} />
    </a>
  );
}
