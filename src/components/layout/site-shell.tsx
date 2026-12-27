import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import ConsoleBanner from "@/components/console-banner";
import Navigation from "@/components/layout/navigation";
import ThemeSwitcher from "@/components/layout/theme-switcher";
import { P } from "@/components/typography";
import { NAVIGATION } from "@/data/navigations";
import { cn } from "@/lib/utils";

export default function SiteShell({
  children,
  home = false,
  wide = false,
}: {
  children: ReactNode;
  home?: boolean;
  wide?: boolean;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-red-500/5 via-background to-rose-500/10 font-sans">
      <Link
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:text-foreground focus:outline focus:outline-offset-2 focus:outline-ring"
      >
        Skip to content
      </Link>
      {home && <ConsoleBanner />}
      <main
        id="main-content"
        className={cn(
          "flex w-full max-w-3xl flex-1 flex-col gap-16 px-4 py-16 sm:px-16 sm:py-32",
          home && "items-start justify-between",
          wide && "max-w-6xl gap-8 py-8 sm:py-12",
        )}
      >
        <div className="flex w-full items-center justify-between gap-2">
          <nav
            aria-label="Main navigation"
            className="flex flex-wrap items-center gap-2 max-[390px]:gap-1 max-[390px]:[&_a]:text-xs"
          >
            {NAVIGATION.map((nav, idx) => (
              <Fragment key={nav.name}>
                <Navigation name={nav.name} href={nav.href} />
                {idx < NAVIGATION.length - 1 && (
                  <span className="text-muted-foreground" aria-hidden="true">
                    /
                  </span>
                )}
              </Fragment>
            ))}
          </nav>
          <ThemeSwitcher />
        </div>
        {children}
      </main>
      <footer
        className={cn(
          "flex flex-col w-full max-w-3xl items-center border-t px-4 py-6 text-sm text-muted-foreground sm:px-16",
          wide && "max-w-6xl",
        )}
      >
        {home && (
          <pre
            role="img"
            aria-label="dedghost text art"
            className="mb-6 w-full whitespace-pre font-mono text-[clamp(0.55rem,2.7vw,1.25rem)] leading-tight"
          >
            {[
              "▗▄▄▄  ▗▞▀▚▖   ▐▌ ▗▄▄▖▐▌   ▄▀▀▚▖ ▄▄▄  ■",
              "▐▌  █ ▐▛▀▀▘   ▐▌▐▌   ▐▌   █  ▐▌▀▄▄▗▄▟▙▄▖",
              "▐▌  █ ▝▚▄▄▖▗▞▀▜▌▐▌▝▜▌▐▛▀▚▖█  ▐▌▄▄▄▀ ▐▌",
              "▐▙▄▄▀      ▝▚▄▟▌▝▚▄▞▘▐▌ ▐▌▀▄▄▞▘     ▐▌",
              "                                    ▐▌",
            ].join("\n")}
          </pre>
        )}
        <div className="flex w-full flex-wrap items-center justify-between gap-2">
          {home && (
            <P>
              Design inspos from{" "}
              <Link
                href="https://shadcn.com/"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                ShadCN
              </Link>
            </P>
          )}
          <P>© 2026 Andrew Virya Victorio</P>
          <Link
            href="#main-content"
            className="underline underline-offset-4 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
          >
            Back to top ↑
          </Link>
        </div>
      </footer>
    </div>
  );
}
