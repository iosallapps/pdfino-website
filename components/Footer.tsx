import AppStoreBadge from "@/components/ui/AppStoreBadge";
import BrandMark from "@/components/ui/BrandMark";

export type FooterLink = { href: string; label: string; hrefLang?: string; lang?: string };

export type FooterProps = {
  homePath: string;
  homeLabel: string;
  blurb: string;
  badgeAlt: string;
  /** The guides in the page's language, when there are any. */
  guides?: { heading: string; href: string; links: FooterLink[] };
  legal: { heading: string; links: FooterLink[] };
  support: { heading: string; links: FooterLink[] };
  /** "Official Pdfino." note, on the pages that have it (English and Romanian). */
  official?: { lead: string; note: string };
  madeBy: string;
};

const STUDIO_URL = "https://vistoapps.com";

function LinkList({ links }: { links: FooterLink[] }) {
  return (
    <ul>
      {links.map((link) => (
        <li key={link.href}>
          <a href={link.href} hrefLang={link.hrefLang} lang={link.lang}>
            {link.label}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function Footer({ homePath, homeLabel, blurb, badgeAlt, guides, legal, support, official, madeBy }: FooterProps) {
  return (
    <footer>
      <div className="container">
        <div className={`footer-content${guides ? " has-guides" : ""}`}>
          <div className="footer-section">
            <BrandMark href={homePath} label={homeLabel} />
            <p style={{ marginTop: 16 }}>{blurb}</p>
            <AppStoreBadge size="sm" alt={badgeAlt} />
          </div>
          {guides && (
            <nav className="footer-section" aria-label={guides.heading}>
              <h2>
                <a href={guides.href}>{guides.heading}</a>
              </h2>
              <LinkList links={guides.links} />
            </nav>
          )}
          <nav className="footer-section" aria-label={legal.heading}>
            <h2>{legal.heading}</h2>
            <LinkList links={legal.links} />
          </nav>
          <div className="footer-section">
            <h2>{support.heading}</h2>
            <LinkList links={support.links} />
          </div>
        </div>
        {official && (
          <p className="footer-note">
            <strong>{official.lead}</strong> {official.note}
          </p>
        )}
        <div className="footer-bottom">
          <span>&copy; 2026 Visto Apps, the brand of Darius Cirjan</span>
          <a href={STUDIO_URL}>{madeBy}</a>
        </div>
      </div>
    </footer>
  );
}
