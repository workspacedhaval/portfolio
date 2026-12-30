import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it } from "vitest";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { setConsent } from "@/lib/consent";

const events = () => (window.dataLayer ?? []).map((entry) => Array.from(entry as ArrayLike<unknown>));

function clickLink() {
  render(
    <TrackedLink event="github_click" href="#profile">
      GitHub
    </TrackedLink>
  );
  fireEvent.click(screen.getByRole("link", { name: "GitHub" }));
}

beforeEach(() => {
  localStorage.clear();
  window.dataLayer = [];
});
afterEach(cleanup);

it("sends its event, with no parameters, when analytics is accepted", () => {
  setConsent(true);
  clickLink();
  expect(events()).toEqual([["event", "github_click"]]);
});

it.each(["rejected", "unanswered"])("sends nothing when consent is %s", (choice) => {
  if (choice === "rejected") setConsent(false);
  clickLink();
  expect(events()).toEqual([]);
});

it("keeps the link's own attributes", () => {
  render(
    <TrackedLink event="github_click" href="https://example.com/" target="_blank" rel="noopener noreferrer">
      GitHub
    </TrackedLink>
  );
  const link = screen.getByRole("link", { name: "GitHub" });
  expect(link.getAttribute("href")).toBe("https://example.com/");
  expect(link.getAttribute("rel")).toBe("noopener noreferrer");
});
