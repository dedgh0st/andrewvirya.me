import type { Metadata } from "next";
import Link from "next/link";
import SiteShell from "@/components/layout/site-shell";
import { H1 } from "@/components/typography";

export const metadata: Metadata = {
  title: "Red team only | andrewvirya.me",
  robots: { index: false, follow: false },
};

export default function RedTeamOnly() {
  return (
    <SiteShell>
      <div className="grid justify-items-start gap-6">
        <H1>[!] NICE RECON. YOU FOUND THE HIDDEN ENDPOINT</H1>
        <code className="break-all select-all text-highlight">
          {"flag{r3c0n_1s_h4lf_th3_b4ttl3}"}
        </code>
        <Link href="/" className="underline underline-offset-4">
          Home
        </Link>
      </div>
    </SiteShell>
  );
}
