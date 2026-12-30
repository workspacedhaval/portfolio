import type { Metadata } from "next";
import type { ReactNode } from "react";
import { CookieSettingsButton } from "@/components/analytics/cookie-settings-button";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { pageMetadata } from "@/lib/seo";

/*
 * Every statement here describes what the code does today. When the contact form, analytics
 * or a service behind them changes, change this page and its date too.
 */
const updated = { iso: "2026-12-30", label: "30 December 2026" };

export const metadata: Metadata = pageMetadata({
  path: "/privacy",
  title: `Privacy Policy | ${siteConfig.name}`,
  description:
    "How Dhaval Parmar's portfolio handles contact form messages, analytics cookies and consent, and how to change your choice or ask about your data.",
  keywords: ["Privacy policy", siteConfig.name],
  type: "website",
});

const linkClass = "text-foreground underline underline-offset-4 transition-colors hover:text-primary";

function External({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-10 md:grid md:grid-cols-12 md:gap-8 md:py-14">
      <h2 className="font-display text-2xl leading-tight font-light tracking-[-0.03em] md:col-span-4 md:text-[1.75rem]">
        {title}
      </h2>
      <div className="mt-5 max-w-2xl space-y-4 leading-relaxed text-pretty text-muted-foreground md:col-span-8 md:mt-0 [&_li]:pl-1 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5 [&_ul]:marker:text-primary">
        {children}
      </div>
    </section>
  );
}

/** The contact form accepts one message per address, so it is only offered when there is nothing else. */
function ContactRoute() {
  const { email } = siteConfig.contact;
  const { linkedin, github } = siteConfig.social;
  if (email) {
    return (
      <>
        Email me at{" "}
        <a href={`mailto:${email}`} className={linkClass}>
          {email}
        </a>
        .
      </>
    );
  }
  if (linkedin) return <>Message me on <External href={linkedin}>LinkedIn</External>.</>;
  if (github) return <>Contact me through <External href={github}>GitHub</External>.</>;
  return <>Use the contact form on the home page.</>;
}

export default function PrivacyPage() {
  const analytics = siteConfig.analytics.gaId !== null;

  return (
    <>
      <Navbar />
      <main id="main" className="relative overflow-x-clip pb-16 md:pb-24">
        <section id="home" aria-labelledby="privacy-title" className="pt-32 pb-14 md:pt-44 md:pb-20">
          <Container>
            <p className="meta">
              Last updated <time dateTime={updated.iso}>{updated.label}</time>
            </p>
            <h1
              id="privacy-title"
              className="mt-6 font-display text-[clamp(2.75rem,7vw,5.6rem)] leading-[0.95] font-light tracking-[-0.045em]"
            >
              Privacy <span className="accent-serif text-primary">policy</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
              This is the personal portfolio of {siteConfig.name}, a {siteConfig.role} in {siteConfig.location}. This page
              explains what the site collects, why, and what you can do about it.
            </p>
          </Container>
        </section>

        <Container>
          <Section title="In short">
            <ul>
              <li>You can read the whole site without giving me any personal details.</li>
              <li>If you use the contact form, I receive what you write so that I can reply.</li>
              {analytics ? <li>Google Analytics stays off unless you accept it, and you can turn it off again.</li> : null}
              <li>The site shows no ads, and I don&apos;t sell your data.</li>
            </ul>
          </Section>

          <Section title="Contact form">
            <p>
              When you send a message, the site saves your name, your email address, your message and the time you sent it. I use
              them to read your message and reply to you, not for marketing.
            </p>
            <p>
              The message is stored in a MongoDB database and a copy is emailed to me through Gmail. To limit spam, the form
              accepts one message per email address. It also counts recent requests by IP address in the server&apos;s temporary
              memory; the form does not save your IP address with your message.
            </p>
            <p>Messages are not deleted automatically. You can ask me to delete yours, as described below.</p>
          </Section>

          {analytics ? (
            <>
              <Section title="Analytics">
                <p>
                  With your permission, this site uses Google Analytics 4 to understand how many people visit and which pages
                  they read. Until you accept, Google&apos;s script is not loaded and no analytics cookies are set.
                </p>
                <p>If you accept, Google receives information such as:</p>
                <ul>
                  <li>the pages you open, when, and the site that led you here;</li>
                  <li>your browser, device type, screen size and language;</li>
                  <li>your IP address, as with any request to a server, and an approximate location;</li>
                  <li>
                    the fact that you opened or copied my email address, or followed a link to my LinkedIn or GitHub profile or to a
                    project&apos;s live site or source code;
                  </li>
                  <li>the fact that a contact form was sent, but not your name, email address or message.</li>
                </ul>
                <p>
                  Google Analytics recognises a returning browser with cookies whose names start with{" "}
                  <code className="font-mono text-[0.9em] text-foreground">_ga</code>. The site tells Google not to use this data
                  for advertising. Google explains its side in{" "}
                  <External href="https://policies.google.com/technologies/partner-sites">
                    how Google uses information from sites that use its services
                  </External>
                  .
                </p>
              </Section>

              <Section title="Your cookie choice">
                <p>
                  Your choice is saved in your own browser, in local storage, and is not sent to me. The site asks again after about
                  six months, or if you clear your browser data. The site works the same whether you accept or reject.
                </p>
                <p>
                  You can change your mind at any time with the Cookie settings button here or in the footer. Turning
                  analytics off stops further tracking in that browser and deletes the Google Analytics cookies this site set. It
                  does not erase what Google Analytics had already recorded.
                </p>
                <CookieSettingsButton className="inline-flex min-h-11 items-center rounded-sm border border-line-strong px-5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary hover:text-primary" />
              </Section>
            </>
          ) : (
            <Section title="Cookies and analytics">
              <p>This site does not currently use analytics or set tracking cookies.</p>
            </Section>
          )}

          <Section title="Services involved">
            <p>These companies handle data for this site, under their own terms, and may do so outside your country:</p>
            <ul>
              <li>
                <External href="https://vercel.com/legal/privacy-policy">Vercel</External> hosts the site and, like any host, processes
                technical details of each visit, such as your IP address.
              </li>
              <li>
                <External href="https://www.mongodb.com/legal/privacy/privacy-policy">MongoDB</External> provides the database for contact
                messages.
              </li>
              <li>
                <External href="https://policies.google.com/privacy">Google</External> delivers contact messages to me through Gmail
                {analytics ? ", and provides Google Analytics if you accept it" : ""}.
              </li>
            </ul>
            <p>Links to other sites, such as LinkedIn and GitHub, lead to pages with their own privacy policies.</p>
          </Section>

          <Section title="Your data">
            <p>
              You can ask me what I hold about you, or ask me to correct or delete it. <ContactRoute /> For a contact message,
              tell me the email address you used, so I can find it. Depending on where you live, the law may give you further
              rights.
            </p>
          </Section>

          <Section title="Changes">
            <p>If the way this site handles data changes, I will update this page and the date at the top.</p>
          </Section>
        </Container>
      </main>
      <Footer />
    </>
  );
}
