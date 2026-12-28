import { ArrowRightIcon, MailIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ExternalLink from "@/components/external-link";
import SiteShell from "@/components/layout/site-shell";
import { H1, H2, P } from "@/components/typography";
import { Button } from "@/components/ui/button";
import WhoamiPrompt from "@/components/whoami-prompt";
import { MEDIA, PROFESSIONAL_LINKS } from "@/data/socials";

export const metadata: Metadata = {
  title: "About | Andrew Virya Victorio",
  description:
    "Andrew Virya Victorio, also known as dedgh0st, is an offensive security practitioner focused on web application security, penetration testing, and security research.",
};

export default function AboutPage() {
  return (
    <SiteShell>
      <article className="grid gap-12">
        <header className="profile">
          <WhoamiPrompt />
          <H1>Andrew Virya Victorio</H1>
          <P className="mt-4">
            I test web applications and help teams understand what a security
            finding means for the people who use their software.
          </P>
        </header>
        <section className="grid gap-4">
          <H2>How I work</H2>
          <P>
            I document what I tested, the evidence I found, and which parts of
            the application are affected.
          </P>
          <P>
            I explain the impact of each finding and how a team can check
            whether a fix worked.
          </P>
        </section>
        <section className="grid gap-3">
          <H2>Research and writing</H2>
          <P>
            I turn lessons from CTF challenges into walkthroughs on Medium. My
            write-ups cover the steps I took, why they worked, and what
            developers can learn from them.
          </P>
          <div className="flex gap-x-6 gap-y-1 flex-wrap items-center text-[13px] text-muted-foreground">
            <ExternalLink href={MEDIA.medium}>Read on Medium</ExternalLink>
            <Link href="/#certifications" className="forward-link">
              View certifications{" "}
              <ArrowRightIcon size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>
        <section>
          <H2>Find me around the web</H2>
          <div className="profile-links mt-2">
            {PROFESSIONAL_LINKS.map(({ href, label }) => (
              <ExternalLink href={href} key={href}>
                {label}
              </ExternalLink>
            ))}
          </div>
          <Button asChild className="mt-6">
            <a href="mailto:avv03@protonmail.com">
              <MailIcon aria-hidden="true" /> Get in touch
            </a>
          </Button>
        </section>
      </article>
    </SiteShell>
  );
}
