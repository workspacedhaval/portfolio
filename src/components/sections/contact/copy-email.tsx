"use client";

import { Check, Copy } from "lucide-react";
import { useEffect, useState } from "react";
import { trackEvent } from "@/lib/analytics";

type State = "idle" | "copied" | "failed";
const LABELS: Record<State, string> = { idle: "Copy", copied: "Copied", failed: "Couldn't copy" };

/** For visitors without a mail app set up, where a `mailto:` link does nothing. */
export function CopyEmail({ email }: { email: string }) {
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    if (state === "idle") return;
    const timer = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setState("copied");
      trackEvent("email_copy");
    } catch {
      setState("failed");
    }
  };

  const Icon = state === "copied" ? Check : Copy;
  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-sm border border-line-strong px-3.5 text-sm transition-colors duration-300 hover:border-primary hover:text-primary"
    >
      <Icon aria-hidden className="size-3.5" />
      <span aria-live="polite">{LABELS[state]}</span>
      <span className="sr-only"> email address</span>
    </button>
  );
}
