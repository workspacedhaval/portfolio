/** A technology key resolves to a brand icon in `components/ui/tech-icon.tsx`. */
export type TechKey =
  | "react"
  | "nextjs"
  | "svelte"
  | "typescript"
  | "javascript"
  | "nodejs"
  | "php"
  | "reactnative"
  | "mysql"
  | "mongodb"
  | "supabase"
  | "firebase"
  | "prisma"
  | "docker";

export interface Skill {
  name: string;
  tech: TechKey;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: Skill[];
}

export interface ExperienceGroup {
  heading: string;
  points: string[];
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  location: string;
  /** Display string, e.g. "January 2024". */
  start: string;
  /** `null` means the role is current. */
  end: string | null;
  /** ISO month (YYYY-MM) used for the machine-readable <time> element. */
  startIso: string;
  endIso: string | null;
  groups: ExperienceGroup[];
}

/** Abstract SVG motif for a case study. Never presented as a product screenshot. */
export type ProjectMotif = "charge" | "migration" | "refactor" | "facets" | "broadcast" | "matrix";

/** A real product screenshot in `public/`. Never add a mock-up or a generated image here. */
export interface ProjectScreenshot {
  /** Path from `public/`, e.g. "/projects/ezarev.webp". */
  src: string;
  /** What the screen shows, for people who cannot see it. */
  alt: string;
}

export interface ProjectLinks {
  live?: string;
  repo?: string;
}

/**
 * Disciplines listed on the case study page. Assign one only when the
 * project's real description or stack supports it.
 */
export type ProjectKind = "web" | "mobile" | "fullstack" | "api" | "performance";

/** The long text of a case study page. Every sentence must follow from the project's `description` and `tags`. */
export interface ProjectCaseStudy {
  /** Paragraphs: the situation, then what the project does about it. */
  problem: string[];
  /** One sentence each, starting with a short label and a colon. */
  features: string[];
  /** Introduces the `tags` list in a sentence or two. */
  stack: string;
  architecture: string;
  role: string;
}

export interface Project {
  /** Stable id, also used for DOM ids. */
  id: string;
  /** URL segment for the case study page: /projects/[slug]. */
  slug: string;
  title: string;
  /** Short editorial label, e.g. "Live Streaming · Video Chat". */
  category: string;
  /** The full account and the source for every other text about the project. Not rendered itself. */
  description: string;
  /** Opening line of the case study page. Says what the project is; the sections below it say what was done. Structured data uses it too. */
  intro: string;
  /** One or two sentences for the project slider. Condense `description`; never add claims it does not make. */
  summary?: string;
  /** Shown on the case study page in place of `highlights`. Required for a page that should be indexed. */
  caseStudy?: ProjectCaseStudy;
  /**
   * Optional bullet list for the case study page, used when there is no `caseStudy`. Only restate work that the
   * description already states, without repeating `intro`; never add results, metrics or claims.
   */
  highlights?: string[];
  /** Search result text. The site name is added to the title. State only what `description` and `tags` support. */
  seo: { title: string; description: string };
  /** Keeps the page out of search results and the sitemap. It stays public and linked on the site. */
  noindex?: boolean;
  /** ISO date of the last content change, used in the sitemap. */
  updatedAt: string;
  tags: string[];
  kinds: ProjectKind[];
  motif: ProjectMotif;
  /** Replaces the abstract motif everywhere the project is shown. */
  screenshot?: ProjectScreenshot;
  /** Accent tint that gives each case study its own identity. */
  accent: string;
  /** Leave empty until a real, public URL exists. Only links that are set render. */
  links: ProjectLinks;
}

export interface Service {
  /** Also decides which layers light up in `stack-diagram.tsx`. */
  id: string;
  title: string;
  description: string;
  /** Technologies shown as icons. Only ones listed in `skills.ts`. */
  tech: TechKey[];
  /** Slug of a project that involved this kind of work. */
  project?: string;
}

export interface ApproachStep {
  number: string;
  title: string;
  description: string;
}

export interface NavItem {
  id: string;
  label: string;
}
