import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import styles from "./catalog.module.css";
import Cover from "./catalog-cover";

export function CatalogHeader({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children?: ReactNode;
}) {
  return (
    <header className={styles.heading}>
      <h1 className="page-title">{title}</h1>
      <p>{description}</p>
      {children}
    </header>
  );
}

type RowProps = {
  section: "labs" | "writeups";
  slug: string;
  href: string;
  index: number;
  category: string;
  title: string;
  summary: string;
  nested?: boolean;
  children?: ReactNode;
};

export function CatalogRow({
  section,
  slug,
  href,
  index,
  category,
  title,
  summary,
  nested,
  children,
}: RowProps) {
  const Heading = nested ? "h3" : "h2";
  return (
    <article>
      <Link
        className={styles.story}
        prefetch={false}
        href={href}
        aria-labelledby={slug}
      >
        <Cover slug={slug} section={section} eager={!nested && index === 0} />
        <div className={styles.details}>
          <div className={styles.category}>
            <span>{String(index + 1).padStart(2, "0")}</span>
            {category}
            <span className={styles.arrow} aria-hidden="true">
              {section === "labs" ? "Open lab" : "Read"}{" "}
              <ArrowRightIcon size={15} />
            </span>
          </div>
          <Heading id={slug}>{title}</Heading>
          <p>{summary}</p>
          {children}
        </div>
      </Link>
    </article>
  );
}
