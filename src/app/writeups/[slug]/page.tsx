import { ArrowLeftIcon, ArrowRightIcon, EyeOffIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import styles from "@/components/catalog.module.css";
import Cover from "@/components/catalog-cover";
import SiteShell from "@/components/layout/site-shell";
import { getWriteup, WRITEUPS } from "@/data/writeups";
import { Evidence } from "../evidence";
import { studies } from "../studies";
import CopyLink from "./copy-link";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return WRITEUPS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = getWriteup((await params).slug);
  if (!entry) notFound();
  const url = `/writeups/${entry.slug}`;
  return {
    title: `${entry.title} | Security Writeups`,
    description: entry.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: entry.title,
      description: entry.summary,
      url,
      authors: ["Andrew Virya Victorio"],
    },
  };
}

export default function Writeup(props: Props) {
  return (
    <SiteShell>
      <Suspense fallback={<output>Loading writeup…</output>}>
        <Article {...props} />
      </Suspense>
    </SiteShell>
  );
}

async function Article({ params }: Props) {
  const entry = getWriteup((await params).slug);
  if (!entry) notFound();
  const { slug, title, category } = entry;
  const { intro, methodology, findings } = studies[slug];
  const index = WRITEUPS.indexOf(entry);
  const next = WRITEUPS[(index + 1) % WRITEUPS.length];

  return (
    <article className={styles.article}>
      <div className={styles.tools}>
        <Link href="/writeups">
          <ArrowLeftIcon size={16} aria-hidden="true" />
          All writeups
        </Link>
        <CopyLink />
      </div>
      <header className={styles.intro}>
        <div>
          <div className={styles.category}>
            <span>0{index + 1}</span>
            {category}
          </div>
          <h1 className="page-title">{title}</h1>
          <p>{intro}</p>
        </div>
        <Cover slug={slug} eager />
      </header>
      <nav className={styles.contents} aria-label="On this page">
        <a href="#methodology">
          <span aria-hidden="true">#</span>Methodology
        </a>
        <a href="#findings">
          <span aria-hidden="true">#</span>Findings
        </a>
        <a href="#retest">
          <span aria-hidden="true">#</span>Retest plan
        </a>
      </nav>
      <section aria-labelledby="methodology" className={styles.chapter}>
        <h2 id="methodology">
          <span aria-hidden="true">#</span>Methodology
        </h2>
        <ol className={styles.steps}>
          {methodology.map(([step, detail], position) => (
            <li key={step}>
              <span aria-hidden="true">0{position + 1}</span>
              <div>
                <h3>{step}</h3>
                <p>{detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section aria-labelledby="findings" className={styles.chapter}>
        <h2 id="findings">
          <span aria-hidden="true">#</span>Findings
        </h2>
        <div className={styles.notice}>
          <EyeOffIcon aria-hidden="true" size={15} />
          Names and sensitive data are redacted.
        </div>
        {findings.map((finding) => (
          <section key={finding.title} className={styles.finding}>
            <h3>
              {finding.title}
              {"risk" in finding && (
                <span data-risk={finding.risk}>{finding.risk} risk</span>
              )}
            </h3>
            <p>{finding.evidence}</p>
            <Evidence shots={finding.shots} />
          </section>
        ))}
      </section>
      <section aria-labelledby="retest" className={styles.chapter}>
        <h2 id="retest">
          <span aria-hidden="true">#</span>Retest plan
        </h2>
        <p>
          These are the checks I’d run after a fix. I haven’t verified the
          results.
        </p>
        {findings.map(({ title, check }) => (
          <div key={title} className={styles.check}>
            <h3>{title}</h3>
            <p>{check}</p>
          </div>
        ))}
      </section>
      <Link className={styles.next} href={`/writeups/${next.slug}`}>
        <Cover slug={next.slug} />
        <div>
          <span>Next writeup</span>
          <strong>{next.title}</strong>
        </div>
        <ArrowRightIcon size={20} aria-hidden="true" />
      </Link>
    </article>
  );
}
