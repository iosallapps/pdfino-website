import type { Metadata } from "next";
import GuidesIndexPage from "@/components/GuidesIndexPage";
import { guidesIndexMetadata } from "@/lib/guideRoutes";

export const metadata: Metadata = guidesIndexMetadata("ro");

export default function Page() {
  return <GuidesIndexPage lang="ro" />;
}
