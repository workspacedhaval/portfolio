/**
 * Central site configuration.
 *
 * Personal contact details and profile URLs are intentionally NOT hard-coded.
 * Set them in `.env.local` (see `.env.example`). Anything left unset is simply
 * not rendered: no placeholder links, no broken URLs.
 */

const clean = (value: string | undefined) => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

const siteUrl = (clean(process.env.NEXT_PUBLIC_SITE_URL) ?? "http://localhost:3000").replace(/\/$/, "");

export const siteConfig = {
  name: "Dhaval Parmar",
  shortName: "DP",
  role: "Full Stack Developer",
  location: "Surat, India",
  url: siteUrl,
  title: "Dhaval Parmar — Full Stack Developer",
  description:
    "Full Stack Developer building scalable web applications, high-performance digital products and seamless user experiences with React.js, Next.js, Node.js and modern databases.",
  keywords: [
    "Full Stack Developer",
    "React.js Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "React Native",
    "Supabase",
    "Web Application Development",
    "Surat",
    "India",
  ],
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
  social: {
    github: clean(process.env.NEXT_PUBLIC_GITHUB_URL),
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },
} as const;

export type SiteConfig = typeof siteConfig;
