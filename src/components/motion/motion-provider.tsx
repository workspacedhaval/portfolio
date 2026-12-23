"use client";

import { LazyMotion, MotionConfig, domAnimation } from "motion/react";
import type { ReactNode } from "react";

/**
 * Loads only Motion's `domAnimation` feature set (animations, variants,
 * gestures, in-view) and honours the OS "reduce motion" setting site-wide.
 * `strict` makes accidental use of the full `motion.*` bundle a runtime error.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </LazyMotion>
  );
}
