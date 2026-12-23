import * as m from "motion/react-m";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

const NEXT_STEP = ["Three short fields to get in touch", "Two more fields to go", "One more field to go", "Ready to send"];

interface ConnectionProps {
  /** What the visitor has typed as their name; the line starts from it. */
  visitor: string | undefined;
  owner: string;
  /** Fields filled in correctly, 0 to 3. */
  completed: number;
  sending: boolean;
  sent: boolean;
}

/**
 * The form's progress, drawn as the visitor reaching the site owner: each correct
 * field moves the line closer and sending the message connects the two.
 * Hidden from screen readers, which get the field errors and the status message.
 */
export function Connection({ visitor, owner, completed, sending, sent }: ConnectionProps) {
  const progress = sent ? 1 : completed * 0.3;
  const transition = { duration: 0.9, ease: EASE_PREMIUM };

  let caption = NEXT_STEP[completed];
  if (sending) caption = "Sending your message";
  if (sent) caption = "Connected";

  return (
    <div aria-hidden className="mb-10">
      <div className="flex items-center gap-4">
        <span className="max-w-[35%] truncate font-display text-xl font-light tracking-[-0.02em]">
          {visitor?.trim().split(/\s+/)[0] || "You"}
        </span>
        <span className="relative h-px flex-1 bg-line-strong">
          <m.span
            initial={false}
            animate={{ scaleX: progress }}
            transition={transition}
            className="absolute inset-x-0 -top-px h-[3px] origin-left bg-linear-to-r from-primary/20 to-primary"
          />
          {/* As wide as the line, so moving it by its own width moves the dot along the line */}
          <m.span initial={false} animate={{ x: `${progress * 100}%` }} transition={transition} className="absolute inset-0">
            <span className="absolute top-1/2 left-0 size-2.5 -translate-1/2 rounded-full bg-primary" />
          </m.span>
        </span>
        <span
          className={cn(
            "font-display text-xl font-light tracking-[-0.02em] transition-colors delay-300 duration-700",
            sent && "text-primary"
          )}
        >
          {owner}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground">{caption}</p>
    </div>
  );
}
