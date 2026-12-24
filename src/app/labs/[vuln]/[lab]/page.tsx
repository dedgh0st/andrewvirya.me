import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ArrowUpRightIcon,
  DownloadIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import LabsHeader from "@/components/labs/labs-header";
import { getLab, LABS } from "@/data/labs";

type LabPageProps = {
  params: Promise<{ vuln: string; lab: string }>;
};

export function generateStaticParams() {
  return LABS.map(({ vulnSlug, labSlug }) => ({
    vuln: vulnSlug,
    lab: labSlug,
  }));
}

export async function generateMetadata({
  params,
}: LabPageProps): Promise<Metadata> {
  const { vuln, lab } = await params;
  const entry = getLab(vuln, lab);

  if (!entry) {
    return { title: "Lab Not Found | andrewvirya.me" };
  }

  return {
    title: `${entry.title} | Security Labs`,
    description: entry.summary,
  };
}

export default function LabBriefingPage({ params }: LabPageProps) {
  return (
    <main className="min-h-screen bg-linear-to-br from-red-500/5 via-background to-rose-500/10">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-8 px-4 py-8 sm:px-16 sm:py-12">
        <LabsHeader />

        <Suspense fallback={<LabBriefingFallback />}>
          <LabBriefingContent params={params} />
        </Suspense>
      </div>
    </main>
  );
}

async function LabBriefingContent({ params }: LabPageProps) {
  const { vuln, lab } = await params;
  const entry = getLab(vuln, lab);

  if (!entry) {
    notFound();
  }

  const external = "externalDemo" in entry ? entry.externalDemo : undefined;
  const demoHref = `/labs/${entry.vulnSlug}/${entry.labSlug}/demo`;

  const demoClassName =
    "group inline-flex min-h-12 w-fit items-center gap-4 border border-red-500/70 px-5 font-mono text-sm text-red-500 transition-colors hover:border-red-500 hover:bg-red-500/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500";

  return (
    <article className="grid min-w-0 gap-8">
      <Link
        href="/labs"
        className="inline-flex w-fit items-center gap-2 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
      >
        <ArrowLeftIcon aria-hidden="true" className="size-4" />
        Back to Labs
      </Link>

      <header className="grid gap-3 border-b border-border pb-8">
        <p className="font-mono text-xs uppercase tracking-widest text-red-500">
          {entry.vulnSlug} / {entry.category}
        </p>
        <h1 className="font-heading text-3xl font-semibold tracking-tight">
          {entry.title}
        </h1>
        <p className="text-sm leading-6 text-muted-foreground">
          {entry.summary}
        </p>
        {!external && (
          <Link href={demoHref} className={demoClassName}>
            Open demo
            <ArrowRightIcon
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        )}
      </header>

      <aside
        aria-label="Lab safety disclaimer"
        className="border border-red-500/40 bg-red-500/10 p-4 text-sm leading-6"
      >
        <p className="font-mono font-semibold text-red-500">
          Safe scope boundary
        </p>
        <p className="mt-1 text-muted-foreground">
          {external?.scope ??
            "This is a benign educational simulation for security awareness and defensive research. The site does not execute commands or establish remote access."}
        </p>
      </aside>

      <section aria-labelledby="how-it-works">
        <h2 id="how-it-works" className="font-heading text-xl font-semibold">
          {external ? "What Causes the Exposure?" : "How It Works"}
        </h2>
        <ol className="mt-3 grid list-inside list-decimal gap-2 text-sm leading-6 text-muted-foreground">
          {entry.howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {external && (
        <section aria-labelledby="impact" className="grid gap-3">
          <h2 id="impact" className="font-heading text-xl font-semibold">
            Potential Impact
          </h2>
          <p className="text-sm leading-6 text-muted-foreground">
            {external.impact}
          </p>
          <a
            href={external.url}
            target="_blank"
            rel="noopener noreferrer"
            className={demoClassName}
          >
            Open {external.name}
            <span className="sr-only"> (opens in a new tab)</span>
            <ArrowUpRightIcon aria-hidden="true" className="size-4" />
          </a>
        </section>
      )}

      {entry.labSlug === "citrus-market" && <CitrusHistoryExercise />}

      <section aria-labelledby="mitigation">
        <h2 id="mitigation" className="font-heading text-xl font-semibold">
          Defensive Mitigation
        </h2>
        <ul className="mt-3 grid list-inside list-disc gap-2 text-sm leading-6 text-muted-foreground">
          {entry.mitigation.map((control) => (
            <li key={control}>{control}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="references">
        <h2 id="references" className="font-heading text-xl font-semibold">
          Research References
        </h2>
        <ul className="mt-3 grid gap-2 text-sm leading-6">
          {entry.references.map((reference) => (
            <li key={reference.url}>
              <a
                href={reference.url}
                target="_blank"
                rel="noreferrer"
                className="text-red-500 underline underline-offset-4 hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
              >
                {reference.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}

function CitrusHistoryExercise() {
  return (
    <section aria-labelledby="history" className="grid min-w-0 gap-3">
      <h2 id="history" className="font-heading text-xl font-semibold">
        Inspect the Three Commits
      </h2>
      <p className="text-sm leading-6 text-muted-foreground">
        Tools such as <code>git-dumper</code> can reconstruct a repository from
        accessible Git files. This exercise gives you the same training history
        in a Git bundle so you can inspect it offline.
      </p>
      <a
        href="/labs/citrus-market.bundle"
        download
        className="inline-flex w-fit items-center gap-2 text-sm text-red-500 underline underline-offset-4 hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
      >
        <DownloadIcon aria-hidden="true" className="size-4" />
        Download citrus-market.bundle
      </a>
      <p className="text-sm leading-6 text-muted-foreground">
        In the folder where you saved the bundle, run these commands with Git.
        Which commit introduced the shopping basket?
      </p>
      <pre className="whitespace-pre-wrap break-words border border-border bg-muted/50 p-4 font-mono text-xs leading-6 sm:text-sm">
        <code>{`git clone ./citrus-market.bundle shop
git -C shop log --oneline --stat`}</code>
      </pre>
      <details className="text-sm leading-6">
        <summary className="w-fit cursor-pointer font-medium underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500">
          Check your answer
        </summary>
        <p className="mt-2 text-muted-foreground">
          Commit <code>2059ae8</code> added the basket and totals. The previous
          commit, <code>707b1ea</code>, already had the catalog and ingredient
          search. Both versions are still readable in the history.
        </p>
      </details>
    </section>
  );
}

function LabBriefingFallback() {
  return (
    <article
      aria-busy="true"
      className="grid gap-8"
      aria-label="Loading lab briefing"
      aria-live="polite"
    >
      <div className="grid gap-3">
        <p className="font-mono text-xs text-muted-foreground">
          Loading lab briefing…
        </p>
        <div
          aria-hidden="true"
          className="h-9 w-3/4 animate-pulse bg-muted/70 motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="h-16 w-full animate-pulse bg-muted/40 motion-reduce:animate-none"
        />
      </div>
      <div className="grid gap-3">
        <div
          aria-hidden="true"
          className="h-6 w-40 animate-pulse bg-muted/70 motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="h-20 w-full animate-pulse bg-muted/40 motion-reduce:animate-none"
        />
      </div>
      <div className="grid gap-3">
        <div
          aria-hidden="true"
          className="h-6 w-48 animate-pulse bg-muted/70 motion-reduce:animate-none"
        />
        <div
          aria-hidden="true"
          className="h-20 w-full animate-pulse bg-muted/40 motion-reduce:animate-none"
        />
      </div>
    </article>
  );
}
