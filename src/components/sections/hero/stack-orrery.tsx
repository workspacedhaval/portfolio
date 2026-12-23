"use client";

import { useEffect, useRef } from "react";

/*
 * "One product, three layers": a glowing core (the product) orbited by three
 * inclined rings: frontend, backend and data. Only the rings are named; the
 * technologies themselves belong to the Skills section. Any element in the hero
 * with `data-rings="0 2"` lights up those rings while the pointer is over it.
 * Plain Canvas 2D: no dependencies, no WebGL.
 *
 * Budget: one rAF loop that pauses off-screen / in background tabs, capped
 * DPR, fewer particles on small screens, a single static frame for
 * prefers-reduced-motion. Decorative only (aria-hidden); the same facts are
 * in the page text.
 */

type RGB = readonly [number, number, number];

interface RingSpec {
  radius: number; // relative to the scene's base size
  incline: number; // rotation around X (radians) → ellipse flatness
  roll: number; // rotation around Z (radians) → ellipse angle
  speed: number; // radians per ms
  label: string;
  /** Where the label is parked on the ring (radians). Each spot keeps clear of the others. */
  labelAngle: number;
  color: RGB;
  /** Larger bodies among the particles. */
  nodes: number;
  particles: number;
}

const RINGS: RingSpec[] = [
  {
    radius: 0.44,
    incline: 0.98,
    roll: -0.38,
    speed: 0.00016,
    label: "Frontend",
    labelAngle: -0.5,
    color: [127, 247, 255],
    nodes: 2,
    particles: 24,
  },
  {
    radius: 0.7,
    incline: 1.12,
    roll: 0.34,
    speed: -0.00011,
    label: "Backend",
    labelAngle: -0.75,
    color: [62, 230, 208],
    nodes: 2,
    particles: 30,
  },
  {
    radius: 0.97,
    incline: 1.22,
    roll: -0.1,
    speed: 0.00007,
    label: "Data",
    labelAngle: -0.35,
    color: [120, 205, 196],
    nodes: 3,
    particles: 36,
  },
];

interface Body {
  ring: number;
  angle: number;
  radiusJitter: number;
  lift: number;
  size: number;
  phase: number;
  node: boolean;
}

interface Dust {
  x: number;
  y: number;
  z: number;
  size: number;
  phase: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
  body: Body;
}

