import { Fragment, type CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface SplitSegment {
  text: string;
  accent?: boolean;
}

interface SplitWordsProps {
  segments: SplitSegment[];
  className?: string;
}

/**
 * Word-by-word masked rise (the React Bits "SplitText" idea, without GSAP or
 * per-word JS). Server-rendered; `RevealObserver` toggles `.is-visible` on the
 * wrapper and each word's delay comes from its `--i` index. Words are
 * separated by real spaces, so crawlers and screen readers read one sentence.
 */
export function SplitWords({ segments, className }: SplitWordsProps) {
  const words = segments.flatMap((segment) =>
    segment.text
      .split(" ")
      .filter(Boolean)
      .map((word) => ({ word, accent: segment.accent }))
  );

  return (
    <span data-reveal-words="" className={className}>
      {words.map(({ word, accent }, index) => (
        <Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span
              data-word=""
              className={cn("inline-block", accent && "accent-serif pr-[0.06em] text-primary")}
              style={{ "--i": index } as CSSProperties}
            >
              {word}
            </span>
          </span>
          {index < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </span>
  );
}
