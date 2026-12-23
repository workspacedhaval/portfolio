import type { CSSProperties, ReactNode } from "react";
import type { ProjectMotif as MotifKind } from "@/types";

/*
 * Abstract line motifs, one per project, interpreting what each product does.
 * They are explicitly NOT screenshots (the caption says so). Strokes use
 * `currentColor` (the project's accent) and draw in via [data-draw] when the
 * parent reveal becomes visible; hover behaviour is plain CSS on `group`.
 */

const C = { cx: 240, cy: 180 };
const origin: CSSProperties = { transformOrigin: `${C.cx}px ${C.cy}px` };
const draw = (len: number, delay = 0) => ({ "data-draw": "", style: { "--len": len, "--d": delay } as CSSProperties });

/** `label` documents the motif's meaning for maintainers; the SVG itself is decorative. */
function Frame({ children, label }: { children: ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 480 360" className="motif size-full overflow-visible" fill="none" stroke="currentColor" aria-hidden data-motif={label}>
      {children}
    </svg>
  );
}

function Charge() {
  return (
    <Frame label="Charge rings">
      <g className="transition-transform duration-[2s] ease-[var(--ease-premium)] group-hover:rotate-[40deg]" style={origin}>
        {[44, 76, 108, 140].map((r, i) => (
          <circle key={r} cx={C.cx} cy={C.cy} r={r} strokeOpacity={0.14 + i * 0.05} strokeWidth={1} {...draw(900, i * 120)} />
        ))}
        {/* charge progress on the outer ring */}
        <circle
          cx={C.cx}
          cy={C.cy}
          r={140}
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeDasharray="620 900"
          transform={`rotate(-90 ${C.cx} ${C.cy})`}
          className="opacity-90"
        />
        {[0, 72, 144, 216, 288].map((deg) => {
          const a = (deg * Math.PI) / 180;
          return <circle key={deg} cx={C.cx + Math.cos(a) * 108} cy={C.cy + Math.sin(a) * 108} r={3} fill="currentColor" stroke="none" />;
        })}
      </g>
      <path d="M250 142 L226 186 H246 L232 220" strokeWidth={2} strokeLinejoin="round" {...draw(140, 500)} />
      <path d="M0 330 C 90 320 140 260 190 222" strokeOpacity={0.4} {...draw(260, 300)} />
      <path d="M480 40 C 400 50 350 100 318 128" strokeOpacity={0.4} {...draw(220, 400)} />
    </Frame>
  );
}

function Migration() {
  const left = [
    [110, 180, 26, "React.js"],
    [62, 110, 9, ""],
    [70, 252, 12, "Firebase"],
    [150, 100, 6, ""],
  ] as const;
  const right = [
    [370, 180, 30, "Next.js"],
    [420, 104, 10, ""],
    [410, 258, 13, "Supabase"],
    [330, 92, 6, ""],
  ] as const;
  return (
    <Frame label="Migration between two systems">
      {[
        "M136 172 C 210 120 280 120 340 170",
        "M134 190 C 210 240 280 240 340 192",
        "M82 252 C 190 330 300 320 397 262",
      ].map((d, i) => (
        <path key={d} d={d} strokeWidth={1.2} strokeOpacity={0.55} {...draw(320, 300 + i * 160)} />
      ))}
      <g className="transition-opacity duration-700 group-hover:opacity-40">
        {left.map(([x, y, r, label]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} strokeOpacity={0.6} {...draw(200)} />
            {label ? (
              <text x={x} y={y + r + 16} textAnchor="middle" fill="currentColor" stroke="none" className="font-mono text-[10px]" opacity={0.6}>
                {label}
              </text>
            ) : null}
          </g>
        ))}
      </g>
      <g className="opacity-70 transition-opacity duration-700 group-hover:opacity-100">
        {right.map(([x, y, r, label]) => (
          <g key={`${x}-${y}`}>
            <circle cx={x} cy={y} r={r} fill="currentColor" fillOpacity={0.08} {...draw(220, 600)} />
            {label ? (
              <text x={x} y={y + r + 16} textAnchor="middle" fill="currentColor" stroke="none" className="font-mono text-[10px]">
                {label}
              </text>
            ) : null}
          </g>
        ))}
      </g>
    </Frame>
  );
}

function Refactor() {
  const tangled = [
    "M20 80 C 80 20, 120 200, 200 120",
    "M20 130 C 70 260, 140 40, 205 170",
    "M20 190 C 100 120, 90 300, 200 220",
    "M20 240 C 60 160, 170 330, 205 270",
    "M20 290 C 120 250, 60 120, 200 300",
  ];
  return (
    <Frame label="Tangled lines resolving into order">
      <g className="transition-opacity duration-700 group-hover:opacity-30">
        {tangled.map((d, i) => (
          <path key={d} d={d} strokeOpacity={0.45} {...draw(420, i * 90)} />
        ))}
      </g>
      <line x1={240} y1={40} x2={240} y2={320} strokeOpacity={0.25} strokeDasharray="3 6" />
      <g className="transition-transform duration-700 group-hover:translate-x-2">
        {[100, 140, 180, 220, 260].map((y, i) => (
          <path key={y} d={`M270 ${y} H460`} strokeWidth={1.6} strokeLinecap="round" {...draw(200, 700 + i * 90)} />
        ))}
      </g>
    </Frame>
  );
}

