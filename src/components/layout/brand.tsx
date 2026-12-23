import Link from "next/link";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

/** Wordmark: name set in the display face with a single turquoise "core" dot. */
export function Brand({ className, onClick }: { className?: string; onClick?: () => void }) {
  return (
    <Link href="/#home" onClick={onClick} className={cn("group inline-flex min-h-11 items-center gap-2", className)}>
      <span
        aria-hidden
        className="size-2 rounded-full bg-primary shadow-[0_0_12px_2px_var(--glow)] transition-transform duration-500 group-hover:scale-150"
      />
      <span className="font-display text-[0.98rem] font-medium tracking-[-0.02em] text-foreground">{siteConfig.name}</span>
      <span className="sr-only">, home</span>
    </Link>
  );
}
