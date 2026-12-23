"use client";

import { useScroll, useSpring } from "motion/react";
import * as m from "motion/react-m";

/** Thin page-progress bar. Driven by a scroll-linked motion value: transform only, no re-renders. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <m.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[60] h-px origin-left bg-primary shadow-[0_0_8px_var(--glow)]"
    />
  );
}
