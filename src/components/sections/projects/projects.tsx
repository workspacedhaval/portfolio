import { CardReveal } from "@/components/motion/card-reveal";
import { SplitWords } from "@/components/motion/split-words";
import { ProjectCard } from "@/components/sections/projects/project-card";
import { ProjectSlider } from "@/components/sections/projects/project-slider";
import { Container } from "@/components/ui/container";
import { SectionLabel } from "@/components/ui/section-label";
import { projects, projectsConfig } from "@/data/projects";
import { getProjectNumber } from "@/lib/projects";

/** Every project in one slider. Cards are rendered here on the server and handed to it. */
export function Projects() {
  const slides = projects.map((project) => ({
    id: project.id,
    title: project.title,
    card: (
      <ProjectCard
        project={project}
        number={getProjectNumber(project)}
        featured={project.id === projectsConfig.featuredId}
      />
    ),
  }));

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative overflow-x-clip py-28 md:py-36">
      <Container>
        <SectionLabel index="04" label="Selected work" />
        <div className="mt-14 flex flex-col justify-between gap-6 md:mt-20 md:flex-row md:items-end">
          <h2
            id="projects-title"
            className="font-display text-[clamp(2.4rem,5.6vw,5rem)] leading-[0.98] font-light tracking-[-0.04em]"
          >
            <SplitWords segments={[{ text: "Selected" }, { text: "work.", accent: true }]} />
          </h2>
          <p className="meta max-w-xs leading-relaxed normal-case tracking-[0.04em] md:pb-3 md:text-right">
            {projects.length} projects.{" "}
            {projects.some((project) => !project.screenshot)
              ? "Line artwork is an abstract interpretation of the product, not a screenshot."
              : null}
          </p>
        </div>
      </Container>

      <CardReveal className="mt-4 md:mt-6">
        <ProjectSlider slides={slides} />
      </CardReveal>
    </section>
  );
}