const FOCAL = 1100;
const easeOut = (t: number) => 1 - Math.pow(1 - Math.min(Math.max(t, 0), 1), 3);
const rgba = ([r, g, b]: RGB, a: number) => `rgba(${r},${g},${b},${a})`;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export function StackOrrery({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const monoFamily =
      getComputedStyle(document.documentElement).getPropertyValue("--font-jetbrains-mono").trim() || "monospace";

    let width = 0;
    let height = 0;
    let dpr = 1;
    let cx = 0;
    let cy = 0;
    let base = 0;
    let compact = false;
    let bodies: Body[] = [];
    let dust: Dust[] = [];

    const pointer = { x: -9999, y: -9999, active: false };
    const tilt = { x: 0, y: 0, tx: 0, ty: 0 };
    /** 0 to 1 per ring: how strongly the page is pointing at it, easing towards `ringTarget`. */
    const ringFocus = RINGS.map(() => 0);
    const ringTarget = RINGS.map(() => 0);

    const build = () => {
      const rand = seeded(7);
      const density = compact ? 0.55 : 1;
      bodies = [];
      RINGS.forEach((ring, ringIndex) => {
        for (let i = 0; i < ring.nodes; i++) {
          bodies.push({
            ring: ringIndex,
            angle: (i / ring.nodes) * Math.PI * 2 + ringIndex * 0.7,
            radiusJitter: 0,
            lift: 0,
            size: 2.4,
            phase: rand() * Math.PI * 2,
            node: true,
          });
        }
        const count = Math.round(ring.particles * density);
        for (let i = 0; i < count; i++) {
          bodies.push({
            ring: ringIndex,
            angle: rand() * Math.PI * 2,
            radiusJitter: (rand() - 0.5) * 0.09,
            lift: (rand() - 0.5) * 0.05,
            size: 0.6 + rand() * 1.4,
            phase: rand() * Math.PI * 2,
            node: false,
          });
        }
      });
      dust = Array.from({ length: compact ? 28 : 64 }, () => {
        const theta = rand() * Math.PI * 2;
        const phi = Math.acos(2 * rand() - 1);
        const r = 0.9 + rand() * 0.8;
        return {
          x: r * Math.sin(phi) * Math.cos(theta),
          y: r * Math.sin(phi) * Math.sin(theta),
          z: r * Math.cos(phi),
          size: 0.4 + rand() * 0.9,
          phase: rand() * Math.PI * 2,
        };
      });
    };

    const resize = () => {
      const rect = host.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      compact = width < 768;
      dpr = Math.min(window.devicePixelRatio || 1, compact ? 1.5 : 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (compact) {
        cx = width * 0.5;
        cy = height * 0.27;
        base = Math.min(width * 0.5, height * 0.34);
      } else {
        cx = width * 0.74;
        cy = height * 0.47;
        base = Math.min(width * (width < 1024 ? 0.19 : 0.235), height * 0.46);
      }
      build();
    };

    /** Ring-local point → rotated, tilted, perspective-projected screen point. */
    const project = (ring: RingSpec, angle: number, radius: number, lift: number) => {
      const x0 = Math.cos(angle) * radius;
      const y0 = Math.sin(angle) * radius;
      const z0 = lift;
      // incline around X
      const y1 = y0 * Math.cos(ring.incline) - z0 * Math.sin(ring.incline);
      const z1 = y0 * Math.sin(ring.incline) + z0 * Math.cos(ring.incline);
      // roll around Z
      const x2 = x0 * Math.cos(ring.roll) - y1 * Math.sin(ring.roll);
      const y2 = x0 * Math.sin(ring.roll) + y1 * Math.cos(ring.roll);
      return tiltProject(x2, y2, z1);
    };

    const tiltProject = (x: number, y: number, z: number) => {
      // pointer tilt: yaw (around Y), then pitch (around X)
      const cosY = Math.cos(tilt.y);
      const sinY = Math.sin(tilt.y);
      const x3 = x * cosY + z * sinY;
      const z3 = -x * sinY + z * cosY;
      const cosX = Math.cos(tilt.x);
      const sinX = Math.sin(tilt.x);
      const y4 = y * cosX - z3 * sinX;
      const z4 = y * sinX + z3 * cosX;
      const zPx = z4 * base;
      const scale = FOCAL / (FOCAL + zPx);
      return { x: cx + x3 * base * scale, y: cy + y4 * base * scale, z: zPx, scale };
    };

    let start = 0;
    let last = 0;

    const draw = (now: number) => {
      const elapsed = reduced ? 1e6 : now - start;
      const dt = Math.min(now - last || 16, 48);
      last = now;

      tilt.x += (tilt.tx - tilt.x) * 0.045;
      tilt.y += (tilt.ty - tilt.y) * 0.045;
      ringTarget.forEach((target, i) => {
        ringFocus[i] += (target - ringFocus[i]) * 0.09;
      });
      const anyFocus = Math.max(...ringFocus);
      /** The ring in focus brightens and the others step back. */
      const emphasis = (i: number) => 1 + ringFocus[i] * 1.6 - (anyFocus - ringFocus[i]) * 0.55;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      const coreIn = easeOut((elapsed - 150) / 1500);
      const labelsIn = easeOut((elapsed - 2100) / 1000);
      const breathe = reduced ? 1 : 1 + Math.sin(now * 0.0011) * 0.035;
      const near = pointer.active ? Math.max(0, 1 - Math.hypot(pointer.x - cx, pointer.y - cy) / (base * 0.9)) : 0;

      // Distant dust (slow drift, tilts with the system for depth)
      const drift = reduced ? 0 : now * 0.00002;
      for (const d of dust) {
        const a = drift;
        const x = d.x * Math.cos(a) - d.z * Math.sin(a);
        const z = d.x * Math.sin(a) + d.z * Math.cos(a);
        const p = tiltProject(x, d.y, z);
        const twinkle = 0.35 + 0.35 * Math.sin(now * 0.0012 + d.phase);
        ctx.fillStyle = rgba([150, 230, 225], 0.22 * twinkle * coreIn);
        ctx.beginPath();
        ctx.arc(p.x, p.y, d.size * p.scale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Halo
      const haloR = base * 1.05 * breathe;
      const halo = ctx.createRadialGradient(cx, cy, 0, cx, cy, haloR);
      halo.addColorStop(0, `rgba(62,230,208,${0.13 * coreIn + near * 0.07})`);
      halo.addColorStop(0.35, `rgba(62,230,208,${0.04 * coreIn})`);
      halo.addColorStop(1, "rgba(62,230,208,0)");
      ctx.fillStyle = halo;
      ctx.fillRect(cx - haloR, cy - haloR, haloR * 2, haloR * 2);

      // Ring paths (drawn in progressively during the entrance)
      RINGS.forEach((ring, index) => {
        const ringIn = easeOut((elapsed - 500 - index * 280) / 1500);
        if (ringIn <= 0) return;
        const segments = 120;
        const visible = Math.ceil(segments * ringIn);
        ctx.beginPath();
        for (let s = 0; s <= visible; s++) {
          const p = project(ring, (s / segments) * Math.PI * 2 + index, ring.radius, 0);
          if (s === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.strokeStyle = rgba(ring.color, 0.17 * ringIn * emphasis(index));
        ctx.lineWidth = 1 + ringFocus[index] * 0.6;
        ctx.stroke();
      });

      // Orbiting bodies
      const projected: Projected[] = [];
      for (const body of bodies) {
        const ring = RINGS[body.ring];
        if (!reduced) body.angle += ring.speed * dt * (body.node ? 0.85 : 1);
        const p = project(ring, body.angle, ring.radius * (1 + body.radiusJitter), body.lift);
        let { x, y } = p;
        // Pointer pushes nearby particles aside
        if (pointer.active) {
          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 0.01) {
            const push = (1 - dist / 110) * 16;
            x += (dx / dist) * push;
            y += (dy / dist) * push;
          }
        }
        projected.push({ x, y, z: p.z, scale: p.scale, body });
      }

      // Connections between nearby bodies on screen
      const linkDist = base * (compact ? 0.2 : 0.16);
      ctx.lineWidth = 0.6;
      for (let i = 0; i < projected.length; i++) {
        const a = projected[i];
        const ringInA = easeOut((elapsed - 900 - a.body.ring * 280) / 1400);
        if (ringInA <= 0) continue;
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > linkDist || Math.abs(dy) > linkDist) continue;
          const dist = Math.hypot(dx, dy);
          if (dist > linkDist) continue;
          const alpha = (1 - dist / linkDist) * 0.13 * ringInA * emphasis(a.body.ring);
          ctx.strokeStyle = rgba(RINGS[a.body.ring].color, alpha);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      // Pointer threads to the closest bodies
      if (pointer.active) {
        for (const p of projected) {
          const dist = Math.hypot(p.x - pointer.x, p.y - pointer.y);
          if (dist < 150) {
            ctx.strokeStyle = `rgba(127,247,255,${(1 - dist / 150) * 0.35})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(pointer.x, pointer.y);
            ctx.lineTo(p.x, p.y);
            ctx.stroke();
          }
        }
      }

      const drawBody = (p: Projected) => {
        const ring = RINGS[p.body.ring];
        const ringIn = easeOut((elapsed - 800 - p.body.ring * 280) / 1400);
        if (ringIn <= 0) return;
        const depth = Math.min(Math.max(0.55 + (-p.z / base) * 0.45, 0.25), 1) * Math.min(emphasis(p.body.ring), 1.5);
        const twinkle = reduced ? 1 : 0.7 + 0.3 * Math.sin(now * 0.002 + p.body.phase);
        const r = p.body.size * p.scale;

        if (p.body.node) {
          const hover = pointer.active ? Math.max(0, 1 - Math.hypot(p.x - pointer.x, p.y - pointer.y) / 70) : 0;
          // Energy beam to the core when a node is hovered
          if (hover > 0) {
            ctx.strokeStyle = rgba(ring.color, 0.5 * hover);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(cx, cy);
            ctx.stroke();
          }
          ctx.fillStyle = rgba(ring.color, (0.18 + hover * 0.3) * ringIn * depth);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r * 3.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = rgba([235, 255, 252], 0.95 * ringIn * depth);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = rgba(ring.color, 0.75 * twinkle * ringIn * depth);
          ctx.beginPath();
          ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      };

      // Back half, core, front half: cheap depth sorting.
      for (const p of projected) if (p.z > 0) drawBody(p);

      // Energy core
      const coreR = base * 0.16 * breathe * (0.4 + 0.6 * coreIn);
      const glow = ctx.createRadialGradient(cx, cy, 0, cx, cy, coreR * 2.6);
      glow.addColorStop(0, `rgba(210,255,250,${0.9 * coreIn})`);
      glow.addColorStop(0.18, `rgba(127,247,255,${(0.45 + near * 0.2) * coreIn})`);
      glow.addColorStop(0.5, `rgba(62,230,208,${0.16 * coreIn})`);
      glow.addColorStop(1, "rgba(62,230,208,0)");
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(cx, cy, coreR * 2.6, 0, Math.PI * 2);
      ctx.fill();
      // Inner rotating filaments give the core structure instead of a flat blob
      if (coreIn > 0) {
        ctx.lineWidth = 0.8;
        for (let k = 0; k < 3; k++) {
          const spin = (reduced ? 0 : now * 0.00035) * (k % 2 ? -1 : 1) + k;
          ctx.strokeStyle = `rgba(200,255,250,${0.28 * coreIn})`;
          ctx.beginPath();
          ctx.ellipse(cx, cy, coreR * (0.95 - k * 0.12), coreR * (0.35 + k * 0.12), spin, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      for (const p of projected) if (p.z <= 0) drawBody(p);

      // Ring names, parked so they never drift over the headline or each other
      if (labelsIn > 0) {
        ctx.font = `500 ${compact ? 11 : 13}px ${monoFamily}`;
        RINGS.forEach((ring, index) => {
          // Phones have no room to the right of the widest ring, so its name sits at the left.
          const angle = compact && index === RINGS.length - 1 ? Math.PI : ring.labelAngle;
          const p = project(ring, angle, ring.radius, 0);
          const strength = labelsIn * Math.min(emphasis(index), 1.2);
          ctx.strokeStyle = rgba(ring.color, 0.8 * strength);
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 4.5 + ringFocus[index] * 2, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = `rgba(230,235,232,${0.82 * strength})`;
          const textWidth = ctx.measureText(ring.label).width;
          const fits = p.x + 13 + textWidth < width - 8;
          ctx.fillText(ring.label, fits ? p.x + 13 : p.x - 13 - textWidth, p.y + 4);
        });
      }

      ctx.globalCompositeOperation = "source-over";
    };

    // ── Loop control ───────────────────────────────────────────
    let frame = 0;
    let inView = true;
    // The scene waits for the main thread to go idle, so it never competes with first paint.
    let ready = false;
    const loop = (now: number) => {
      draw(now);
      frame = requestAnimationFrame(loop);
    };
    const play = () => {
      if (!ready || reduced || frame || !inView || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(loop);
    };
    const pause = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    resize();
    const begin = () => {
      ready = true;
      start = performance.now();
      if (reduced) draw(start);
      else play();
    };
    const idle = typeof window.requestIdleCallback === "function";
    const idleId = idle ? window.requestIdleCallback(begin, { timeout: 1200 }) : window.setTimeout(begin, 300);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduced && ready) draw(performance.now());
    });
    ro.observe(host);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) play();
      else pause();
    });
    io.observe(host);

    const onVisibility = () => (document.hidden ? pause() : play());
    document.addEventListener("visibilitychange", onVisibility);

    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
      pointer.active = true;
      tilt.ty = ((pointer.x - width / 2) / width) * 0.5;
      tilt.tx = -((pointer.y - height / 2) / height) * 0.35;
      const target = event.target instanceof Element ? event.target.closest<HTMLElement>("[data-rings]") : null;
      const rings = target?.dataset.rings?.split(" ") ?? [];
      ringTarget.forEach((_, i) => {
        ringTarget[i] = rings.includes(String(i)) ? 1 : 0;
      });
    };
    const onLeave = () => {
      pointer.active = false;
      ringTarget.fill(0);
      tilt.tx = 0;
      tilt.ty = 0;
    };
    if (finePointer && !reduced) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
    }

    return () => {
      if (idle) window.cancelIdleCallback(idleId);
      else window.clearTimeout(idleId);
      pause();
      ro.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} aria-hidden className={className} />;
}
