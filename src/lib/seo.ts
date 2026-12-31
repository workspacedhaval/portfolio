import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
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
  /** Social image. Overrides the route's `opengraph-image.tsx`. */
  image?: { src: string; width: number; height: number; alt: string };
}

/**
 * Metadata for a page. Next.js replaces nested objects such as
 * `openGraph` instead of merging them, so each page needs the full set.
 * Canonical and robots stay out of the root layout because the 404 page would inherit them.
 * Social images come from the `opengraph-image.tsx` files unless `image` is given.
 */
export function pageMetadata({ path, title, description, keywords, type, noindex = false, image }: PageMetadataInput): Metadata {
  const images = image && [{ url: image.src, width: image.width, height: image.height, alt: image.alt }];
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
    openGraph: { type, locale: "en_US", url: path, siteName: siteConfig.name, title, description, ...(images && { images }) },
    // The small card crops to a square, which keeps a portrait photo's face in frame.
    twitter: { card: images ? "summary" : "summary_large_image", title, description, ...(images && { images }) },
  };
}

/** Most recent content change, for the home page, which lists every project. */
export function getSiteUpdatedAt(): string {
  return projects.reduce<string>((latest, p) => (p.updatedAt > latest ? p.updatedAt : latest), siteConfig.updatedAt);
}

const personId = `${siteConfig.url}/#person`;
const websiteId = `${siteConfig.url}/#website`;

/**
 * The site owner, rendered once in the root layout so every page carries the same entity.
 * Pages point to it by `@id` instead of describing the person again.
 */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": personId,
    name: siteConfig.name,
    image: {
      "@type": "ImageObject",
      url: absoluteUrl(siteConfig.photo.src),
      contentUrl: absoluteUrl(siteConfig.photo.src),
      width: siteConfig.photo.width,
      height: siteConfig.photo.height,
      caption: siteConfig.photo.alt,
    },
    jobTitle: siteConfig.jobTitle,
    description: siteConfig.description,
    url: `${siteConfig.url}/`,
    mainEntityOfPage: { "@id": `${siteConfig.url}/#profile` },
    address: {
      "@type": "PostalAddress",
      addressLocality: "Surat",
      addressRegion: "Gujarat",
      addressCountry: "IN",
    },
    knowsAbout: [...siteConfig.knowsAbout],
    sameAs: [siteConfig.social.linkedin, siteConfig.social.github],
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
    ],
  };
}

/**
 * Limited to what the page shows: `description` is built from the visible text. The author is
 * a reference to the Person in the root layout, and the website is named but not described.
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
        description: [project.intro, ...(project.caseStudy?.problem ?? project.highlights ?? [])].join(" "),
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
    ],
  };
}
