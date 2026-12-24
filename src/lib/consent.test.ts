import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CONSENT_MAX_AGE_MS, CONSENT_STORAGE_KEY, getConsent, setConsent } from "@/lib/consent";

beforeEach(() => localStorage.clear());
afterEach(() => vi.useRealTimers());

describe("consent storage", () => {
  it("is unset until the visitor chooses", () => {
    expect(getConsent()).toBe("unset");
  });

  it("remembers accepting and rejecting", () => {
    setConsent(true);
    expect(getConsent()).toBe("granted");
    setConsent(false);
    expect(getConsent()).toBe("denied");
  });

  it("asks again once the choice has expired", () => {
    vi.useFakeTimers();
    setConsent(true);
    vi.advanceTimersByTime(CONSENT_MAX_AGE_MS);
    expect(getConsent()).toBe("granted");
    vi.advanceTimersByTime(1);
    expect(getConsent()).toBe("unset");
  });

  it.each(["", "not json", "null", "true", '{"analytics":true}', '{"version":99,"analytics":true,"savedAt":1}'])(
    "never treats invalid data as consent: %s",
    (raw) => {
      localStorage.setItem(CONSENT_STORAGE_KEY, raw);
      expect(getConsent()).toBe("unset");
    }
  );

  it("keeps the choice for the page when storage is blocked", () => {
    const blocked = () => {
      throw new DOMException("blocked", "SecurityError");
    };
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(blocked);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(blocked);
    setConsent(false);
    expect(getConsent()).toBe("denied");
  });
});
