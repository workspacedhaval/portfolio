import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { renderToString } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Analytics } from "@/components/analytics/analytics";
import { CookieConsent } from "@/components/analytics/cookie-consent";
import { CookieSettingsButton } from "@/components/analytics/cookie-settings-button";
import { setConsent } from "@/lib/consent";

let visits = 0;
let gaId = "";
const offSwitch = () => (window as unknown as Record<string, unknown>)[`ga-disable-${gaId}`];
const googleScripts = () => document.querySelectorAll('script[src*="googletagmanager.com"]');
const commands = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));

/** Every visit has its own ID, because next/script remembers the URLs it has loaded for as long as the tests run. */
function openPage() {
  gaId = `G-TEST${++visits}`;
  const page = (
    <>
      <Analytics gaId={gaId} />
      <CookieConsent />
      <CookieSettingsButton />
    </>
  );
  render(page);
  return page;
}

const click = (name: string) => fireEvent.click(screen.getByRole("button", { name }));
const banner = () => screen.queryByRole("region");

beforeEach(() => {
  localStorage.clear();
  delete window.dataLayer;
});
afterEach(() => {
  cleanup();
  document.querySelectorAll("script").forEach((script) => script.remove());
  document.cookie = "_ga=; max-age=0; path=/";
});

describe("before a choice", () => {
  it("shows the banner and loads nothing from Google", () => {
    openPage();
    expect(banner()).not.toBeNull();
    expect(googleScripts()).toHaveLength(0);
    expect(window.dataLayer).toBeUndefined();
    expect(offSwitch()).toBe(true);
  });

  it("puts neither the banner nor Google's script in the server HTML", () => {
    const html = renderToString(openPage());
    expect(html).not.toContain("googletagmanager");
    expect(html).not.toContain("cookie-title");
  });
});

describe("on a phone", () => {
  /** Puts a hero on the page whose lower edge is this far down the 800px high screen. */
  const heroEndsAt = (bottom: number) => {
    let hero = document.getElementById("home");
    if (!hero) {
      hero = document.body.appendChild(document.createElement("section"));
      hero.id = "home";
    }
    hero.getClientRects = () => [{}] as unknown as DOMRectList;
    hero.getBoundingClientRect = () => ({ bottom }) as DOMRect;
    fireEvent.scroll(window);
  };

  beforeEach(() => {
    vi.stubGlobal("innerWidth", 390);
    vi.stubGlobal("innerHeight", 800);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
    document.getElementById("home")?.remove();
  });

  it("only asks while the hero is clear of the bar, and tracks nothing before", () => {
    heroEndsAt(1000);
    openPage();
    expect(banner()).toBeNull();
    heroEndsAt(673);
    expect(banner()).toBeNull();
    expect(googleScripts()).toHaveLength(0);
    heroEndsAt(672);
    expect(banner()).not.toBeNull();
    heroEndsAt(1000);
    expect(banner()).toBeNull();
  });

  it("asks straight away on a page without a hero", () => {
    openPage();
    expect(banner()).not.toBeNull();
  });

  it("opens the settings from the footer without scrolling", () => {
    heroEndsAt(1000);
    openPage();
    click("Cookie settings");
    expect(screen.getByRole("switch")).toBeDefined();
  });
});

describe("Accept", () => {
  it("loads the tag once, with every advertising purpose denied before it is configured", () => {
    openPage();
    click("Accept");
    expect(banner()).toBeNull();
    expect(googleScripts()).toHaveLength(1);
    expect(googleScripts()[0].getAttribute("src")).toContain(`id=${gaId}`);
    expect(offSwitch()).toBe(false);
    expect(commands()[0]).toEqual([
      "consent",
      "default",
      { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" },
    ]);
  });

  it("is remembered on the next visit", () => {
    openPage();
    click("Accept");
    cleanup();
    document.querySelectorAll("script").forEach((script) => script.remove());
    openPage();
    expect(banner()).toBeNull();
    expect(googleScripts()).toHaveLength(1);
  });

  it("sends no page views from code, since GA4 measures them itself", () => {
    openPage();
    click("Accept");
    expect(JSON.stringify(commands()) + document.body.innerHTML).not.toContain("page_view");
  });
});

describe("Reject", () => {
  it("closes the banner, loads nothing and is remembered", () => {
    openPage();
    click("Reject");
    expect(banner()).toBeNull();
    cleanup();
    openPage();
    expect(banner()).toBeNull();
    expect(googleScripts()).toHaveLength(0);
  });
});

describe("Settings", () => {
  it("starts with analytics off, so saving without a change is a refusal", () => {
    openPage();
    click("Settings");
    expect(screen.getByRole<HTMLInputElement>("switch").checked).toBe(false);
    click("Save settings");
    expect(googleScripts()).toHaveLength(0);
    expect(banner()).toBeNull();
  });

  it("closing without a choice still leaves the question open", () => {
    openPage();
    click("Settings");
    fireEvent.keyDown(banner()!, { key: "Escape" });
    expect(screen.getByRole("button", { name: "Accept" })).toBeDefined();
    expect(googleScripts()).toHaveLength(0);
  });

  it("withdraws consent later: tracking stops and the cookies are deleted", () => {
    openPage();
    click("Accept");
    document.cookie = "_ga=GA1.1.1.1; path=/";
    screen.getByRole("button", { name: "Cookie settings" }).focus();
    click("Cookie settings");
    expect(document.activeElement).toBe(banner());
    const analytics = screen.getByRole<HTMLInputElement>("switch");
    expect(analytics.checked).toBe(true);
    fireEvent.click(analytics);
    click("Save settings");
    expect(offSwitch()).toBe(true);
    expect(document.cookie).not.toContain("_ga");
    expect(document.activeElement?.textContent).toBe("Cookie settings");
  });

  it("does not load the tag twice when consent is given again", () => {
    openPage();
    for (let i = 0; i < 2; i++) {
      if (banner() === null) click("Cookie settings");
      else click("Settings");
      const analytics = screen.getByRole<HTMLInputElement>("switch");
      if (!analytics.checked) fireEvent.click(analytics);
      click("Save settings");
      if (i === 0) act(() => setConsent(false));
    }
    expect(offSwitch()).toBe(false);
    expect(googleScripts()).toHaveLength(1);
    expect(commands().filter(([command]) => command === "consent")).toHaveLength(1);
  });

  it("follows a choice made in another tab", () => {
    openPage();
    localStorage.setItem("cookie-consent", JSON.stringify({ version: 1, analytics: false, savedAt: Date.now() }));
    act(() => void window.dispatchEvent(new StorageEvent("storage")));
    expect(banner()).toBeNull();
  });
});
