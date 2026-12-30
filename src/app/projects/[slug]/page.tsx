import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import { TrackedLink } from "@/components/analytics/tracked-link";
import { JsonLd } from "@/components/json-ld";
import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { Reveal } from "@/components/motion/reveal";
import { RevealObserver } from "@/components/motion/reveal-observer";
import { ProjectMotif } from "@/components/sections/projects/project-motif";
import { ProjectVisual } from "@/components/sections/projects/project-visual";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { projectKindLabels, projects } from "@/data/projects";
import { formatIndex, getAdjacentProjects, getProjectBySlug, getProjectNumber } from "@/lib/projects";
import { pageMetadata, projectJsonLd } from "@/lib/seo";

type Params = Promise<{ slug: string }>;

const row = "border-b border-line py-10 md:col-span-12 md:grid md:grid-cols-12 md:gap-8 md:py-14";
const prose = "max-w-2xl space-y-5 text-lg leading-relaxed text-pretty text-muted-foreground";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const project = getProjectBySlug((await params).slug);
  if (!project) return {};
  return pageMetadata({
    path: `/projects/${project.slug}`,
    title: `${project.seo.title} | ${siteConfig.name}`,
    description: project.seo.description,
    keywords: [project.title, ...project.tags, siteConfig.name],
    type: "article",
    noindex: project.noindex,
  });
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();

  const { prev, next } = getAdjacentProjects(project);
  const { live, repo } = project.links;
  const { caseStudy } = project;
  /** Case study features start with a short label and a colon; plain highlights have neither. */
  const points = (caseStudy?.features ?? project.highlights ?? []).map((item) => {
    const colon = caseStudy ? item.indexOf(": ") : -1;
    return colon === -1 ? { label: null, text: item } : { label: item.slice(0, colon), text: item.slice(colon + 2) };
  });
  const style = { "--accent-project": project.accent } as CSSProperties;

  return (
    <>
      <Navbar />
      <main id="main" style={style} className="relative overflow-x-clip">
        <JsonLd data={projectJsonLd(project)} />

        {/* Header */}
        <section id="home" aria-labelledby="case-title" className="relative pt-32 pb-16 md:pt-40 md:pb-24">
          <Container>
            <Link
              href="/#projects"
              className="link-draw inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
            >
              <ArrowLeft aria-hidden className="size-4" />
              All projects
            </Link>

            <div className="mt-12 grid items-end gap-10 md:mt-16 md:grid-cols-12">
              <div className="md:col-span-7">
                <p className="meta flex flex-wrap gap-x-3 gap-y-1 animate-rise">
                  <span style={{ color: project.accent }}>
                    {formatIndex(getProjectNumber(project))} / {formatIndex(projects.length)}
                  </span>
                  <span>Case study</span>
                  <span>{project.category}</span>
                </p>
                <h1
                  id="case-title"
                  className="mt-6 font-display text-[clamp(3.2rem,9vw,8rem)] leading-[0.86] font-light tracking-[-0.055em] animate-rise"
                >
                  {project.title}
                </h1>
                <p className="mt-8 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground animate-rise">
                  {project.intro}
                </p>
              </div>

              <div className="md:col-span-5">
                <Reveal className="relative">
                  <div
                    aria-hidden
                    className="absolute inset-[-6%] rounded-full opacity-70"
                    style={{ background: "radial-gradient(closest-side, color-mix(in srgb, var(--accent-project) 24%, transparent), transparent)" }}
                  />
                  <div className="relative aspect-[4/3]" style={{ color: project.accent }}>
                    <ProjectVisual
                      screenshot={project.screenshot}
                      fallback={<ProjectMotif kind={project.motif} />}
                      sizes="(min-width: 72rem) 28rem, (min-width: 48rem) 40vw, 100vw"
                      preload
                    />
                  </div>
                  {project.screenshot ? null : (
                    <p className="meta mt-3 text-[0.6rem] normal-case tracking-[0.06em]">
                      Abstract visual · not a product screenshot
                    </p>
                  )}
                </Reveal>
              </div>
            </div>
          </Container>
        </section>

        {/* Details */}
        <section aria-label="Project details" className="pb-24 md:pb-36">
          <Container>
            <div className="grid border-t border-line md:grid-cols-12">
              {caseStudy ? (
                <Reveal className={row}>
                  <h2 className="meta md:col-span-4">Problem statement</h2>
                  <div className={`mt-6 md:col-span-8 md:mt-0 ${prose}`}>
                    {caseStudy.problem.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </Reveal>
              ) : null}

              {points.length ? (
                <Reveal className={row}>
                  <h2 className="meta md:col-span-4">{caseStudy ? "Key features" : "What the project involved"}</h2>
                  <div className="mt-6 md:col-span-8 md:mt-0">
                    <ol className="divide-y divide-line border-y border-line">
                      {points.map(({ label, text }, i) => (
                        <li key={text} className="flex gap-5 py-5 text-lg leading-relaxed text-foreground/90">
                          <span className="meta pt-1.5" style={{ color: project.accent }}>
                            {formatIndex(i + 1)}
                          </span>
                          <span>
                            {label ? <strong className="font-medium text-foreground">{label}: </strong> : null}
                            {text}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              ) : null}

              <Reveal className={row}>
                <h2 className="meta md:col-span-4">{caseStudy ? "Tech stack" : "Technologies used"}</h2>
                <div className="mt-6 md:col-span-8 md:mt-0">
                  {caseStudy ? <p className={`mb-8 ${prose}`}>{caseStudy.stack}</p> : null}
                  <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-[clamp(1.4rem,2.6vw,2.1rem)] font-light tracking-[-0.03em]">
                    {project.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {caseStudy ? (
                <Reveal className={row}>
                  <h2 className="meta md:col-span-4">Architecture and my role</h2>
                  <div className={`mt-6 md:col-span-8 md:mt-0 ${prose}`}>
                    <p>{caseStudy.architecture}</p>
                    <p>{caseStudy.role}</p>
                  </div>
                </Reveal>
              ) : null}

              <Reveal className={row}>
                <h2 className="meta md:col-span-4">Discipline</h2>
                <div className="mt-6 md:col-span-8 md:mt-0">
                  <ul className="flex flex-wrap gap-x-6 gap-y-2 text-muted-foreground">
                    {project.kinds.map((kind) => (
                      <li key={kind}>{projectKindLabels[kind]}</li>
                    ))}
                  </ul>
                </div>
              </Reveal>

              {live || repo ? (
                <Reveal className={row}>
                  <h2 className="meta md:col-span-4">Links</h2>
                  <div className="mt-6 flex flex-wrap gap-8 md:col-span-8 md:mt-0">
                    {live ? (
                      <TrackedLink
                        event="project_live_click"
                        href={live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-draw inline-flex min-h-11 items-center gap-1.5"
                      >
                        Visit {project.title}
                        <ArrowUpRight aria-hidden className="size-4" style={{ color: project.accent }} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </TrackedLink>
                    ) : null}
                    {repo ? (
                      <TrackedLink
                        event="project_source_click"
                        href={repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-draw inline-flex min-h-11 items-center gap-1.5"
                      >
                        Source code
                        <ArrowUpRight aria-hidden className="size-4" style={{ color: project.accent }} />
                        <span className="sr-only">(opens in a new tab)</span>
                      </TrackedLink>
                    ) : null}
                  </div>
                </Reveal>
              ) : null}
            </div>

            {/* Prev / next */}
            <nav aria-label="More projects" className="mt-20 grid gap-px border-y border-line sm:grid-cols-2 md:mt-28">
              {[
                { project: prev, label: "Previous", icon: ArrowLeft },
                { project: next, label: "Next", icon: ArrowRight },
              ].map(({ project: p, label, icon: Icon }, i) => (
                <Link
                  key={label}
                  href={`/projects/${p.slug}`}
                  className={`group flex min-h-11 flex-col gap-3 py-8 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary ${i === 1 ? "sm:items-end sm:border-l sm:border-line sm:pl-8 sm:text-right" : "sm:pr-8"}`}
                >
                  <span className="meta inline-flex items-center gap-2">
                    {i === 0 ? <Icon aria-hidden className="size-3.5" /> : null}
                    {label} project
                    {i === 1 ? <Icon aria-hidden className="size-3.5" /> : null}
                  </span>
                  <span
                    className="font-display text-[clamp(1.8rem,3.6vw,3rem)] leading-none font-light tracking-[-0.04em] transition-colors duration-500 group-hover:text-[var(--hover)]"
                    style={{ "--hover": p.accent } as CSSProperties}
                  >
                    {p.title}
                  </span>
                </Link>
              ))}
            </nav>
          </Container>
        </section>
      </main>
      <Footer />
      <RevealObserver />
    </>
  );
}
