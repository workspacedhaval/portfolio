import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * `noindex` pages are not blocked here: a crawler has to load a page to see its `noindex` tag.
 * `/_next/` stays crawlable: search engines need its CSS and JavaScript to render the pages.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
