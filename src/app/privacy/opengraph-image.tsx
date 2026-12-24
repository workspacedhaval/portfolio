import { siteConfig } from "@/config/site";
import { ogSize, renderOgCard } from "@/lib/og-card";

export const alt = `Privacy policy of ${siteConfig.name}'s portfolio`;
export const size = ogSize;
export const contentType = "image/png";

export default function PrivacyOpengraphImage() {
  return renderOgCard({ label: siteConfig.name, title: "Privacy policy", subtitle: "What this site collects, and why", tags: [] });
}
