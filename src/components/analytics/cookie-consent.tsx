"use client";

import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { onOpenCookieSettings, setConsent, useConsent } from "@/lib/consent";
import { cn } from "@/lib/utils";

/** All choices share one style on purpose: refusing must be as easy as accepting. */
const choiceClass =
  "h-11 w-full rounded-sm border-line-strong bg-foreground/[0.06] px-3 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary hover:bg-primary hover:text-primary-foreground dark:border-line-strong dark:bg-foreground/[0.06] dark:hover:bg-primary";

/** Space kept clear for the bar on small screens, in px. Matches the 8rem in `globals.css`. */
const BAR_SPACE = 128;

/**
 * On a phone the bar would sit on the hero's text and buttons, so it only shows while the page's
 * opening section (`#home`) is clear of it. Nothing is tracked in the meantime. Wide screens
 * have room for it straight away, and so do pages without that section.
 */
function usePromptHasRoom(): boolean {
  const pathname = usePathname();
  const [hasRoom, setHasRoom] = useState(false);

  useEffect(() => {
    const check = () => {
      const wide = window.innerWidth >= 768 && window.innerHeight >= 600;
      // Next.js keeps earlier pages in the document, hidden, so look for the one on screen.
      const opening = [...document.querySelectorAll("#home")].find((el) => el.getClientRects().length > 0);
      setHasRoom(wide || !opening || opening.getBoundingClientRect().bottom <= window.innerHeight - BAR_SPACE);
    };
    check();
    window.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);
    return () => {
      window.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, [pathname]);

  return hasRoom;
}

/** Asks for the analytics choice on a first visit, and reopens from "Cookie settings" in the footer. */
export function CookieConsent() {
  const consent = useConsent();
  const promptHasRoom = usePromptHasRoom();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);

  const openSettings = () => {
    openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setSettingsOpen(true);
  };

  useEffect(() => onOpenCookieSettings(openSettings), []);

  useEffect(() => {
    if (settingsOpen) panelRef.current?.focus();
  }, [settingsOpen]);

  const close = () => {
    setSettingsOpen(false);
    if (openerRef.current?.isConnected) openerRef.current.focus();
  };

  const choose = (analytics: boolean) => {
    setConsent(analytics);
    close();
  };

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    choose(new FormData(event.currentTarget).has("analytics"));
  };

  if (consent === null) return null;
  if (!settingsOpen && (consent !== "unset" || !promptHasRoom)) return null;

  return (
    <section
      ref={panelRef}
      tabIndex={-1}
      aria-labelledby="cookie-title"
      data-cookie-prompt={settingsOpen ? undefined : ""}
      onKeyDown={(event) => {
        if (event.key === "Escape" && settingsOpen) close();
      }}
      className="fixed inset-x-0 bottom-0 z-40 max-h-[calc(100dvh-5rem)] animate-rise overflow-y-auto rounded-t-lg border-t border-line-strong bg-card/95 px-5 py-3 shadow-[0_-16px_40px_-20px_#000] outline-none backdrop-blur-md [animation-duration:0.7s] md:right-5 md:bottom-5 md:left-auto md:w-[25rem] md:rounded-lg md:border md:p-6"
    >
      <div className={cn("flex items-start justify-between gap-4", settingsOpen ? "pt-2 md:pt-0" : "max-md:sr-only")}>
        {/* Not a heading: it would come before the page's own h1. It still names the region. */}
        <p id="cookie-title" className="flex items-center gap-3 font-display text-xl leading-tight font-light tracking-[-0.02em]">
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-primary" />
          {settingsOpen ? "Cookie settings" : "Analytics cookies"}
        </p>
        {settingsOpen ? (
          <button
            type="button"
            onClick={close}
            aria-label="Close cookie settings"
            className="-mt-2.5 -mr-2.5 grid size-11 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <X aria-hidden className="size-4" />
          </button>
        ) : null}
      </div>

      {settingsOpen ? (
        <form onSubmit={save} className="mt-2 md:mt-4">
          <ul className="divide-y divide-line border-y border-line text-sm">
            <li className="py-4">
              <p className="flex justify-between gap-4 font-medium">
                Necessary <span className="font-normal text-muted-foreground">Always on</span>
              </p>
              <p className="mt-1.5 leading-relaxed text-muted-foreground">
                Remembers this choice in your browser. Not used for tracking.
              </p>
            </li>
            <li className="py-4">
              <label className="flex cursor-pointer items-center justify-between gap-4 font-medium">
                Analytics
                <input
                  type="checkbox"
                  role="switch"
                  name="analytics"
                  defaultChecked={consent === "granted"}
                  aria-describedby="cookie-analytics-info"
                  className={cn(
                    "relative h-6 w-11 shrink-0 cursor-pointer appearance-none rounded-full border border-foreground/50 bg-transparent transition-colors duration-300 checked:border-primary checked:bg-primary",
                    "before:absolute before:top-1/2 before:left-1 before:size-4 before:-translate-y-1/2 before:rounded-full before:bg-foreground/70 before:transition-[translate,background-color] before:duration-300 checked:before:translate-x-[1.125rem] checked:before:bg-primary-foreground"
                  )}
                />
              </label>
              <p id="cookie-analytics-info" className="mt-1.5 leading-relaxed text-muted-foreground">
                Google Analytics counts visits, pages viewed, clicks on my contact and project links, and sent contact forms, never
                what you write in them.{" "}
                <a
                  href="https://policies.google.com/technologies/partner-sites"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline underline-offset-4 hover:text-primary"
                >
                  How Google uses this data
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
                {" · "}
                <Link href="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
                  Privacy policy
                </Link>
              </p>
            </li>
          </ul>
          <Button type="submit" variant="outline" className={cn(choiceClass, "my-3 md:mt-5 md:mb-0")}>
            Save settings
          </Button>
        </form>
      ) : (
        <>
          <p className="text-[0.8125rem] leading-snug text-muted-foreground md:mt-3 md:text-sm md:leading-relaxed">
            May I use Google Analytics to count visits? It stays off unless you accept.{" "}
            <Link href="/privacy" className="text-foreground underline underline-offset-4 hover:text-primary">
              Privacy policy
            </Link>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 md:mt-5">
            <Button variant="outline" className={choiceClass} onClick={() => choose(true)}>
              Accept
            </Button>
            <Button variant="outline" className={choiceClass} onClick={() => choose(false)}>
              Reject
            </Button>
            <Button variant="outline" className={choiceClass} onClick={openSettings}>
              Settings
            </Button>
          </div>
        </>
      )}
    </section>
  );
}
