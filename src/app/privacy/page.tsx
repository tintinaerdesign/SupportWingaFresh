import type { Metadata } from "next";
import { PrivacyDocument } from "@/components/privacy-document";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "WingaFresh Privacy Policy. Last updated December 6, 2026. Explains how WingaFresh collects, uses, stores, and protects information.",
};

export default function PrivacyPage() {
  return (
    <SiteShell current="/privacy">
      <PrivacyDocument />
    </SiteShell>
  );
}
