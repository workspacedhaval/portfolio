import { getConsent, type Consent } from "@/lib/consent";

/**
 * Every custom event. They take no parameters, so personal data cannot be attached to one by mistake.
 * GA4 records the page with each event, which is how a project link click is tied to its project.
 * The privacy policy lists what is counted: change it when this list changes.
 */
export type AnalyticsEvent =
  | "contact_form_submit"
  | "email_click"
  | "email_copy"
  | "github_click"
  | "linkedin_click"
  | "project_live_click"
  | "project_source_click";

/** Google's script only recognises commands queued as an `arguments` object, not as an array. */
const gtag: (...command: unknown[]) => void = function () {
  // eslint-disable-next-line prefer-rest-params
  window.dataLayer?.push(arguments);
};

/** Removes the cookies Google Analytics sets, on this host and every parent domain it may have used. */
function deleteAnalyticsCookies(): void {
  const labels = window.location.hostname.split(".");
  const domains = labels.map((_, i) => `; domain=${labels.slice(i).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (name !== "_ga" && !name.startsWith("_ga_")) continue;
    for (const domain of ["", ...domains]) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain}`;
    }
  }
}

/**
 * Applies the visitor's choice. Must run before the Google tag loads. `ga-disable-<id>` is
 * Google's own off switch, and stops a tag that is already on the page when consent is withdrawn.
 */
export function applyConsent(gaId: string, consent: Consent): void {
  const granted = consent === "granted";
  Object.assign(window, { [`ga-disable-${gaId}`]: !granted });

  if (!granted) {
    deleteAnalyticsCookies();
    return;
  }
  if (window.dataLayer) return;
  window.dataLayer = [];
  // Consent covers analytics only, so everything to do with advertising stays off.
  gtag("consent", "default", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
}

/** Does nothing unless the visitor has accepted analytics. Never throws. */
export function trackEvent(name: AnalyticsEvent): void {
  if (getConsent() === "granted") gtag("event", name);
}
