import { ImagesIcon, ListChecksIcon } from "lucide-react";
import { CatalogRow } from "@/components/catalog";
import styles from "@/components/catalog.module.css";
import { WRITEUPS } from "@/data/writeups";
import { studies } from "./studies";

export default function WriteupList({ latest = false }: { latest?: boolean }) {
  const entries = latest ? WRITEUPS.slice(0, 3) : WRITEUPS;
  return (
    <div className={styles.index}>
      {entries.map(({ slug, title, category, summary }, i) => {
        const { findings } = studies[slug];
        const count = findings.reduce(
          (total, finding) => total + finding.shots.length,
          0,
        );
        return (
          <CatalogRow
            key={slug}
            section="writeups"
            slug={slug}
            title={title}
            category={category}
            summary={summary}
            index={i}
            href={`/writeups/${slug}`}
            nested={latest}
          >
            <div className={styles.stats}>
              <span>
                <ListChecksIcon size={15} aria-hidden="true" />
                {findings.length}{" "}
                {findings.length === 1 ? "finding" : "findings"}
              </span>
              <span>
                <ImagesIcon size={14} aria-hidden="true" />
                {count} screenshots
              </span>
            </div>
          </CatalogRow>
        );
      })}
    </div>
  );
}
