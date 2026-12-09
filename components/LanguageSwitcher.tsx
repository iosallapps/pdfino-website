import type { GuideLang, Translation } from "@/lib/guideLocales";

/** Links to the same page in the other languages it exists in. */
export default function LanguageSwitcher({ current, label, translations }: { current: GuideLang; label: string; translations: Translation[] }) {
  if (translations.length < 2) return null;
  return (
    <nav className="guide-langs" aria-label={label}>
      <span className="guide-langs-label">{label}</span>
      <ul>
        {translations.map((t) => (
          <li key={t.lang}>
            {t.lang === current ? (
              <span aria-current="true" lang={t.hreflang}>
                {t.nativeName}
              </span>
            ) : (
              <a href={t.path} hrefLang={t.hreflang} lang={t.hreflang}>
                {t.nativeName}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
