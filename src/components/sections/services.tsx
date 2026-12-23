import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { SplitWords } from "@/components/motion/split-words";
import { CapabilityExplorer } from "@/components/sections/capabilities/capability-explorer";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { TechIcon } from "@/components/ui/tech-icon";
import { services } from "@/data/services";
import { skillCategories } from "@/data/skills";
import { formatIndex, getProjectBySlug } from "@/lib/projects";
import type { Service, TechKey } from "@/types";

const techNames = new Map<TechKey, string>(
  skillCategories.flatMap((category) => category.skills.map((skill) => [skill.tech, skill.name] as const))
);

/** One capability. `data-active` on the surrounding group switches every accent on. */
function Capability({ service, number }: { service: Service; number: number }) {
  const project = service.project ? getProjectBySlug(service.project) : undefined;

  return (
    <article className="relative isolate grid gap-y-5 overflow-hidden rounded-lg bg-card px-5 py-6 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-3 has-[a:focus-visible]:outline-ring sm:grid-cols-[auto_1fr] sm:gap-x-8 sm:px-8 sm:py-7">
      {/* Light that spreads in from the left edge */}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-linear-to-r from-primary/14 to-primary/2 opacity-0 transition-[scale,opacity] duration-700 ease-[var(--ease-premium)] group-data-[active=true]/capability:scale-x-100 group-data-[active=true]/capability:opacity-100"
      />
      <span
        aria-hidden
        className="absolute inset-y-0 left-0 -z-10 w-0.5 origin-top scale-y-0 bg-primary transition-[scale] duration-700 ease-[var(--ease-premium)] group-data-[active=true]/capability:scale-y-100"
      />

      <span
        aria-hidden
        className="relative w-[1.3em] font-display text-[2.5rem] leading-[0.9] font-extralight tracking-[-0.06em] text-muted-foreground/60 tabular-nums transition-colors duration-500 group-data-[active=true]/capability:text-primary sm:text-[3.5rem]"
      >
        {formatIndex(number)}
      </span>

      <div className="min-w-0">
        <h3 className="font-display text-[1.45rem] leading-[1.1] font-light tracking-[-0.03em] text-balance transition-colors duration-500 group-data-[active=true]/capability:text-primary sm:pr-12 sm:text-[1.85rem]">
          {service.title}
        </h3>
        <p className="mt-3 max-w-lg leading-relaxed text-pretty text-muted-foreground transition-colors duration-500 group-data-[active=true]/capability:text-foreground/85">
          {service.description}
        </p>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
          <ul aria-label="Technologies" className="flex gap-3.5">
            {service.tech.map((tech) => (
              <li key={tech}>
                <TechIcon
                  tech={tech}
                  className="size-5 opacity-50 grayscale transition-[filter,opacity] duration-500 group-data-[active=true]/capability:opacity-100 group-data-[active=true]/capability:grayscale-0"
                />
                <span className="sr-only">{techNames.get(tech)}</span>
              </li>
            ))}
          </ul>
          {project ? (
            <Link
              href={`/projects/${project.slug}`}
              className="text-sm text-muted-foreground outline-none transition-colors duration-500 group-data-[active=true]/capability:text-foreground after:absolute after:inset-0 after:z-10 after:content-['']"
            >
              Related project: {project.title}
            </Link>
          ) : null}
        </div>
      </div>

      {project ? (
        <ArrowRight
          aria-hidden
          className="absolute top-6 right-5 size-5 text-muted-foreground transition-[translate,color] duration-500 ease-[var(--ease-premium)] group-data-[active=true]/capability:text-primary motion-safe:group-data-[active=true]/capability:translate-x-1.5 sm:top-8 sm:right-8"
        />
      ) : null}
    </article>
  );
}

export function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative py-28 md:py-36">
      <Container>
        <SectionLabel index="05" label="Capabilities" />
        <CapabilityExplorer
          heading={
            <div>
              <h2
                id="services-title"
                className="font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em]"
              >
                <SplitWords segments={[{ text: "What I" }, { text: "do.", accent: true }]} />
              </h2>
              <p className="mt-6 max-w-xs leading-relaxed text-muted-foreground">
                One area or the whole stack: from a first build to maintaining a mature codebase.
              </p>
            </div>
          }
          panels={services.map((service, index) => ({
            id: service.id,
            content: <Capability service={service} number={index + 1} />,
          }))}
        />
      </Container>
    </section>
  );
}
