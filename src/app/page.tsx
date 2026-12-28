import Certifications from "@/components/home/certification";
import Ctf from "@/components/home/ctf";
import Media from "@/components/home/media";
import Profile from "@/components/home/profile";
import Tools from "@/components/home/tools";
import SiteShell from "@/components/layout/site-shell";
import { H2 } from "@/components/typography";

export default function Home() {
  return (
    <SiteShell home>
      <div className="home">
        <Profile />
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
