"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Vertical rail that fills with light as the timeline scrolls through the
 * viewport (scroll-linked Motion value → transform only, no re-renders).
 */
export function TimelineTrack({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });

  return (
    <div ref={ref} aria-hidden className={cn("absolute inset-y-0 w-px bg-line", className)}>
      <m.div
        style={{ scaleY }}
        className="absolute inset-0 origin-top bg-gradient-to-b from-accent via-primary to-primary/0 shadow-[0_0_10px_var(--glow)]"
      />
    </div>
  );
}
