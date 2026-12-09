import type { Metadata } from "next";
import GuidesIndexPage from "@/components/GuidesIndexPage";
import { guidesIndexMetadata } from "@/lib/guideRoutes";

export const metadata: Metadata = guidesIndexMetadata("en");

export default function Page() {
  return <GuidesIndexPage lang="en" />;
}
