import type { Metadata } from "next";
import { CatalogHeader, CatalogRow } from "@/components/catalog";
import styles from "@/components/catalog.module.css";
import { SafetyNote } from "@/components/labs/labs-header";
import SiteShell from "@/components/layout/site-shell";
import { LABS } from "@/data/labs";

export const metadata: Metadata = {
  title: "Security Labs | andrewvirya.me",
  description:
    "Benign security awareness simulations and defensive research labs.",
};

const previews = {
  clickjacking: [
    "Clickjacking and hidden controls",
    "See how a click can land on a hidden control and how browser framing protections help.",
  ],
  clickfix: [
    "ClickFix and fake verification",
    "Learn to recognize a fake human verification prompt and practice responding safely.",
  ],
  "git-exposure": [
    "Exposed Git files at Citrus Market",
    "Explore a training repository and see why old versions of website files can expose private data.",
  ],
};

export default function LabsPage() {
  return (
    <SiteShell>
      <section className={styles.index} aria-label="Security labs">
        <CatalogHeader
          title="Security Labs"
          description="Explore browser security, social engineering and data exposure in isolated training environments."
        >
          <SafetyNote title="Educational simulations only">
            These labs contain no malicious payloads or remote-access behavior.
            This site never executes commands on your device.
          </SafetyNote>
        </CatalogHeader>
        {LABS.map(({ vulnSlug, labSlug, category }, index) => {
          const [title, summary] = previews[vulnSlug];
          return (
            <CatalogRow
              key={labSlug}
              section="labs"
              index={index}
              slug={vulnSlug}
              href={`/labs/${vulnSlug}/${labSlug}`}
              title={title}
              category={category.split(" / ")[0]}
              summary={summary}
            />
          );
        })}
      </section>
    </SiteShell>
  );
}
