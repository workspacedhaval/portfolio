"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { ProjectMotif } from "@/components/sections/projects/project-motif";
import { cn } from "@/lib/utils";
import type { ProjectMotif as MotifKind } from "@/types";

/**
 * Mounts a project's SVG motif only when it nears the viewport, then lets
 * its strokes draw in. It fills a parent that already has a size, so mounting
 * never shifts layout, and takes its colour from the parent (`currentColor`).
 */
export function LazyMotif({ kind, className }: { kind: MotifKind; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "200px 0px" });
  const visible = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  return (
    <div ref={ref} aria-hidden className={cn("size-full", visible && "is-visible", className)}>
      {near ? <ProjectMotif kind={kind} /> : null}
    </div>
  );
}
