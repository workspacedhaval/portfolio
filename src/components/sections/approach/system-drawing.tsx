import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/** `loose` is where the block lies before the plan exists; `order` is its turn when the blocks are built. */
const BLOCKS = [
  { label: "Interface", x: 200, y: 130, width: 200, loose: "translate(-95px, -35px) rotate(-9deg)", order: 3 },
  { label: "API", x: 144, y: 262, width: 136, loose: "translate(-70px, 70px) rotate(6deg)", order: 1 },
  { label: "Services", x: 320, y: 262, width: 136, loose: "translate(95px, -60px) rotate(8deg)", order: 2 },
  { label: "Database", x: 200, y: 394, width: 200, loose: "translate(60px, 40px) rotate(-5deg)", order: 0 },
];
const BLOCK_HEIGHT = 76;

const GRID = Array.from({ length: 13 }, (_, i) => 60 + i * 40)
  .map((at) => `M${at} 60V540M60 ${at}H540`)
  .join("");
const LINKS = ["M240 206V262", "M360 206V262", "M240 338V394", "M360 338V394"];

const EASE = "duration-[900ms] ease-[var(--ease-premium)]";

/** A stroke that draws itself in when `on`, and back out when not. */
function Stroke({ d, on, delay = 0, className, width }: { d: string; on: boolean; delay?: number; className?: string; width?: number }) {
  return (
    <path
      d={d}
      pathLength={1}
      strokeDasharray="1 1"
      strokeWidth={width}
      style={{ strokeDashoffset: on ? 0 : 1, transitionDelay: on ? `${delay}ms` : "0ms" }}
      className={cn("transition-[stroke-dashoffset,opacity]", EASE, on ? "opacity-100" : "opacity-0", className)}
    />
  );
}

interface SystemDrawingProps {
  /** 0 to 4, one per process step. Each stage builds on the one before. */
  stage: number;
  /** Small inline version: heavier strokes, no labels. */
  compact?: boolean;
  className?: string;
}

/**
 * One system, drawn over the five process steps: loose notes around a question,
 * a plan on a grid, built blocks, a direct route inside a guarded boundary,
 * and finally the loop back to the start. Decorative; the steps carry the meaning.
 */
export function SystemDrawing({ stage, compact = false, className }: SystemDrawingProps) {
  const planned = stage >= 1;
  const built = stage >= 2;
  const optimized = stage >= 3;
  const delivered = stage >= 4;

  return (
    <svg
      viewBox="0 0 600 600"
      fill="none"
      strokeWidth={compact ? 4 : 2}
      aria-hidden
      className={cn("aspect-square w-full text-foreground", className)}
    >
      {/* Understand */}
      <text
        x={300}
        y={352}
        textAnchor="middle"
        fontSize={190}
        className={cn(
          "fill-primary font-serif italic transition-opacity",
          EASE,
          planned ? "opacity-0" : "opacity-100"
        )}
      >
        ?
      </text>

      {/* Architect */}
      <path
        d={GRID}
        strokeWidth={compact ? 2 : 1}
        className={cn(
          "stroke-foreground transition-opacity",
          EASE,
          stage === 1 ? "opacity-15" : planned ? "opacity-5" : "opacity-0"
        )}
      />
      {LINKS.map((d, index) => (
        <Stroke key={d} d={d} on={planned} delay={500 + index * 90} className="stroke-foreground" />
      ))}

      {/* Optimize: the short way through, inside a boundary */}
      <Stroke d="M300 206V394" on={optimized} width={compact ? 14 : 10} className="stroke-accent" />
      <Stroke
        d="M300 108H454A24 24 0 0 1 478 132V468A24 24 0 0 1 454 492H146A24 24 0 0 1 122 468V132A24 24 0 0 1 146 108Z"
        on={optimized}
        delay={250}
        className="stroke-foreground"
      />

      {/* Deliver: and round again */}
      <Stroke
        d="M347.9 28.2A276 276 0 1 1 183.4 49.9"
        on={delivered}
        className="stroke-primary duration-[1600ms]"
      />
      <Stroke d="M165.7 46.8L183.4 49.9L174.4 65.5" on={delivered} delay={900} className="stroke-primary" />

      {BLOCKS.map(({ label, x, y, width, loose, order }) => {
        const buildDelay: CSSProperties = { transitionDelay: built ? `${order * 130}ms` : "0ms" };
        return (
          <g
            key={label}
            style={{ transform: planned ? "translate(0px, 0px) rotate(0deg)" : loose }}
            className={cn("origin-center transition-transform [transform-box:fill-box]", EASE)}
          >
            {/* Dashed until it is built */}
            <rect x={x} y={y} width={width} height={BLOCK_HEIGHT} rx={6} strokeDasharray="9 7" className="fill-background stroke-foreground" />
            <rect
              x={x}
              y={y}
              width={width}
              height={BLOCK_HEIGHT}
              rx={6}
              style={buildDelay}
              className={cn(
                "origin-bottom fill-primary transition-transform [transform-box:fill-box]",
                EASE,
                built ? "scale-y-100" : "scale-y-0"
              )}
            />
            <path
              d={`M${x + 22} ${y + 29}H${x + width - 34}M${x + 22} ${y + 48}H${x + width * 0.6}`}
              style={buildDelay}
              className={cn(
                "transition-[opacity,stroke]",
                EASE,
                built ? "stroke-background" : "stroke-muted-foreground",
                planned && !compact ? "opacity-0" : "opacity-100"
              )}
            />
            {compact ? null : (
              <text
                x={x + width / 2}
                y={y + 45}
                textAnchor="middle"
                fontSize={20}
                style={buildDelay}
                className={cn(
                  "font-mono transition-[opacity,fill]",
                  EASE,
                  built ? "fill-background" : "fill-foreground",
                  planned ? "opacity-100" : "opacity-0"
                )}
              >
                {label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
