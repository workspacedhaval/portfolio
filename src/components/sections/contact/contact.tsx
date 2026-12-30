import { ArrowUpRight, MapPin } from "lucide-react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { Reveal } from "@/components/motion/reveal";
import { SplitWords } from "@/components/motion/split-words";
import { StaggerItem, StaggerList } from "@/components/motion/stagger";
import { CopyEmail } from "@/components/sections/contact/copy-email";
import { LazyContactForm } from "@/components/sections/contact/lazy-contact-form";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { siteConfig } from "@/config/site";
import type { AnalyticsEvent } from "@/lib/analytics";

/** "https://www.linkedin.com/in/some-name/" → "some-name": short enough never to wrap. */
const profileName = (url: string) => url.replace(/[?#].*$/, "").replace(/\/+$/, "").split("/").pop() ?? url;

/** Room in each word mask for descenders and italic overhangs; the negative margins keep the spacing unchanged. */
const roomyMask = "[&>span]:-mx-[0.1em] [&>span]:-mb-[0.14em] [&>span]:px-[0.1em] [&>span]:pb-[0.22em]";

const rowClass = "group relative border-b border-line";
const rowLabel = "block text-sm text-muted-foreground";
const iconClass = "grid size-11 shrink-0 place-items-center rounded-full";

/** Turquoise line that sweeps along the bottom of a hovered or focused row. */
function RowAccent() {
  return (
    <span
      aria-hidden
      className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-primary transition-transform duration-700 ease-[var(--ease-premium)] group-focus-within:scale-x-100 group-hover:scale-x-100"
    />
  );
}

export function Contact() {
  const { email } = siteConfig.contact;
  const { github, linkedin } = siteConfig.social;

  // Only configured channels are rendered; nothing is shown for missing values.
  const profiles: { label: string; href: string; event: AnalyticsEvent }[] = [];
  if (linkedin) profiles.push({ label: "LinkedIn", href: linkedin, event: "linkedin_click" });
  if (github) profiles.push({ label: "GitHub", href: github, event: "github_click" });

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 md:py-32">
      <div
        aria-hidden
        className="absolute top-1/4 -right-[20%] -z-10 size-[60rem] rounded-full bg-[radial-gradient(closest-side,rgb(62_230_208/0.07),transparent)]"
      />
      <Container>
        <SectionLabel index="07" label="Contact" />

        {/* Two even lines from 768px up; on phones each phrase starts its own line */}
        <h2
          id="contact-title"
          className="mt-10 font-display text-[clamp(2.5rem,1.2rem+5.4vw,5.75rem)] leading-none font-light tracking-[-0.05em] md:mt-14"
        >
          <SplitWords
            className={`block text-muted-foreground md:inline ${roomyMask}`}
            segments={[{ text: "Have an idea?" }]}
          />{" "}
          <SplitWords className={`block md:inline ${roomyMask}`} segments={[{ text: "Let's build" }]} />{" "}
          <SplitWords
            className={`block ${roomyMask}`}
            segments={[{ text: "something" }, { text: "great", accent: true }, { text: "together." }]}
          />
        </h2>

        <div className="mt-14 grid gap-16 border-t border-line pt-10 md:mt-16 md:pt-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <h3 className="font-display text-4xl leading-none font-light tracking-[-0.035em] md:text-5xl">
                Let&apos;s <span className="accent-serif text-primary">connect</span>
              </h3>
              <p className="mt-5 max-w-sm text-lg leading-relaxed text-pretty text-muted-foreground">
                I&apos;m always interested in discussing innovative ideas, challenging projects, and exciting
                opportunities.
              </p>
            </Reveal>

            <StaggerList label="Contact details" className="mt-8 border-t border-line">
              {email ? (
                <StaggerItem className={rowClass}>
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 py-5">
                    <TrackedLink
                      event="email_click"
                      href={`mailto:${email}`}
                      className="min-w-0 transition-colors duration-300 hover:text-primary"
                    >
                      <span className={rowLabel}>Email</span>
                      <span className="mt-1 block font-display text-xl font-light tracking-[-0.02em] [overflow-wrap:anywhere]">
                        {email}
                      </span>
                    </TrackedLink>
                    <CopyEmail email={email} />
                  </div>
                  <RowAccent />
                </StaggerItem>
              ) : null}
              {profiles.map((profile) => (
                <StaggerItem key={profile.label} className={rowClass}>
                  <TrackedLink
                    event={profile.event}
                    href={profile.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-4"
                  >
                    <span className="min-w-0 transition-[translate,color] duration-500 ease-[var(--ease-premium)] group-hover:text-primary motion-safe:group-hover:translate-x-1.5">
                      <span className={rowLabel}>{profile.label}</span>
                      <span className="mt-1 block truncate font-display text-xl font-light tracking-[-0.02em]">
                        {profileName(profile.href)}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={`${iconClass} border border-line-strong transition-colors duration-500 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground`}
                    >
                      <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-premium)] motion-safe:group-hover:scale-125" />
                    </span>
                    <span className="sr-only">(opens in a new tab)</span>
                  </TrackedLink>
                  <RowAccent />
                </StaggerItem>
              ))}
              <StaggerItem className="flex items-center justify-between gap-4 py-4">
                <span>
                  <span className={rowLabel}>Based in</span>
                  <span className="mt-1 block font-display text-xl font-light tracking-[-0.02em]">
                    {siteConfig.location}
                  </span>
                </span>
                <span aria-hidden className={`${iconClass} text-primary`}>
                  <MapPin className="size-5" strokeWidth={1.5} />
                </span>
              </StaggerItem>
            </StaggerList>

            {process.env.NODE_ENV === "development" && !(email && linkedin && github) ? (
              <p className="mt-6 border-l border-primary/50 pl-4 font-mono text-xs leading-relaxed text-muted-foreground">
                Dev note: set NEXT_PUBLIC_CONTACT_EMAIL, NEXT_PUBLIC_LINKEDIN_URL and NEXT_PUBLIC_GITHUB_URL in
                .env.local to show every contact channel. Hidden in production.
              </p>
            ) : null}
          </div>

          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <LazyContactForm email={email} owner={siteConfig.name.split(" ")[0]} />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
