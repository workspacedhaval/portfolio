import { notFound } from "next/navigation";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { ogSize, renderOgCard } from "@/lib/og-card";
import { getProjectBySlug } from "@/lib/projects";

export const alt = `Project case study by ${siteConfig.name}, ${siteConfig.role}`;
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

/** Social card for one case study, in the project's own accent colour. */
export default async function ProjectOpengraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProjectBySlug((await params).slug);
  if (!project) notFound();
  return renderOgCard({
    label: `${siteConfig.name} / Case study`,
    title: project.title,
    subtitle: project.category,
    tags: project.tags.slice(0, 4),
    accent: project.accent,
  });
}
