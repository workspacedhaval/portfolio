"use client";

import { useScroll, useTransform } from "motion/react";
import * as m from "motion/react-m";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/** Three threads that start as a knot and leave it as straight lines. */
const THREADS = [
  { d: "M0 60C120 10 210 250 300 190S250 20 370 60S470 250 390 210S330 90 480 70S620 90 700 90H760", stroke: "stroke-primary" },
  { d: "M0 130C90 240 180 20 270 80S330 250 230 200S300 10 430 130S360 230 500 190S610 130 700 130H800", stroke: "stroke-foreground/60" },
  { d: "M0 200C130 120 150 30 240 120S400 230 330 110S440 20 470 150S400 240 540 200S620 170 700 170H760", stroke: "stroke-foreground/35" },
];

/** The lines of code they turn into, one row per thread. */
const CODE = [
  { d: "M784 90H860M884 90H1010M1034 90H1084", stroke: "stroke-primary" },
  { d: "M824 130H930M954 130H1000M1024 130H1194", stroke: "stroke-foreground/60" },
  { d: "M784 170H830M854 170H960", stroke: "stroke-foreground/35" },
];

/**
 * A tangle that straightens into lines of code as it scrolls through the
 * viewport. Decorative. With reduced motion it is shown finished.
 */
export function Untangle({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 88%", "end 50%"] });
  const pathLength = useTransform(scrollYProgress, [0, 0.8], [0, 1]);
  const codeOpacity = useTransform(scrollYProgress, [0.72, 0.95], [0, 1]);

  return (
    <div ref={ref} aria-hidden className={className}>
      <svg viewBox="0 0 1200 260" fill="none" className="w-full overflow-visible">
        {THREADS.map(({ d, stroke }) => (
          <m.path
            key={d}
            d={d}
            style={{ pathLength }}
            className={cn("[stroke-width:6] md:[stroke-width:2.5] motion-reduce:[stroke-dasharray:none]!", stroke)}
          />
        ))}
        <m.g style={{ opacity: codeOpacity }} strokeLinecap="round" className="motion-reduce:opacity-100!">
          {CODE.map(({ d, stroke }) => (
            <path key={d} d={d} className={cn("[stroke-width:12] md:[stroke-width:8]", stroke)} />
          ))}
        </m.g>
      </svg>
    </div>
  );
}
