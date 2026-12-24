import { siteConfig } from "@/config/site";
import { ogSize, renderOgCard } from "@/lib/og-card";

export const alt = `${siteConfig.name}, ${siteConfig.role}. React.js, Next.js and Node.js.`;
export const size = ogSize;
export const contentType = "image/png";

/** Default social card, generated at build time. */
export default function OpengraphImage() {
  return renderOgCard({
    label: "Portfolio",
    title: siteConfig.name,
    subtitle: siteConfig.role,
    tags: ["React.js", "Next.js", "Node.js"],
  });
}
