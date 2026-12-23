"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { EASE_PREMIUM } from "@/lib/motion";

/**
 * One-time fade and rise as the block scrolls into view. With reduced motion,
 * MotionConfig drops the movement and leaves the fade.
 */
export function CardReveal({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.div
      data-card-reveal=""
      initial={{ opacity: 0, y: 44 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: EASE_PREMIUM }}
      className={className}
    >
      {children}
    </m.div>
  );
}
