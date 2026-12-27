"use client";

import { ShieldCheckIcon, SparklesIcon } from "lucide-react";
import { useSearchParams } from "next/navigation";
import PassCheckTab from "@/components/tools/password/pass-check-tab";
import PassGenTab from "@/components/tools/password/pass-gen-tab";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { TooltipProvider } from "@/components/ui/tooltip";

export default function PasswordToolsShell() {
  const params = useSearchParams();
  const tab = params.get("tab") === "generate" ? "generate" : "check";

  function selectTab(value: string) {
    const url = new URL(window.location.href);
    if (value === "generate") url.searchParams.set("tab", "generate");
    else url.searchParams.delete("tab");
    window.history.replaceState(null, "", url);
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardContent>
          <TooltipProvider delayDuration={300}>
            <Tabs
              value={tab}
              onValueChange={selectTab}
              className="w-full gap-6"
            >
              <TabsList
                aria-label="Password tools"
                className="grid w-full grid-cols-2"
              >
                <TabsTrigger value="check">
                  <ShieldCheckIcon aria-hidden="true" />
                  Check
                </TabsTrigger>
                <TabsTrigger value="generate">
                  <SparklesIcon aria-hidden="true" />
                  Generate
                </TabsTrigger>
              </TabsList>
              <TabsContent value="check">
                <PassCheckTab />
              </TabsContent>
              <TabsContent value="generate">
                <PassGenTab />
              </TabsContent>
            </Tabs>
          </TooltipProvider>
        </CardContent>
      </Card>
      <details
        id="privacy-notes"
        className="text-left text-sm text-muted-foreground"
      >
        <summary className="cursor-pointer py-2 text-sm font-medium transition-colors hover:text-foreground">
          Privacy &amp; security details
        </summary>
        <div className="space-y-3 border bg-card p-4 leading-relaxed break-words">
          <p>
            Plaintext passwords are processed only in your browser. This tool
            does not send them to this site or persist them in browser storage,
            cookies, or URLs. Generated secrets also remain in your browser.
          </p>
          <p>
            A breach check runs only after you submit. Your browser computes a
            SHA-1 hash and sends only its first 5 uppercase hexadecimal
            characters to{" "}
            <code>https://api.pwnedpasswords.com/range/{"{PREFIX}"}</code> with
            the <code>Add-Padding: true</code> header. HIBP Pwned Passwords v3
            returns matching suffixes for local comparison; the full hash is
            never sent. See the{" "}
            <a
              href="https://haveibeenpwned.com/API/v3#PwnedPasswords"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-foreground"
            >
              HIBP specification
            </a>
            .
          </p>
          <p>
            Vercel Analytics records aggregate page visits only. No password
            values, hashes, or password-check events are sent to analytics.
          </p>
          <p>
            A clean result only means HIBP returned no match. It cannot
            guarantee that a password is safe or has never been exposed. Use
            unique passwords and a trusted password manager.
          </p>
        </div>
      </details>
    </div>
  );
}
