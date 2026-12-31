/**
 * Central site configuration.
 *
 * The contact email is intentionally NOT hard-coded. Set it in `.env.local`
 * (see `.env.example`). Left unset, it is simply not rendered.
 *
 * The public profile URLs have defaults, so the links and the `sameAs` list in the
 * structured data cannot go missing on a deployment that lacks the variables.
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
const PRODUCTION_SITE_URL = "https://dhavalparmar.vercel.app";

/** Public profiles, used when the matching NEXT_PUBLIC_*_URL variable is not set. */
const PROFILE_URLS = {
  github: "https://github.com/workspacedhaval",
  linkedin: "https://www.linkedin.com/in/dhaval-parmar-3346651a5",
} as const;

/** Origin only, so a trailing slash or path in the variable cannot break canonical URLs. */
const siteUrl = new URL(clean(process.env.NEXT_PUBLIC_SITE_URL) ?? PRODUCTION_SITE_URL).origin;

export const siteConfig = {
  name: "Dhaval Parmar",
  role: "Full Stack Developer",
  /** Schema.org `jobTitle`. Longer than `role`, which is the one shown in the interface. */
  jobTitle: "Full Stack Developer | React & Next.js Developer",
  /** Schema.org `knowsAbout`. Each entry is backed by the Skills section. */
  knowsAbout: ["React.js", "Next.js", "Node.js", "TypeScript", "JavaScript", "MERN Stack"],
  location: "Surat, India",
  url: siteUrl,
  title: "Dhaval Parmar | Portfolio – Full Stack Developer, Surat",
  /** Profile photo in `public/`. The file name and alt text carry the name for image search. */
  photo: { src: "/dhaval-parmar.png", width: 1106, height: 1422, alt: "Dhaval Parmar" },
  /** "3+ years" counts from October 2023, the first role in `data/experience.ts`. */
  description:
    "Dhaval Parmar is a Full Stack Developer with 3+ years of experience in React.js, Next.js, Node.js and the MERN stack, building scalable web and mobile apps.",
  /** ISO date of the last meaningful home page content change. Used in the sitemap and structured data. */
  updatedAt: "2026-12-31",
  keywords: [
    "Dhaval Parmar",
    "Dhaval Parmar Portfolio",
    "Dhaval Parmar Full Stack Developer",
    "Dhaval Parmar React Developer",
    "Dhaval Parmar Next.js Developer",
    "Full Stack Developer",
    "Full Stack Developer in Surat",
    "React.js Developer",
    "Next.js Developer",
    "MERN Stack Developer",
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
    github: clean(process.env.NEXT_PUBLIC_GITHUB_URL) ?? PROFILE_URLS.github,
    linkedin: clean(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? PROFILE_URLS.linkedin,
  },
} as const;

export type SiteConfig = typeof siteConfig;
