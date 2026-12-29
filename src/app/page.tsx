import { ArrowRightIcon } from "lucide-react";
import Link from "next/link";
import Certifications from "@/components/home/certification";
import Ctf from "@/components/home/ctf";
import Media from "@/components/home/media";
import Profile from "@/components/home/profile";
import Tools from "@/components/home/tools";
import SiteShell from "@/components/layout/site-shell";
import { H2 } from "@/components/typography";
import WriteupList from "./writeups/writeup-list";

export default function Home() {
  return (
    <SiteShell home>
      <div className="home">
        <Profile />
        <section id="latest-writeups">
          <div className="section-heading">
            <H2>Latest Writeups</H2>
            <Link
              href="/writeups"
              className="forward-link min-h-11 text-xs text-muted-foreground"
            >
              View all <ArrowRightIcon size={14} aria-hidden="true" />
            </Link>
          </div>
          <WriteupList latest />
        </section>
        <Media />
        <section id="tools">
          <H2>Tools</H2>
          <Tools />
        </section>
        <section id="ctf">
          <H2>CTF profiles</H2>
          <Ctf />
        </section>
        <section id="certifications">
          <H2>Certifications</H2>
          <Certifications />
        </section>
      </div>
    </SiteShell>
  );
}
