"use client";

import { useReducedMotion } from "motion/react";
import * as m from "motion/react-m";
import { EASE_PREMIUM } from "@/lib/motion";
import { cn } from "@/lib/utils";

type Part = "web" | "phone" | "api" | "data" | "links";

/** Which parts each service lights up, by service id. Anything else lights the whole stack. */
const LIT: Record<string, Part[]> = {
  frontend: ["web"],
  backend: ["api"],
  mobile: ["phone"],
  database: ["data"],
  performance: ["links"],
};
const ALL: Part[] = ["web", "phone", "api", "data", "links"];

/** Vertical position of each floor, and how thick a slab is. */
const FLOOR = { top: 24, api: 154, data: 284 };
const DEPTH = 14;

/* Isometric helpers. Every floor is a 100 x 100 plan: u runs down to the right, v down to the left. */
const point = (u: number, v: number, floor: number) => `${240 + (u - v) * 1.7} ${floor + (u + v) * 0.85}`;
const line = (floor: number, ...points: [number, number][]) =>
  points.map(([u, v], i) => `${i ? "L" : "M"}${point(u, v, floor)}`).join("");
const rect = (floor: number, u0: number, v0: number, u1: number, v1: number) =>
  `${line(floor, [u0, v0], [u1, v0], [u1, v1], [u0, v1])}Z`;

interface SlabProps {
  floor: number;
  /** Plan area: u0, v0, u1, v1. */
  area: [number, number, number, number];
  /** Drawing on the top face. */
  detail: string;
  lit: boolean;
}

function Slab({ floor, area: [u0, v0, u1, v1], detail, lit }: SlabProps) {
  const top = rect(floor, u0, v0, u1, v1);
  const side = `${line(floor, [u0, v1], [u1, v1], [u1, v0])}L${point(u1, v0, floor + DEPTH)}L${point(u1, v1, floor + DEPTH)}L${point(u0, v1, floor + DEPTH)}Z`;
  const tint = cn("fill-primary transition-opacity duration-500", lit ? "opacity-15" : "opacity-0");

  return (
    <m.g initial={false} animate={{ y: lit ? -8 : 0 }} transition={{ duration: 0.6, ease: EASE_PREMIUM }}>
      {/* Opaque base, so floors hide what is behind them */}
      <path d={side} className="fill-card" />
      <path d={top} className="fill-card" />
      <path d={side} className={tint} />
      <path d={top} className={tint} />
      <path
        d={`${side}${top}`}
        strokeWidth={1.25}
        className={cn("transition-[stroke] duration-500", lit ? "stroke-primary" : "stroke-foreground/25")}
      />
      <path
        d={detail}
        strokeWidth={1.25}
        className={cn("transition-[stroke] duration-500", lit ? "stroke-foreground" : "stroke-foreground/20")}
      />
    </m.g>
  );
}

/** A connection between two floors. Its light runs along it when `lit`. */
function Link({ u, v, from, to, lit }: { u: number; v: number; from: number; to: number; lit: boolean }) {
  const reduce = useReducedMotion();
  const d = `M${point(u, v, from)}L${point(u, v, to)}`;
  return (
    <>
      <path d={d} strokeWidth={1.25} strokeDasharray="3 5" className="stroke-foreground/30" />
      <m.path
        d={d}
        strokeWidth={2.5}
        initial={false}
        animate={{ pathLength: lit ? 1 : 0, opacity: lit ? 1 : 0 }}
        transition={{ duration: reduce ? 0 : 0.8, ease: EASE_PREMIUM }}
        className="stroke-accent"
      />
    </>
  );
}

const DETAIL = {
  web: `${line(FLOOR.top, [0, 10], [100, 10])}${rect(FLOOR.top, 8, 18, 46, 50)}${line(FLOOR.top, [56, 22], [92, 22])}${line(FLOOR.top, [56, 34], [80, 34])}${line(FLOOR.top, [56, 46], [88, 46])}`,
  phone: `${rect(FLOOR.top, 36, 73, 88, 95)}${line(FLOOR.top, [92, 80], [92, 88])}`,
  api: `${rect(FLOOR.api, 56, 22, 90, 42)}${rect(FLOOR.api, 56, 56, 90, 76)}${rect(FLOOR.api, 16, 66, 42, 92)}${line(FLOOR.api, [73, 42], [73, 56])}${line(FLOOR.api, [56, 66], [49, 66], [49, 79], [42, 79])}`,
  data: `${rect(FLOOR.data, 34, 34, 92, 92)}${line(FLOOR.data, [34, 48], [92, 48])}${line(FLOOR.data, [34, 63], [92, 63])}${line(FLOOR.data, [34, 78], [92, 78])}${line(FLOOR.data, [54, 34], [54, 92])}${line(FLOOR.data, [74, 34], [74, 92])}`,
};

/**
 * The layers of a product: web and mobile on top, the API in the middle, data
 * underneath. The active service lifts and lights the layers it covers.
 * Decorative: the list beside it says the same in words.
 */
export function StackDiagram({ service, className }: { service: string; className?: string }) {
  const parts = LIT[service] ?? ALL;
  const lit = (part: Part) => parts.includes(part);

  return (
    <svg viewBox="60 0 360 484" fill="none" strokeLinejoin="round" aria-hidden className={className}>
      {/* Drawn from the bottom up, so each floor covers the one below */}
      <Slab floor={FLOOR.data} area={[0, 0, 100, 100]} detail={DETAIL.data} lit={lit("data")} />
      <Link u={92} v={14} from={FLOOR.data} to={FLOOR.api} lit={lit("links")} />
      <Link u={14} v={92} from={FLOOR.data} to={FLOOR.api} lit={lit("links")} />
      <Link u={92} v={92} from={FLOOR.data} to={FLOOR.api} lit={lit("links")} />
      <Slab floor={FLOOR.api} area={[0, 0, 100, 100]} detail={DETAIL.api} lit={lit("api")} />
      <Link u={94} v={12} from={FLOOR.api} to={FLOOR.top} lit={lit("links")} />
      <Link u={94} v={90} from={FLOOR.api} to={FLOOR.top} lit={lit("links")} />
      <Slab floor={FLOOR.top} area={[0, 0, 100, 58]} detail={DETAIL.web} lit={lit("web")} />
      <Slab floor={FLOOR.top} area={[30, 68, 100, 100]} detail={DETAIL.phone} lit={lit("phone")} />
    </svg>
  );
}
