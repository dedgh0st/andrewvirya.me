import { ArrowUpIcon } from "lucide-react";
import { type ReactNode, Suspense } from "react";
import ConsoleBanner from "@/components/console-banner";
import Socials from "@/components/home/socials";
import { getLatestArticles } from "@/lib/medium";
import Navigation from "./navigation";
import QuickNavigation from "./quick-navigation";
import ThemeSwitcher from "./theme-switcher";

async function Search() {
  const articles = await getLatestArticles();
  return (
    <QuickNavigation
      articles={articles.map(({ title, url }) => ({ title, url }))}
    />
  );
}

export default function SiteShell({
  children,
  home = false,
}: {
  children: ReactNode;
  home?: boolean;
}) {
  return (
    <div id="top" className="site-shell">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:z-50 focus:bg-background focus:p-2"
      >
        Skip to content
      </a>
      {home && <ConsoleBanner />}
      <header className="site-topbar">
        <Suspense fallback={<div />}>
          <Navigation />
        </Suspense>
        <div className="site-actions">
          <Suspense fallback={<span className="w-9" />}>
            <Search />
          </Suspense>
          <ThemeSwitcher />
        </div>
      </header>
      <main id="main-content" className="min-w-0 flex-1">
        {children}
      </main>
      <footer className="site-footer">
        <Socials />
        <div className="copyright">
          <span>© 2026 Andrew Virya Victorio</span>
          <a href="#top">
            Back to top <ArrowUpIcon size={14} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </div>
  );
}
