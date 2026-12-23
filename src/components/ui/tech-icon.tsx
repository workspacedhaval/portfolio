import {
  siDocker,
  siFirebase,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPhp,
  siPrisma,
  siReact,
  siSupabase,
  siSvelte,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";
import type { TechKey } from "@/types";
import { cn } from "@/lib/utils";

/**
 * Brand marks from Simple Icons (CC0), imported individually so only these
 * paths end up in the bundle. Near-black brand colours (Next.js, Prisma) are
 * rendered white so they stay visible on the dark theme.
 */
const ICONS: Record<TechKey, { icon: SimpleIcon; color?: string }> = {
  react: { icon: siReact },
  nextjs: { icon: siNextdotjs, color: "#ffffff" },
  svelte: { icon: siSvelte },
  typescript: { icon: siTypescript },
  javascript: { icon: siJavascript },
  nodejs: { icon: siNodedotjs },
  php: { icon: siPhp },
  reactnative: { icon: siReact },
  mysql: { icon: siMysql },
  mongodb: { icon: siMongodb },
  supabase: { icon: siSupabase },
  firebase: { icon: siFirebase },
  prisma: { icon: siPrisma, color: "#ffffff" },
  docker: { icon: siDocker },
};

export function techColor(tech: TechKey) {
  const entry = ICONS[tech];
  return entry.color ?? `#${entry.icon.hex}`;
}

export function TechIcon({ tech, className }: { tech: TechKey; className?: string }) {
  const { icon } = ICONS[tech];
  return (
    <svg role="img" aria-hidden viewBox="0 0 24 24" className={cn("size-5", className)} fill={techColor(tech)}>
      <path d={icon.path} />
    </svg>
  );
}
