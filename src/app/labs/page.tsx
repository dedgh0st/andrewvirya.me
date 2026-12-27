import { GitBranchIcon, LayersIcon, MousePointerClickIcon } from "lucide-react";
import type { Metadata } from "next";
import DirectoryLink from "@/components/directory-link";
import { SafetyNote } from "@/components/labs/labs-header";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";

import { LABS } from "@/data/labs";

export const metadata: Metadata = {
  title: "Security Labs | andrewvirya.me",
  description:
    "Benign security awareness simulations and defensive research labs.",
};

export default function LabsPage() {
  return (
    <SiteShell>
      <section className="grid gap-4">
        <header className="space-y-1">
          <H1>Security Labs</H1>
          <P className="text-muted-foreground">
            Explore safe, isolated demonstrations of techniques seen in the
            wild, alongside practical defensive guidance.
          </P>
        </header>
        <SafetyNote title="Educational simulations only">
          These labs contain no malicious payloads or remote-access behavior.
          This site never executes commands on your device.
        </SafetyNote>
        {LABS.map((lab) => {
          const Icon =
            lab.vulnSlug === "clickjacking"
              ? LayersIcon
              : lab.vulnSlug === "clickfix"
                ? MousePointerClickIcon
                : GitBranchIcon;
          return (
            <DirectoryLink
              key={lab.labSlug}
              href={`/labs/${lab.vulnSlug}/${lab.labSlug}`}
              icon={Icon}
              title={lab.title}
              category={lab.category}
              description={lab.summary}
            />
          );
        })}
      </section>
    </SiteShell>
  );
}
