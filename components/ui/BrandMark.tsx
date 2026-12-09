import Link from "next/link";
import { COPY, type Lang } from "@/lib/content";

/** The app icon with the name, linking to a home page (the language's own, or the English one). */
export default function BrandMark({ lang = "en", href, label }: { lang?: Lang; href?: string; label?: string }) {
  const c = COPY[lang];
  return (
    <Link href={href ?? c.homePath} className="logo" aria-label={label ?? c.ui.homeLabel}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/pdfino-icon-256.webp" width={38} height={38} alt="" />
      Pdfino
    </Link>
  );
}
