import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ChargeNetwork } from "@/components/sections/projects/charge-network";
import { LazyMotif } from "@/components/sections/projects/lazy-motif";
import { ProjectVisual } from "@/components/sections/projects/project-visual";
import { formatIndex } from "@/lib/projects";
import { cn } from "@/lib/utils";
import type { Project } from "@/types";

interface ProjectCardProps {
  project: Project;
  number: number;
  /** Same card, with a "Featured" tag and a filled button. */
  featured: boolean;
}

/**
 * A slide in the project slider. The artwork is dark until its card is the
 * centred one, then fills with the project's colour (`group/slide` is set by
 * the slider).
 */
export function ProjectCard({ project, number, featured }: ProjectCardProps) {
  const titleId = `project-${project.id}`;
  const style = { "--accent-project": project.accent } as CSSProperties;
  const hasScreenshot = Boolean(project.screenshot);

  return (
    <article
      aria-labelledby={titleId}
      style={style}
      className="project-card group relative flex h-full flex-col overflow-hidden rounded-lg md:flex-row"
    >
      {/* Artwork */}
      <div
        className={cn(
          "relative aspect-[16/10] shrink-0 overflow-hidden md:aspect-auto md:min-h-[22rem] md:w-1/2 lg:min-h-[25rem] lg:w-[52%]",
          "bg-[color-mix(in_srgb,var(--accent-project)_14%,var(--background))] text-[var(--accent-project)] transition-colors duration-700",
          !hasScreenshot && "group-data-[active=true]/slide:text-background"
        )}
      >
        {hasScreenshot ? null : (
          <span
            aria-hidden
            className="absolute inset-0 origin-bottom scale-y-0 bg-[var(--accent-project)] transition-transform duration-700 ease-[var(--ease-premium)] group-data-[active=true]/slide:scale-y-100"
          />
        )}
        <div className="absolute inset-0 transition-transform duration-1000 ease-[var(--ease-premium)] motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-[1.05]">
          <ProjectVisual
            screenshot={project.screenshot}
            sizes="(min-width: 72rem) 32rem, (min-width: 48rem) 44vw, 100vw"
            fallback={
              project.motif === "charge" ? (
                <ChargeNetwork />
              ) : (
                <LazyMotif kind={project.motif} className="p-5 md:p-7" />
              )
            }
          />
        </div>
      </div>

      {/* Text */}
      <div className="flex flex-1 flex-col p-5 sm:p-7 lg:p-9">
        <p className="flex items-baseline gap-3 text-sm text-[var(--accent-project)]">
          <span className="font-mono">{formatIndex(number)}</span>
          <span>{featured ? `Featured. ${project.category}` : project.category}</span>
        </p>
        <h3
          id={titleId}
          className="mt-4 font-display text-[clamp(2.1rem,4.4vw,3.4rem)] leading-[0.95] font-normal tracking-[-0.045em] break-words"
        >
          <Link
            href={`/projects/${project.slug}`}
            draggable={false}
            className="outline-none after:absolute after:inset-0 after:z-10 after:content-['']"
          >
            {project.title}
            <span className="sr-only">, view case study</span>
          </Link>
        </h3>
        <p className="mt-4 leading-relaxed text-pretty text-foreground/85">{project.summary ?? project.description}</p>

        <div className="mt-auto pt-5">
          <ul aria-label="Technologies" className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <li key={tag} className="rounded-sm border border-line px-2 py-1 text-xs text-muted-foreground">
                {tag}
              </li>
            ))}
          </ul>
          <span
            aria-hidden
            className={cn(
              "mt-5 inline-flex h-11 items-center gap-3 text-sm font-medium",
              featured && "rounded-sm bg-[var(--accent-project)] px-5 text-background"
            )}
          >
            {featured ? "Explore project" : "Read case study"}
            <ArrowRight
              className={cn(
                "size-4 transition-transform duration-500 ease-[var(--ease-premium)] group-hover:translate-x-1.5",
                !featured && "text-[var(--accent-project)]"
              )}
            />
          </span>
        </div>
      </div>
    </article>
  );
}
