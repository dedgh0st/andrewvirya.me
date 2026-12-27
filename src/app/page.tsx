import type { ReactNode } from "react";
import Certifications from "@/components/home/certification";
import Ctf from "@/components/home/ctf";
import Introduction from "@/components/home/introduction";
import Media from "@/components/home/media";
import Profile from "@/components/home/profile";
import Socials from "@/components/home/socials";
import Tools from "@/components/home/tools";
import SiteShell from "@/components/layout/site-shell";
import Reveal from "@/components/reveal";
import { H2 } from "@/components/typography";

function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal delay={0.05}>
      <section id={id} className="flex w-full flex-col items-start gap-4">
        <a href={`#${id}`}>
          <H2 className="underline underline-offset-4">{title}</H2>
        </a>
        {children}
      </section>
    </Reveal>
  );
}
export default function Home() {
  return (
    <SiteShell home>
      <Reveal delay={0.05}>
        <Profile />
      </Reveal>
      <Section id="whoami" title="Who Am I">
        <Introduction />
      </Section>
      <Section id="tools" title="Tools">
        <Tools />
      </Section>
      <Section id="ctf" title="CTF">
        <Ctf />
      </Section>
      <Section id="articles-media" title="Writing &amp; Media">
        <Media />
      </Section>
      <Section id="certifications" title="Certifications">
        <Certifications />
      </Section>
      <Section id="socials" title="Socials">
        <Socials />
      </Section>
    </SiteShell>
  );
}
