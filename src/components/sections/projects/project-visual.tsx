"use client";

import Image from "next/image";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { ProjectScreenshot } from "@/types";

interface ProjectVisualProps {
  screenshot?: ProjectScreenshot;
  /** Abstract visual, shown when there is no screenshot or it fails to load. */
  fallback: ReactNode;
  /** `sizes` hint for the screenshot, matching the layout it sits in. */
  sizes: string;
  /** Set when the visual is above the fold. Everything else loads lazily. */
  preload?: boolean;
  className?: string;
}

/** Fills a positioned parent that already has a size, so nothing shifts while an image loads. */
export function ProjectVisual({ screenshot, fallback, sizes, preload = false, className }: ProjectVisualProps) {
  const [failed, setFailed] = useState(false);
  if (!screenshot || failed) return fallback;
  return (
    <Image
      src={screenshot.src}
      alt={screenshot.alt}
      fill
      sizes={sizes}
      preload={preload}
      onError={() => setFailed(true)}
      className={cn("object-cover object-top", className)}
    />
  );
}
