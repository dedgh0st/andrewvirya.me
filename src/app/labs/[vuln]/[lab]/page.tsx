import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import CitrusFlagChallenge from "@/components/labs/citrus-flag-challenge";
import { SafetyNote } from "@/components/labs/labs-header";
import SiteShell from "@/components/layout/site-shell";
import { Button } from "@/components/ui/button";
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
    <SiteShell>
      <Suspense fallback={<LabBriefingFallback />}>
        <LabBriefingContent params={params} />
      </Suspense>
    </SiteShell>
  );
}

async function LabBriefingContent({ params }: LabPageProps) {
  const { vuln, lab } = await params;
  const entry = getLab(vuln, lab);

  if (!entry) {
    notFound();
  }

  const index = LABS.indexOf(entry);
  const previous = LABS[index - 1];
  const next = LABS[index + 1];
  const external = "externalDemo" in entry ? entry.externalDemo : undefined;
  const demoHref = `/labs/${entry.vulnSlug}/${entry.labSlug}/demo`;

  return (
    <article className="grid min-w-0 gap-10 text-sm">
      <Link
        href="/labs"
        className="inline-flex w-fit items-center gap-2 text-sm font-medium text-primary underline underline-offset-4 dark:text-primary-foreground"
      >
        <ArrowLeftIcon aria-hidden="true" className="size-4" /> Back to Labs
      </Link>
      <header className="grid justify-items-start gap-4">
        <p className="font-mono text-xs text-muted-foreground">
          {entry.category}
        </p>
        <h1 className="font-heading font-bold text-lg">{entry.title}</h1>
        <p className="leading-6">{entry.summary}</p>
        {!external && (
          <Button asChild className="mt-2">
            <Link href={demoHref}>
              Open demo
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        )}
      </header>

      <SafetyNote title="Lab scope">
        {external?.scope ??
          "This is a benign educational simulation for security awareness and defensive research. The site does not execute commands or establish remote access."}
      </SafetyNote>

      <section aria-labelledby="how-it-works">
        <h2
          id="how-it-works"
          className="font-heading font-bold text-base underline underline-offset-4"
        >
          {external ? "What causes the exposure?" : "How it works"}
        </h2>
        <ol className="mt-3 grid pl-5 list-outside list-decimal gap-2 leading-6">
          {entry.howItWorks.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </section>

      {external && (
        <section aria-labelledby="impact" className="grid gap-3">
          <h2
            id="impact"
            className="font-heading font-bold text-base underline underline-offset-4"
          >
            Potential impact
          </h2>
          <p className="leading-6">{external.impact}</p>
          <Button className="w-fit" asChild>
            <a href={external.url} target="_blank" rel="noopener noreferrer">
              Open {external.name}
              <span className="sr-only"> (opens in a new tab)</span>
              <ArrowUpRightIcon aria-hidden="true" className="size-4" />
            </a>
          </Button>
        </section>
      )}

      {entry.labSlug === "citrus-market" && <CitrusFlagChallenge />}

      <section aria-labelledby="mitigation">
        <h2
          id="mitigation"
          className="font-heading font-bold text-base underline underline-offset-4"
        >
          Defensive measures
        </h2>
        <ul className="mt-3 grid pl-5 list-outside list-disc gap-2 leading-6">
          {entry.mitigation.map((control) => (
            <li key={control}>{control}</li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="references">
        <h2
          id="references"
          className="font-heading font-bold text-base underline underline-offset-4"
        >
          Research references
        </h2>
        <ul className="mt-3 grid gap-2 text-sm leading-6">
          {entry.references.map((reference) => (
            <li key={reference.url}>
              <a
                href={reference.url}
                target="_blank"
                rel="noreferrer"
                className="text-primary underline underline-offset-4 dark:text-primary-foreground"
              >
                {reference.title}
              </a>
            </li>
          ))}
        </ul>
      </section>
      <nav
        aria-label="More labs"
        className="flex flex-wrap justify-between gap-4 border-t pt-5"
      >
        {previous && (
          <Link
            href={`/labs/${previous.vulnSlug}/${previous.labSlug}`}
            rel="prev"
            className="inline-flex items-center gap-2 underline underline-offset-4"
          >
            <ArrowLeftIcon aria-hidden="true" size={15} />
            Previous lab<span className="sr-only"> {previous.title}</span>
          </Link>
        )}
        {next && (
          <Link
            href={`/labs/${next.vulnSlug}/${next.labSlug}`}
            rel="next"
            className="ml-auto inline-flex items-center gap-2 underline underline-offset-4"
          >
            Next lab<span className="sr-only"> {next.title}</span>
            <ArrowRightIcon aria-hidden="true" size={15} />
          </Link>
        )}
      </nav>
    </article>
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
