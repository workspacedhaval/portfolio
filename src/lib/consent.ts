import { useSyncExternalStore } from "react";

/*
 * The visitor's analytics choice, kept in localStorage. This is the only record of
 * consent: nothing is sent to a server. "unset" means the visitor has to be asked.
 */

export type Consent = "granted" | "denied" | "unset";

export const CONSENT_STORAGE_KEY = "cookie-consent";
/** Ask again after about six months. */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
/** Raise this when tracking changes in a way that needs a new choice. */
const CONSENT_VERSION = 1;

const listeners = new Set<() => void>();
/** Used when storage is blocked, so the choice still holds until the page is closed. */
let fallback: string | null = null;

function parse(raw: string | null): Consent {
  if (!raw) return "unset";
  try {
    const { version, analytics, savedAt } = JSON.parse(raw) as Record<string, unknown>;
    if (version !== CONSENT_VERSION || typeof analytics !== "boolean" || typeof savedAt !== "number") return "unset";
    const age = Date.now() - savedAt;
    if (age < 0 || age > CONSENT_MAX_AGE_MS) return "unset";
    return analytics ? "granted" : "denied";
  } catch {
    return "unset";
  }
}

export function getConsent(): Consent {
  let raw = fallback;
  try {
    raw = window.localStorage.getItem(CONSENT_STORAGE_KEY) ?? fallback;
  } catch {
    // Storage is blocked: use the choice made on this page.
  }
  return parse(raw);
}

export function setConsent(analytics: boolean): void {
  const raw = JSON.stringify({ version: CONSENT_VERSION, analytics, savedAt: Date.now() });
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, raw);
    fallback = null;
  } catch {
    fallback = raw;
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  // Fires when the choice changes in another tab
  window.addEventListener("storage", notify);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}

const getServerConsent = () => null;

/** `null` on the server and while hydrating, so prerendered pages never contain the banner or the tag. */
export function useConsent(): Consent | null {
  return useSyncExternalStore<Consent | null>(subscribe, getConsent, getServerConsent);
}

const OPEN_SETTINGS_EVENT = "cookie-settings:open";

export function openCookieSettings(): void {
  window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT));
}

export function onOpenCookieSettings(handler: () => void): () => void {
  window.addEventListener(OPEN_SETTINGS_EVENT, handler);
  return () => window.removeEventListener(OPEN_SETTINGS_EVENT, handler);
}
