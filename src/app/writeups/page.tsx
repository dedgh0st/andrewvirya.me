import { ArrowRightIcon, ImagesIcon, ListChecksIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/site-shell";
import { WRITEUPS } from "@/data/writeups";
import Cover from "./cover";
import LegacyLinks from "./legacy-links";
import { studies } from "./studies";
import styles from "./writeups.module.css";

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
      <section aria-label="Security assessments" className={styles.index}>
        <header className={styles.heading}>
          <h1 className="page-title">Security Writeups</h1>
          <p>
            Notes from my web application assessments, with the evidence behind
            each finding and how I’d verify a fix.
          </p>
        </header>
        {WRITEUPS.map(({ slug, title, category, summary }, i) => {
          const { findings } = studies[slug];
          const count = findings.reduce(
            (total, finding) => total + finding.shots.length,
            0,
          );
          return (
            <article key={slug}>
              <Link
                className={styles.story}
                prefetch={false}
                href={`/writeups/${slug}`}
                aria-labelledby={slug}
              >
                <Cover slug={slug} eager={i === 0} />
                <div className={styles.details}>
                  <div className={styles.category}>
                    <span>0{i + 1}</span>
                    {category}
                    <span className={styles.arrow} aria-hidden="true">
                      Read <ArrowRightIcon size={15} />
                    </span>
                  </div>
                  <h2 id={slug}>{title}</h2>
                  <p>{summary}</p>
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
                </div>
              </Link>
            </article>
          );
        })}
      </section>
    </SiteShell>
  );
}
