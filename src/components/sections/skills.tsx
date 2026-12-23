import type { CSSProperties } from "react";
import { Reveal } from "@/components/motion/reveal";
import { SplitWords } from "@/components/motion/split-words";
import { StaggerItem, StaggerList } from "@/components/motion/stagger";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { TechIcon, techColor } from "@/components/ui/tech-icon";
import { skillCategories } from "@/data/skills";
import { cn } from "@/lib/utils";
import type { Skill } from "@/types";

interface CategoryLayout {
  /** Width of the category in the 12-column grid. */
  group: string;
  /** Tile grid inside it. */
  tiles: string;
  /** How many of its first tiles are large. */
  large: number;
  /** Extra classes by tile position, to fill each row exactly. */
  tile?: (index: number) => string;
}

/** Keyed by category id. A category without an entry gets the default, so new ones need no changes here. */
const LAYOUT: Record<string, CategoryLayout> = {
  frontend: {
    group: "md:col-span-12 lg:col-span-7",
    tiles: "grid-cols-2 sm:grid-cols-6",
    large: 2,
    tile: (index) => (index < 2 ? "sm:col-span-3" : index === 4 ? "col-span-2" : "sm:col-span-2"),
  },
  backend: { group: "md:col-span-7 lg:col-span-5", tiles: "grid-cols-2", large: 2 },
  mobile: { group: "md:col-span-5 lg:col-span-3", tiles: "grid-cols-1", large: 1 },
  database: { group: "md:col-span-7 lg:col-span-5", tiles: "grid-cols-2", large: 0 },
  tools: { group: "md:col-span-5 lg:col-span-4", tiles: "grid-cols-2 md:grid-cols-1", large: 0 },
};
const DEFAULT_LAYOUT: CategoryLayout = { group: "md:col-span-6", tiles: "grid-cols-2", large: 0 };

function SkillTile({ skill, large }: { skill: Skill; large: boolean }) {
  return (
    <div
      style={{ "--brand": techColor(skill.tech) } as CSSProperties}
      className={cn(
        "skill-tile group/tile relative flex h-full flex-col justify-between gap-8 overflow-hidden rounded-lg p-4 md:p-5",
        large ? "min-h-40 md:min-h-44" : "min-h-32 md:min-h-36"
      )}
    >
      {/* The mark again, oversized and cropped, as the tile's artwork */}
      <TechIcon
        tech={skill.tech}
        className={cn(
          "absolute -right-[8%] -bottom-[18%] opacity-[0.07] transition-[opacity,rotate,scale] duration-700 ease-[var(--ease-premium)] group-hover/tile:opacity-[0.18] motion-safe:group-hover/tile:scale-110 motion-safe:group-hover/tile:-rotate-6",
          large ? "size-40 md:size-48" : "size-28 md:size-32"
        )}
      />
      <TechIcon
        tech={skill.tech}
        className={cn(
          "relative transition-[scale] duration-500 ease-[var(--ease-premium)] motion-safe:group-hover/tile:scale-110",
          large ? "size-10 md:size-12" : "size-8 md:size-9"
        )}
      />
      <span
        className={cn(
          "relative",
          large
            ? "font-display text-2xl leading-none tracking-[-0.03em] md:text-[1.9rem]"
            : "text-[0.95rem] leading-tight font-medium md:text-base"
        )}
      >
        {skill.name}
      </span>
    </div>
  );
}

export function Skills() {
  const total = skillCategories.reduce((sum, category) => sum + category.skills.length, 0);

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-x-clip py-28 md:py-36">
      <Container>
        <SectionLabel index="02" label="Toolkit" />

        <div className="mt-14 flex flex-col justify-between gap-6 md:mt-20 md:flex-row md:items-end">
          <h2
            id="skills-title"
            className="font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em]"
          >
            <SplitWords segments={[{ text: "Tools I" }, { text: "build", accent: true }, { text: "with." }]} />
          </h2>
          <p className="meta md:pb-3">
            {total} technologies across {skillCategories.length} disciplines
          </p>
        </div>

        <div className="mt-14 grid gap-x-5 gap-y-12 md:mt-20 md:grid-cols-12 md:gap-y-14">
          {skillCategories.map((category) => {
            const layout = LAYOUT[category.id] ?? DEFAULT_LAYOUT;
            return (
              <div key={category.id} className={cn("flex flex-col", layout.group)}>
                <Reveal y={16}>
                  <h3 className="font-display text-2xl leading-none font-light tracking-[-0.03em] md:text-[1.75rem]">
                    {category.title}
                  </h3>
                </Reveal>
                <StaggerList
                  label={`${category.title} technologies`}
                  className={cn("mt-5 grid flex-1 gap-2.5 md:gap-3", layout.tiles)}
                >
                  {category.skills.map((skill, index) => (
                    <StaggerItem key={skill.name} className={layout.tile?.(index)}>
                      <SkillTile skill={skill} large={index < layout.large} />
                    </StaggerItem>
                  ))}
                </StaggerList>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
