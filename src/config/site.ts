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

/** The ID is placed inside an inline script, so anything that is not a GA4 Measurement ID is ignored. */
const measurementId = (value: string | undefined) => {
  const id = clean(value);
  return id && /^G-[A-Z0-9]+$/.test(id) ? id : null;
};

/** The live site, used when NEXT_PUBLIC_SITE_URL is not set, so a missing variable cannot break canonical URLs. */
const PRODUCTION_SITE_URL = "https://dhavalparmar.netlify.app";

/** Origin only, so a trailing slash or path in the variable cannot break canonical URLs. */
const siteUrl = new URL(clean(process.env.NEXT_PUBLIC_SITE_URL) ?? PRODUCTION_SITE_URL).origin;

export const siteConfig = {
  name: "Dhaval Parmar",
  role: "Full Stack Developer",
  location: "Surat, India",
  url: siteUrl,
  title: "Dhaval Parmar | Full Stack Developer | React.js & Next.js Developer",
  description:
    "Dhaval Parmar is a Full Stack Developer specializing in React.js, Next.js, Node.js and React Native, building scalable web applications, mobile apps and high-performance digital products.",
  /** ISO date of the last meaningful home page content change. Used in the sitemap and structured data. */
  updatedAt: "2026-12-24",
  keywords: [
    "Dhaval Parmar",
    "Full Stack Developer",
    "Full Stack Developer in Surat",
    "React.js Developer",
    "Next.js Developer",
    "Node.js Developer",
    "React Native Developer",
    "JavaScript Developer",
    "TypeScript Developer",
    "Backend API Development",
    "Web Application Development",
    "Mobile Application Development",
    "Full Stack Web Development",
  ],
  contact: {
    email: clean(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  },
  analytics: {
    /** Without an ID there is no tracking, and so no cookie banner. */
    gaId: measurementId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID),
  },
  social: {
    github: clean(process.env.NEXT_PUBLIC_GITHUB_URL),
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },
} as const;

export type SiteConfig = typeof siteConfig;
