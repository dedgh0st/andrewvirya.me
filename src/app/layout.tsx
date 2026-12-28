import { GoogleTagManager } from "@next/third-parties/google";
import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import { Geist, Geist_Mono, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { PROFILE_URLS } from "@/data/socials";
import "./globals.css";
import PageTransition from "@/components/page-transition";
import SiteIntegrations from "@/components/site-integrations";
import { Toaster } from "@/components/ui/sonner";
import { cn } from "@/lib/utils";

const jetbrainsMonoHeading = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-heading",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrewvirya.me"),
  title: "Home | andrewvirya.me",
  description:
    "Andrew Virya Victorio's personal website and portfolio. Offensive Security Practitioner, Penetration Tester, and Cybersecurity Enthusiast.",
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Andrew Virya Victorio",
  givenName: "Andrew",
  familyName: "Victorio",
  alternateName: "dedgh0st",
  chineseName: "陈浩鑫",
  url: "https://andrewvirya.me",
  sameAs: PROFILE_URLS,
};

const onVercel = process.env.VERCEL === "1";

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full",
        "antialiased",
        geistSans.variable,
        geistMono.variable,
        jetbrainsMonoHeading.variable,
      )}
    >
      <body className="min-h-full flex flex-col">
        <script id="person-jsonld" type="application/ld+json">
          {JSON.stringify(personJsonLd)}
        </script>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange
        >
          <SiteIntegrations speedInsights={onVercel} />
          <PageTransition>{children}</PageTransition>
          {onVercel && <Analytics />}
          <GoogleTagManager gtmId="GTM-TLLMKK2P" />
          <Toaster position="top-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
