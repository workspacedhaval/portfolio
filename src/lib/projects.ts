import { projects } from "@/data/projects";
import type { Project } from "@/types";

/*
 * Pure selectors over the project data. Shared by the home page slider,
 * the case study pages and the sitemap, so ordering and counts never drift.
 */

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

/** 1-based position in the full, stable ordering. */
export function getProjectNumber(project: Project): number {
  return projects.indexOf(project) + 1;
}

/** Previous and next projects, wrapping around, for case study navigation. */
export function getAdjacentProjects(project: Project): { prev: Project; next: Project } {
  const i = projects.indexOf(project);
  const n = projects.length;
  return { prev: projects[(i - 1 + n) % n], next: projects[(i + 1) % n] };
}

export function formatIndex(n: number): string {
  return String(n).padStart(2, "0");
}
