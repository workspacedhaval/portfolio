import { ArrowUp } from "lucide-react";
import { cacheLife } from "next/cache";
import Link from "next/link";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { CookieSettingsButton } from "@/components/analytics/cookie-settings-button";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import type { AnalyticsEvent } from "@/lib/analytics";
import { navItems } from "@/data/navigation";

/** Cached so the page stays fully prerendered; refreshed daily so the year rolls over on its own. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { github, linkedin } = siteConfig.social;
  const socials: { label: string; href: string; event: AnalyticsEvent }[] = [];
  if (linkedin) socials.push({ label: "LinkedIn", href: linkedin, event: "linkedin_click" });
  if (github) socials.push({ label: "GitHub", href: github, event: "github_click" });

  return (
    <footer className="relative overflow-hidden border-t border-line pt-14">
      <Container>
        <div className="grid gap-10 md:grid-cols-12">
          <p className="max-w-xs text-sm leading-relaxed text-muted-foreground md:col-span-4">
            {siteConfig.role} building scalable web and mobile products from {siteConfig.location}.
          </p>

          <nav aria-label="Footer" className="md:col-span-5">
            <p className="meta">Index</p>
            <ul className="mt-3 grid grid-cols-2 gap-x-8 sm:grid-cols-3">
              {navItems.map((item) => (
                <li key={item.id}>
                  <a href={`/#${item.id}`} className="link-draw inline-flex min-h-10 items-center text-sm text-foreground/85">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col items-start gap-3 md:col-span-3 md:items-end">
            {socials.length > 0 ? <p className="meta">Elsewhere</p> : null}
            {socials.map((social) => (
              <TrackedLink
                key={social.label}
                event={social.event}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="link-draw inline-flex min-h-10 items-center text-sm text-foreground/85"
              >
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </TrackedLink>
            ))}
            <a
              href="#home"
              className="group mt-2 inline-flex min-h-11 items-center gap-2 text-sm text-foreground transition-colors hover:text-primary"
            >
              Back to top
              <ArrowUp aria-hidden className="size-4 transition-transform duration-500 group-hover:-translate-y-1" />
            </a>
          </div>
        </div>
      </Container>

      {/* Oversized wordmark, cropped by the page edge */}
      {/* Rendered via ::before so it is pure decoration, not low-contrast text */}
      <div
        aria-hidden
        data-wordmark={siteConfig.name}
        className="mt-16 text-center font-display text-[15.2vw] leading-[0.8] font-extralight tracking-[-0.07em] whitespace-nowrap text-foreground/[0.07] select-none before:content-[attr(data-wordmark)] md:mt-20"
      />

      <Container className="relative mt-6 flex flex-col gap-2 border-t border-line pt-6 pb-8 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <p>
          © <CurrentYear /> {siteConfig.name}. All rights reserved.
        </p>
        <div className="flex gap-6 text-foreground/85">
          <Link href="/privacy" className="link-draw inline-flex min-h-11 items-center">
            Privacy policy
          </Link>
          {siteConfig.analytics.gaId ? <CookieSettingsButton className="link-draw min-h-11" /> : null}
        </div>
        <p className="font-mono">Built with Next.js, TypeScript &amp; Tailwind CSS</p>
      </Container>
    </footer>
  );
}
