import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { absoluteUrl, getSiteUpdatedAt } from "@/lib/seo";

/** Indexable pages only. Dates come from the content, not the build, so search engines can trust them. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: absoluteUrl("/"),
      lastModified: getSiteUpdatedAt(),
      changeFrequency: "monthly",
      priority: 1,
      images: [absoluteUrl(siteConfig.photo.src)],
    },
    ...projects.filter((project) => !project.noindex).map((project) => ({
      url: absoluteUrl(`/projects/${project.slug}`),
      lastModified: project.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
