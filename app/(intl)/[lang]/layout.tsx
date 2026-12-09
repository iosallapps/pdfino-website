import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { THEME_TOP } from "@/lib/constants";
import "../../globals.css";
import GuideShell from "@/components/GuideShell";
import { INTL_LANGS, langFromSegment, segmentOf } from "@/lib/guideLocales";
import { SITE } from "@/lib/content";

// Root layout for the guide languages that have no home page of their own (/de/, /ja/, /pt-br/...).

export const dynamicParams = false;

export function generateStaticParams() {
  return INTL_LANGS.map((lang) => ({ lang: segmentOf(lang) }));
}

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  applicationName: "Pdfino",
  authors: [{ name: "Visto Apps", url: "https://vistoapps.com" }],
  itunes: { appId: SITE.appStoreId },
  icons: {
    icon: [
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-512.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: THEME_TOP, colorScheme: "dark" };

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const lang = langFromSegment((await params).lang);
  if (!lang) notFound();
  return <GuideShell lang={lang}>{children}</GuideShell>;
}
