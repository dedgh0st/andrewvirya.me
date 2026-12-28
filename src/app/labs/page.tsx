import { ClipboardIcon, GitBranchIcon, LayersIcon } from "lucide-react";
import type { Metadata } from "next";
import DirectoryLink from "@/components/directory-link";
import { SafetyNote } from "@/components/labs/labs-header";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";

import { LABS } from "@/data/labs";

const labIcons = {
  clickjacking: LayersIcon,
  clickfix: ClipboardIcon,
  "git-exposure": GitBranchIcon,
};

export const metadata: Metadata = {
  title: "Security Labs | andrewvirya.me",
  description:
    "Benign security awareness simulations and defensive research labs.",
};

export default function LabsPage() {
  return (
    <SiteShell>
      <section className="grid gap-6">
        <header className="space-y-4">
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
        <div>
          {LABS.map((lab) => (
            <DirectoryLink
              key={lab.labSlug}
              icon={labIcons[lab.vulnSlug]}
              href={`/labs/${lab.vulnSlug}/${lab.labSlug}`}
              title={lab.title}
              category={lab.category}
              description={lab.summary}
            />
          ))}
        </div>
      </section>
    </SiteShell>
  );
}
