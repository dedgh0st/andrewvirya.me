import type { Metadata } from "next";
import { Suspense } from "react";
import SiteShell from "@/components/layout/site-shell";
import ToolHeading from "@/components/tools/tool-heading";
import PasswordToolsShell from "./password-tools-shell";

export const metadata: Metadata = {
  title: "Password Tools | andrewvirya.me",
  description:
    "Check password guidelines, query HIBP Pwned Passwords, and generate secrets locally in your browser.",
};

export default function PasswordToolsPage() {
  return (
    <SiteShell>
      <section className="space-y-7">
        <ToolHeading title="Password Tools" />
        <Suspense
          fallback={
            <p className="text-sm text-muted-foreground">
              Loading password tools…
            </p>
          }
        >
          <PasswordToolsShell />
        </Suspense>
      </section>
    </SiteShell>
  );
}
