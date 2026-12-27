import Link from "next/link";
import BackButton from "@/components/back-button";
import SiteShell from "@/components/layout/site-shell";
import { H1, P } from "@/components/typography";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <SiteShell>
      <div className="flex flex-col items-start gap-4">
        <H1>404 &#x2F;&#x2F; Page Not Found</H1>
        <P>The page you&apos;re looking for isn&apos;t here.</P>
        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button className="w-full sm:w-auto" asChild>
            <Link href="/">Home</Link>
          </Button>
          <BackButton />
        </div>
      </div>
    </SiteShell>
  );
}
