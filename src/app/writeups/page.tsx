import type { Metadata } from "next";
import { CatalogHeader } from "@/components/catalog";
import SiteShell from "@/components/layout/site-shell";
import LegacyLinks from "./legacy-links";
import WriteupList from "./writeup-list";

export const metadata: Metadata = {
  title: "Security Writeups | andrewvirya.me",
  description:
    "Web security case studies by Andrew Virya Victorio, with methodology, redacted screenshots and proposed fixes.",
  openGraph: {
    type: "website",
    siteName: "andrewvirya.me",
    title: "Security Writeups | Andrew Virya Victorio",
    description:
      "Three web security assessments, from payment integrity to access control and reflected XSS.",
    url: "/writeups",
  },
  twitter: {
    card: "summary_large_image",
    title: "Security Writeups | Andrew Virya Victorio",
    description:
      "Three web security assessments with redacted evidence and proposed fixes.",
  },
  alternates: { canonical: "/writeups" },
};

export default function WriteupsPage() {
  return (
    <SiteShell>
      <LegacyLinks />
      <section aria-label="Security assessments">
        <CatalogHeader
          title="Security Writeups"
          description="Notes from my web application assessments, with the evidence behind each finding and how I’d verify a fix."
        />
        <WriteupList />
      </section>
    </SiteShell>
  );
}
