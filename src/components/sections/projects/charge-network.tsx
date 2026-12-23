import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";

const draw = (len: number, delay = 0) => ({ "data-draw": "", style: { "--len": len, "--d": delay } as CSSProperties });

const STREETS = [
  "M-20 120 C 220 90 420 170 640 130 S 1040 60 1240 110",
  "M-20 250 C 180 290 380 210 600 250 S 980 330 1240 260",
  "M-20 400 C 240 360 460 450 700 410 S 1060 380 1240 430",
  "M150 -20 C 180 160 110 340 170 580",
  "M390 -20 C 350 140 430 330 380 580",
  "M930 -20 C 970 170 890 360 950 580",
  "M1110 -20 C 1080 180 1140 330 1100 580",
];

/** x, y, ring radius */
const STATIONS = [
  [164, 268, 22],
  [384, 226, 14],
  [398, 428, 18],
  [940, 306, 24],
  [1094, 92, 16],
] as const;

/** A route across a street grid to the nearest charger. Illustrative only: not a screen from the product. */
export function ChargeNetwork() {
  return (
    <Reveal y={0} className="size-full">
      <svg
        viewBox="0 0 1200 560"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        aria-hidden
        className="motif size-full"
      >
        {STREETS.map((d, i) => (
          <path key={d} d={d} strokeOpacity={0.2} {...draw(1500, i * 60)} />
        ))}

        {STATIONS.map(([x, y, r]) => (
          <g key={`${x}-${y}`} className="opacity-60 transition-opacity duration-700 group-hover:opacity-100">
            <circle cx={x} cy={y} r={r} strokeOpacity={0.6} />
            <circle cx={x} cy={y} r={4} fill="currentColor" stroke="none" />
          </g>
        ))}

        {/* The route */}
        <path
          d="M164 268 C 250 282 330 232 384 226 C 470 218 520 236 566 246"
          strokeWidth={3}
          strokeLinecap="round"
          {...draw(480, 500)}
        />

        {/* The charger it arrives at */}
        <g>
          <circle cx={680} cy={250} r={176} strokeOpacity={0.14} {...draw(1200, 200)} />
          <circle cx={680} cy={250} r={146} strokeOpacity={0.24} {...draw(1000, 300)} />
          <circle cx={680} cy={250} r={114} strokeOpacity={0.28} strokeWidth={10} />
          <g
            className="transition-transform duration-[1.8s] ease-[var(--ease-premium)] group-hover:rotate-[50deg]"
            style={{ transformOrigin: "680px 250px" }}
          >
            <path d="M680 136 A 114 114 0 1 1 581.3 307" strokeWidth={10} strokeLinecap="round" {...draw(500, 900)} />
          </g>
          <path d="M698 184 L646 260 H680 L662 316 L716 238 H682 Z" fill="currentColor" stroke="none" />
        </g>
      </svg>
    </Reveal>
  );
}