function Facets() {
  return (
    <Frame label="Faceted stone and rising bids">
      <g className="transition-transform duration-[1.6s] ease-[var(--ease-premium)] group-hover:-translate-y-2 group-hover:scale-[1.04]" style={{ transformOrigin: "200px 180px" }}>
        <path d="M200 60 L290 130 L200 310 L110 130 Z" strokeWidth={1.4} {...draw(700)} />
        <path d="M110 130 H290" strokeOpacity={0.6} {...draw(200, 300)} />
        <path d="M155 95 L200 130 L245 95" strokeOpacity={0.6} {...draw(200, 450)} />
        <path d="M155 130 L200 310 L245 130 M200 130 V310" strokeOpacity={0.35} {...draw(500, 600)} />
        <path d="M155 95 L110 130 M245 95 L290 130" strokeOpacity={0.35} {...draw(200, 500)} />
      </g>
      {/* rising bids */}
      {[46, 70, 92, 128, 164].map((h, i) => (
        <line
          key={h}
          x1={350 + i * 22}
          x2={350 + i * 22}
          y1={300}
          y2={300 - h}
          strokeWidth={i === 4 ? 2.4 : 1.4}
          strokeOpacity={i === 4 ? 1 : 0.45}
          strokeLinecap="round"
          {...draw(200, 800 + i * 110)}
        />
      ))}
      <line x1={336} x2={460} y1={300} y2={300} strokeOpacity={0.3} />
    </Frame>
  );
}

function Broadcast() {
  return (
    <Frame label="Live broadcast across a globe">
      <circle cx={C.cx} cy={C.cy} r={120} strokeOpacity={0.4} {...draw(800)} />
      <g className="transition-transform duration-[2.4s] ease-[var(--ease-premium)] group-hover:rotate-[25deg]" style={origin}>
        {[30, 70, 105].map((rx, i) => (
          <ellipse key={rx} cx={C.cx} cy={C.cy} rx={rx} ry={120} strokeOpacity={0.22} {...draw(800, 200 + i * 120)} />
        ))}
        {[-60, 0, 60].map((dy) => (
          <path key={dy} d={`M${C.cx - Math.sqrt(120 * 120 - dy * dy)} ${C.cy + dy} H${C.cx + Math.sqrt(120 * 120 - dy * dy)}`} strokeOpacity={0.18} />
        ))}
      </g>
      <path d="M168 132 C 210 60, 300 70, 322 150" strokeWidth={1.6} {...draw(240, 700)} />
      <circle cx={168} cy={132} r={5} fill="currentColor" stroke="none" />
      <circle cx={322} cy={150} r={5} fill="currentColor" stroke="none" />
      {/* signal waves */}
      {[14, 26, 38].map((r, i) => (
        <path
          key={r}
          d={`M${168 - r} ${132 - r * 0.2} A ${r} ${r} 0 0 1 ${168 - r * 0.2} ${132 - r}`}
          strokeOpacity={0.7 - i * 0.2}
          className="origin-center group-hover:animate-pulse"
        />
      ))}
    </Frame>
  );
}

function Matrix() {
  const cols = 10;
  const rows = 6;
  const picked = new Set(["2-1", "5-3", "7-2", "8-4"]);
  return (
    <Frame label="Discovery and booking grid">
      {Array.from({ length: cols * rows }, (_, i) => {
        const x = i % cols;
        const y = Math.floor(i / cols);
        const key = `${x}-${y}`;
        const on = picked.has(key);
        return (
          <circle
            key={key}
            cx={60 + x * 40}
            cy={80 + y * 40}
            r={on ? 4.5 : 1.8}
            fill="currentColor"
            stroke="none"
            opacity={on ? 1 : 0.28}
            className="transition-opacity duration-500 group-hover:opacity-100"
          />
        );
      })}
      <path d="M140 120 L260 200 L340 160 L380 240" strokeWidth={1.4} strokeLinejoin="round" {...draw(400, 400)} />
      {[
        [140, 120],
        [260, 200],
        [340, 160],
        [380, 240],
      ].map(([x, y], i) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r={12} strokeOpacity={0.5} {...draw(80, 600 + i * 120)} />
      ))}
    </Frame>
  );
}

const MOTIFS: Record<MotifKind, () => React.JSX.Element> = {
  charge: Charge,
  migration: Migration,
  refactor: Refactor,
  facets: Facets,
  broadcast: Broadcast,
  matrix: Matrix,
};

export function ProjectMotif({ kind }: { kind: MotifKind }) {
  const Motif = MOTIFS[kind];
  return <Motif />;
}
