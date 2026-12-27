import {
  ArrowRightIcon,
  BookOpenTextIcon,
  CrosshairIcon,
  ExternalLinkIcon,
  MailIcon,
  ShieldCheckIcon,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MEDIA, PROFESSIONAL_LINKS } from "@/data/socials";

export const metadata: Metadata = {
  title: "About | Andrew Virya Victorio",
  description:
    "Learn about Andrew Virya Victorio (dedgh0st), an offensive security practitioner focused on web application security, penetration testing, and security research.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <header className="flex flex-col items-start gap-4">
        <div className="flex flex-col items-start gap-1">
          <H1>I&apos;m Andrew Virya Victorio.</H1>
          <P className="font-mono text-muted-foreground">
            also known as dedgh0st
          </P>
        </div>
        <P className="leading-6">
          I test web applications and help teams understand what a security
          finding means for the people who use their software.
        </P>
      </header>

      <section aria-labelledby="practice-heading" className="space-y-4">
        <h2
          id="practice-heading"
          className="font-bold font-heading underline underline-offset-4"
        >
          How I work
        </h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Card className="border-border bg-card shadow-none ring-1 ring-foreground/10">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-heading text-sm">
                <CrosshairIcon aria-hidden="true" className="size-4" />
                Offensive security
              </CardTitle>
            </CardHeader>
            <CardContent>
              <P className="leading-6 text-muted-foreground">
                I document what I tested, the evidence I found, and which parts
                of the application are affected.
              </P>
            </CardContent>
          </Card>
          <Card className="border-border bg-card shadow-none ring-1 ring-foreground/10">
            <CardHeader className="pb-2">
              <CardTitle className="flex items-center gap-2 font-heading text-sm">
                <ShieldCheckIcon aria-hidden="true" className="size-4" />
                Defensive perspective
              </CardTitle>
            </CardHeader>
            <CardContent>
              <P className="leading-6 text-muted-foreground">
                I explain the impact of each finding and how a team can check
                whether its fix worked.
              </P>
            </CardContent>
          </Card>
        </div>
      </section>

      <section aria-labelledby="research-heading" className="space-y-4">
        <h2
          id="research-heading"
          className="font-bold font-heading underline underline-offset-4"
        >
          Research and writing
        </h2>
        <P className="leading-6">
          I turn lessons from CTF challenges into walkthroughs on Medium. My
          write-ups cover the steps I took, why they worked, and what developers
          can learn from them.
        </P>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          <Button className="w-full sm:w-auto" variant="outline" asChild>
            <Link href={MEDIA.medium} target="_blank" rel="noopener noreferrer">
              <BookOpenTextIcon aria-hidden="true" />
              Read my writing
              <ExternalLinkIcon aria-hidden="true" />
            </Link>
          </Button>
          <Button className="w-full sm:w-auto" variant="outline" asChild>
            <Link href="/#certifications">
              View certifications
              <ArrowRightIcon aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>

      <section aria-labelledby="links-heading" className="space-y-4">
        <h2
          id="links-heading"
          className="font-bold font-heading underline underline-offset-4"
        >
          Find me around the web
        </h2>
        <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap">
          {PROFESSIONAL_LINKS.map(({ label, href }) => (
            <Button
              key={label}
              className="w-full sm:w-auto"
              variant="outline"
              asChild
            >
              <Link href={href} target="_blank" rel="noopener noreferrer">
                {label}
                <ExternalLinkIcon aria-hidden="true" />
              </Link>
            </Button>
          ))}
        </div>
        <Button className="w-full sm:w-auto" asChild>
          <Link href="mailto:avv03@protonmail.com">
            <MailIcon aria-hidden="true" />
            Get in touch
          </Link>
        </Button>
      </section>
    </SiteShell>
  );
}
