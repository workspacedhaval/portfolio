import { cn } from "@/lib/utils";

/** "(01) Profile" with a hairline that draws in. The only element sections share. */
export function SectionLabel({ index, label, className }: { index: string; label: string; className?: string }) {
  return (
    <div className={cn("flex items-center gap-4", className)}>
      <p className="meta shrink-0">
        <span className="text-primary">({index})</span> {label}
      </p>
      <span aria-hidden data-reveal-line="" className="block h-px flex-1 bg-line" />
    </div>
  );
}
