"use client";

import { GoogleAnalytics } from "@next/third-parties/google";
import { useLayoutEffect } from "react";
import { applyConsent } from "@/lib/analytics";
import { useConsent } from "@/lib/consent";

/**
 * Loads Google Analytics once the visitor accepts, and not before. Page views, including
 * client-side navigation, are measured by GA4 itself, so do not send them from code.
 */
export function Analytics({ gaId }: { gaId: string }) {
  const consent = useConsent();

  // A layout effect, so it always runs before the effect that adds Google's script.
  useLayoutEffect(() => {
    if (consent) applyConsent(gaId, consent);
  }, [gaId, consent]);

  return consent === "granted" ? <GoogleAnalytics gaId={gaId} /> : null;
}
