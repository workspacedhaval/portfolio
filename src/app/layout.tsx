import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@/components/analytics/analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { JsonLd } from "@/components/json-ld";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig } from "@/config/site";
import { personJsonLd } from "@/lib/seo";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});
const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  display: "swap",
  weight: "400",
  style: ["normal", "italic"],
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
  weight: ["400", "500"],
  preload: false,
});

/** Defaults for every route, including the 404 page. Indexable pages add the rest with `pageMetadata`. */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: siteConfig.title, template: `%s | ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  /** Google Search Console ownership. Keep both: removing a tag can end that property's verification. */
  verification: {
    google: [
      "ic3OIByqt1X1XLVdvxdMqQW2BODxOB6B09c1bw32dnk", // dhavalparmar.netlify.app
      "FaWUiMu6c9M3dGTwdJE9SU8e4qFlfx-7_gFpicZSD_E", // dhavalparmar.vercel.app
    ],
  },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#050505",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const { gaId } = siteConfig.analytics;
  return (
    <html
      lang="en"
      className={`${inter.variable} ${bricolage.variable} ${instrument.variable} ${jetbrainsMono.variable} bg-background`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh overflow-x-clip">
        <noscript>
          {/* Without JavaScript there is no observer, so show everything immediately. */}
          <style>{`[data-reveal],[data-reveal-item],[data-word],[data-reveal-line]{opacity:1!important;transform:none!important}.motif [data-draw]{stroke-dashoffset:0!important}[data-card-reveal]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground focus-visible:not-sr-only focus-visible:fixed focus-visible:top-3 focus-visible:left-3 focus-visible:z-[100]"
        >
          Skip to content
        </a>
        {gaId ? (
          <>
            <Analytics gaId={gaId} />
            <CookieConsent />
          </>
        ) : null}
        <JsonLd data={personJsonLd()} />
        <MotionProvider>{children}</MotionProvider>
        <div aria-hidden className="grain pointer-events-none fixed inset-0 z-[70]" />
      </body>
    </html>
  );
}
