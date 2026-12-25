"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { GIT_DUMPER_URL } from "@/data/labs";

const flagDigest =
  "f866998238fac60c15b2c87fcd159af6f214a1f557d57479cab66e16d9695885";

const feedback = {
  idle: "",
  correct: "Correct! You found the Citrus Market flag.",
  incorrect: "That flag doesn’t match. Check the capitalization and braces.",
  error:
    "Flag verification is unavailable. Try a browser with Web Crypto support.",
};

export default function CitrusFlagChallenge() {
  const [result, setResult] = useState<keyof typeof feedback>("idle");
  const [checking, setChecking] = useState(false);

  async function checkFlag(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = event.currentTarget.querySelector("input");
    const answer = input?.value.trim();
    if (!answer || checking) return;

    setChecking(true);
    try {
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(answer),
      );
      const hex = Array.from(new Uint8Array(digest), (byte) =>
        byte.toString(16).padStart(2, "0"),
      ).join("");
      setResult(hex === flagDigest ? "correct" : "incorrect");
    } catch {
      setResult("error");
    } finally {
      setChecking(false);
    }
  }

  return (
    <section aria-labelledby="challenge" className="grid min-w-0 gap-3">
      <h2 id="challenge" className="font-heading text-xl font-semibold">
        Flag Challenge
      </h2>
      <form onSubmit={checkFlag} className="grid gap-3">
        <label htmlFor="citrus-flag" className="text-sm leading-6">
          What is the flag found in the extracted repository?
        </label>
        <details className="text-sm leading-6">
          <summary className="w-fit cursor-pointer font-mono text-red-500 underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500">
            Hint
          </summary>
          <p className="mt-2 border-l-2 border-red-500/40 pl-3 text-muted-foreground">
            The Citrus Market training files recovered with{" "}
            <a
              href={GIT_DUMPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-red-500 underline underline-offset-4 hover:text-red-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-red-500"
            >
              git-dumper
            </a>{" "}
            can differ from the files your browser loads. Look for a comment in
            the code that updates the cart.
          </p>
        </details>
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            id="citrus-flag"
            placeholder="flag{...}"
            required
            pattern=".*\S.*"
            autoCapitalize="off"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            maxLength={128}
            readOnly={checking}
            aria-invalid={result === "incorrect"}
            aria-describedby="flag-feedback"
            onChange={() => setResult("idle")}
            className="h-11 sm:flex-1 border-border bg-background px-3 font-mono text-base sm:text-sm"
          />
          <Button
            type="submit"
            variant="outline"
            disabled={checking}
            className="h-11 border-red-500/70 px-5 font-mono text-sm text-red-500 hover:border-red-500 hover:bg-red-500/10 hover:text-red-500"
          >
            Check flag
          </Button>
        </div>
        <output
          id="flag-feedback"
          htmlFor="citrus-flag"
          className={
            result === "correct"
              ? "text-sm text-emerald-700 dark:text-emerald-400"
              : result === "idle"
                ? "text-xs text-muted-foreground"
                : "text-sm text-red-600 dark:text-red-400"
          }
        >
          {feedback[result] || "Your browser checks the flag locally."}
        </output>
      </form>
    </section>
  );
}
