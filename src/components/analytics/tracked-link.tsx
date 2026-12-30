"use client";

import type { ComponentProps } from "react";
import { trackEvent, type AnalyticsEvent } from "@/lib/analytics";

/**
 * A plain link that also counts its clicks, for links in server components. It never delays or
 * blocks the navigation, and sends nothing unless the visitor has accepted analytics.
 */
export function TrackedLink({ event, onClick, ...props }: ComponentProps<"a"> & { event: AnalyticsEvent }) {
  return (
    <a
      {...props}
      onClick={(e) => {
        trackEvent(event);
        onClick?.(e);
      }}
    />
  );
}
