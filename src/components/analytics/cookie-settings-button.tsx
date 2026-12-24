"use client";

import { openCookieSettings } from "@/lib/consent";

/** Lets visitors change their analytics choice at any time. */
export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button type="button" onClick={openCookieSettings} className={className}>
      Cookie settings
    </button>
  );
}
