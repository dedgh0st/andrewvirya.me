"use client";

import {
  CircleCheckIcon,
  CircleIcon,
  InfoIcon,
  ShieldAlertIcon,
  TriangleAlertIcon,
  XIcon,
} from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePasswordCheck } from "@/hooks/use-password-check";
import { guidelines } from "@/lib/password/check";

export default function PassCheckTab() {
  const {
    password,
    changePassword,
    checkPassword,
    isChecking,
    result,
    borderColor,
    inputRef,
  } = usePasswordCheck();
  return (
    <div className="space-y-5">
      <section aria-labelledby="breach-check-heading" className="space-y-3">
        <div>
          <div className="flex items-center gap-1">
            <h2
              id="breach-check-heading"
              className="font-heading text-sm font-semibold text-foreground"
            >
              Breach check
            </h2>
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Privacy information"
                  className="h-6 w-6 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <InfoIcon aria-hidden="true" className="size-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent className="max-w-sm whitespace-normal text-left">
                <div className="space-y-2">
                  <p>
                    Plaintext passwords stay in your browser and are not
                    persisted in storage, cookies, or URLs.
                  </p>
                  <p>
                    On submit, HIBP receives only the first 5 uppercase SHA-1
                    hex characters with <code>Add-Padding: true</code>. No full
                    hash is sent.
                  </p>
                  <p>
                    Vercel Analytics records aggregate page visits only. No
                    password values or check events are sent.
                  </p>
                </div>
              </TooltipContent>
            </Tooltip>
          </div>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Check whether a password has appeared in a known breach.
          </p>
        </div>

        <form onSubmit={checkPassword} className="space-y-3">
          <Label htmlFor="pass-check-input" className="sr-only">
            Password to check
          </Label>
          <div className="relative">
            <Input
              ref={inputRef}
              id="pass-check-input"
              type="password"
              autoComplete="new-password"
              data-lpignore="true"
              data-1p-ignore="true"
              value={password}
              onChange={(event) => changePassword(event.target.value)}
              placeholder="Enter a password to check"
              className={`h-9 w-full border bg-background py-2 pr-12 pl-3 font-mono text-base sm:text-sm text-foreground placeholder:text-muted-foreground focus-visible:border-red-500 focus-visible:ring-red-500 ${borderColor}`}
            />
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  aria-label="Clear password"
                  onClick={() => changePassword("")}
                  className="absolute top-1/2 right-2 h-7 w-7 -translate-y-1/2 text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <XIcon aria-hidden="true" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Clear</TooltipContent>
            </Tooltip>
          </div>
          <Button
            type="submit"
            disabled={!password || isChecking}
            className="w-full"
          >
            {isChecking ? "Checking…" : "Check for breaches"}
          </Button>
        </form>

        <div aria-live="polite" className="text-sm empty:hidden">
          {result?.kind === "found" && (
            <Alert
              role="status"
              className="border-red-300 bg-red-50 [&>svg]:text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:[&>svg]:text-red-400"
            >
              <ShieldAlertIcon aria-hidden="true" />
              <AlertDescription className="text-red-800 dark:text-red-300">
                Appeared {result.count.toLocaleString()} times in security
                breaches
              </AlertDescription>
            </Alert>
          )}
          {result?.kind === "clean" && (
            <Alert
              role="status"
              className="border-emerald-300 bg-emerald-50 [&>svg]:text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/30 dark:[&>svg]:text-emerald-400"
            >
              <CircleCheckIcon aria-hidden="true" />
              <AlertDescription className="text-emerald-800 dark:text-emerald-300">
                No match found in the breach corpus (0 times).
              </AlertDescription>
            </Alert>
          )}
          {result?.kind === "error" && (
            <Alert
              role="alert"
              variant="destructive"
              className="[&>svg]:text-red-700 dark:[&>svg]:text-red-400"
            >
              <TriangleAlertIcon aria-hidden="true" />
              <AlertDescription>{result.message}</AlertDescription>
            </Alert>
          )}
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          A clean result means HIBP found no match. Always use a unique password
          for each account.
        </p>
      </section>

      <section
        aria-labelledby="password-guidelines-heading"
        className="space-y-3 border-t border-border pt-4"
      >
        <div>
          <h2
            id="password-guidelines-heading"
            className="font-heading text-sm font-semibold text-foreground"
          >
            Password guidelines
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            These checks update as you type. A breach check runs only when you
            submit.
          </p>
        </div>
        <ul className="grid gap-3 text-sm text-foreground sm:grid-cols-2">
          {guidelines.map(({ label, test }) => {
            const passed = password.length > 0 && test(password);
            return (
              <li key={label} className="flex items-center gap-2">
                {passed ? (
                  <CircleCheckIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-emerald-700 dark:text-emerald-400"
                  />
                ) : (
                  <CircleIcon
                    aria-hidden="true"
                    className="size-4 shrink-0 text-muted-foreground"
                  />
                )}
                <span className="sr-only">{passed ? "Met" : "Not met"}</span>
                <span>{label}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
