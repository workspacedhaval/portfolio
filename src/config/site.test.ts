import { afterEach, expect, it, vi } from "vitest";

afterEach(() => vi.unstubAllEnvs());

it.each([
  ["G-ABC1234567", "G-ABC1234567"],
  [" G-ABC1234567 ", "G-ABC1234567"],
  ["", null],
  ["GTM-ABC1234", null],
  ["G-1');alert(1);//", null],
])("reads the Measurement ID %j as %j", async (value, expected) => {
  vi.stubEnv("NEXT_PUBLIC_GA_MEASUREMENT_ID", value);
  vi.resetModules();
  const { siteConfig } = await import("@/config/site");
  expect(siteConfig.analytics.gaId).toBe(expected);
});
