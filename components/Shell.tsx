import Header, { type HeaderProps } from "@/components/Header";
import Footer, { type FooterProps } from "@/components/Footer";
import Overscroll from "@/components/Overscroll";

/** Fonts used above the fold, preloaded so the headline does not wait for the stylesheet. */
const PRELOAD_FONTS = ["/fonts/instrument-serif.woff2", "/fonts/inter.woff2"];

/** The <html> document: skip link, header, page, footer. SiteShell and GuideShell fill in the words. */
export default function Shell({
  htmlLang,
  skip,
  header,
  footer,
  children,
}: {
  htmlLang: string;
  skip: string;
  header: HeaderProps;
  footer: FooterProps;
  children: React.ReactNode;
}) {
  return (
    <html lang={htmlLang}>
      <body>
        {PRELOAD_FONTS.map((href) => (
          <link key={href} rel="preload" href={href} as="font" type="font/woff2" crossOrigin="anonymous" />
        ))}
        <div className="animated-bg" aria-hidden="true" />
        <a href="#main" className="skip-link">
          {skip}
        </a>
        <Header {...header} />
        <main id="main">{children}</main>
        <Footer {...footer} />
        <Overscroll />
      </body>
    </html>
  );
}
