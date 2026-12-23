"use client";

import * as m from "motion/react-m";
import type { ReactNode } from "react";
import { EASE_PREMIUM } from "@/lib/motion";

const list = { hidden: {}, shown: { transition: { staggerChildren: 0.07 } } };
const item = {
  hidden: { opacity: 0, y: 28 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE_PREMIUM } },
};

/**
 * A list whose items rise in one after another, once, as it scrolls into view.
 * With reduced motion, MotionConfig drops the movement and leaves the fade.
 */
export function StaggerList({ children, className, label }: { children: ReactNode; className?: string; label?: string }) {
  return (
    <m.ul
      aria-label={label}
      variants={list}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      className={className}
    >
      {children}
    </m.ul>
  );
}

/** `data-card-reveal` keeps the item visible when JavaScript is off (see the noscript style in the layout). */
export function StaggerItem({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <m.li data-card-reveal="" variants={item} className={className}>
      {children}
    </m.li>
  );
}
