import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import type { Project } from "@/types";

/*
 * Page metadata and Schema.org data. Everything is derived from `config/site.ts`
 * and `src/data`, so search results never claim more than the site shows.
 */

/** Absolute URL for a site path. The home page has no trailing slash, matching its canonical tag. */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

interface PageMetadataInput {
  /** Site path, e.g. "/projects/ezarev". */
  path: string;
  /** Complete title, used as is. */
  title: string;
  description: string;
  keywords: readonly string[];
  type: "website" | "article";
  /** Ask search engines to leave the page out of results. Links on it are still followed. */
  noindex?: boolean;
}

/**
 * Metadata for a page. Next.js replaces nested objects such as
 * `openGraph` instead of merging them, so each page needs the full set.
 * Canonical and robots stay out of the root layout because the 404 page would inherit them.
 * Social images come from the `opengraph-image.tsx` files.
 */
export function pageMetadata({ path, title, description, keywords, type, noindex = false }: PageMetadataInput): Metadata {
  return {
    title: { absolute: title },
    description,
    keywords: [...keywords],
    alternates: { canonical: path },
    robots: noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
        },
    openGraph: { type, locale: "en_US", url: path, siteName: siteConfig.name, title, description },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** Most recent content change, for the home page, which lists every project. */
export function getSiteUpdatedAt(): string {
  return projects.reduce<string>((latest, p) => (p.updatedAt > latest ? p.updatedAt : latest), siteConfig.updatedAt);
}

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;

/** The full profile, for the home page, which shows all of it. */
function personNode() {
  const sameAs = [siteConfig.social.github, siteConfig.social.linkedin].filter((url) => url !== null);
  return {
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    jobTitle: siteConfig.role,
    description: siteConfig.description,
    url: siteConfig.url,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    knowsAbout: skillCategories.flatMap((category) => category.skills.map((skill) => skill.name)),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    inLanguage: "en",
    publisher: { "@id": personId },
  };
}

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      websiteNode(),
      {
        "@type": "ProfilePage",
        "@id": `${siteConfig.url}/#profile`,
        url: siteConfig.url,
        name: siteConfig.title,
        inLanguage: "en",
        dateModified: getSiteUpdatedAt(),
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
      },
      personNode(),
    ],
  };
}

/**
 * Limited to what the page shows: `description` is built from the visible text, and the author
 * and website are named but not described, which the home page does under the same `@id`.
 *
 * CreativeWork describes the case study itself. SoftwareApplication is not used: Google
 * expects an offer and a rating with it, and there are none to state.
 */
export function projectJsonLd(project: Project) {
  const url = absoluteUrl(`/projects/${project.slug}`);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CreativeWork",
        "@id": `${url}#case-study`,
        name: project.title,
        headline: project.seo.title,
        description: [project.intro, ...(project.highlights ?? [])].join(" "),
        genre: project.category,
        keywords: project.tags.join(", "),
        url,
        image: `${url}/opengraph-image`,
        inLanguage: "en",
        dateModified: project.updatedAt,
        author: { "@id": personId },
        isPartOf: { "@id": websiteId },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
          { "@type": "ListItem", position: 2, name: project.title, item: url },
        ],
      },
      { "@type": "WebSite", "@id": websiteId, name: siteConfig.name, url: siteConfig.url },
      { "@type": "Person", "@id": personId, name: siteConfig.name, jobTitle: siteConfig.role, url: siteConfig.url },
    ],
  };
}
