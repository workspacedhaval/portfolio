import type { Project, ProjectKind } from "@/types";

/**
 * All projects, in display order (also the order of the slider).
 *
 * To add a project, append an object here. Nothing else needs to change:
 * the slider, the case study page, the sitemap and metadata
 * are all derived from this array.
 *
 * `links` is deliberately empty for every project: no public URLs have been
 * provided yet. Add `live` and/or `repo` only with real, public URLs.
 */
export const projects: Project[] = [
  {
    id: "ezarev",
    slug: "ezarev",
    title: "EZAREV",
    category: "EV Charging Platform · Web & Mobile",
    description:
      "An EV charging platform that helps users discover nearby charging stations, manage their charging experience, and access convenient EV charging services through web and mobile applications.",
    intro: "An EV charging platform with web and mobile applications.",
    summary:
      "Find nearby charging stations, manage charging and access EV services, on web and mobile.",
    seo: {
      title: "EZAREV: EV Charging Platform Case Study",
      description:
        "Case study of EZAREV, an EV charging platform for finding nearby stations and managing charging on web and mobile, using React Native, Next.js and Supabase.",
    },
    updatedAt: "2026-12-24",
    tags: ["React Native", "Next.js", "Supabase", "EV Charging", "API Integration"],
    highlights: [
      "Discover nearby charging stations.",
      "Manage the charging experience.",
      "Access convenient EV charging services.",
    ],
    kinds: ["web", "mobile", "api"],
    motif: "charge",
    accent: "#3ee6d0",
    links: {},
  },
  {
    id: "tcgmarkets",
    slug: "tcgmarkets",
    title: "TCGMarkets",
    category: "Migration · React.js → Next.js",
    description:
      "Converted an existing React.js application into Next.js for improved performance and SEO. Successfully migrated the backend from Firebase to Supabase, including authentication and database logic. Managed the project independently, from architecture planning to deployment.",
    intro: "The migration of an existing application to a new framework and a new backend.",
    summary:
      "React.js to Next.js, and Firebase to Supabase. I managed the migration independently, from planning to deployment.",
    seo: {
      title: "TCGMarkets: React.js to Next.js Migration",
      description:
        "How Dhaval Parmar converted TCGMarkets from React.js to Next.js and migrated its backend, including authentication, from Firebase to Supabase.",
    },
    updatedAt: "2026-12-24",
    tags: ["Next.js", "Supabase", "Performance Optimization"],
    highlights: [
      "Converted an existing React.js application into Next.js for improved performance and SEO.",
      "Migrated the backend from Firebase to Supabase, including authentication and database logic.",
      "Managed the project independently, from architecture planning to deployment.",
    ],
    kinds: ["web", "fullstack", "performance"],
    motif: "migration",
    accent: "#8fb4ff",
    links: {},
  },
  {
    id: "qplus",
    slug: "q-plus",
    title: "Q-Plus",
    category: "Refactoring · Code Quality",
    description:
      "Independently handled the project with a strong focus on code quality improvement, performance optimization, and maintainability. Refactored the existing codebase to improve application structure, scalability, and overall performance.",
    intro: "An independent refactoring of an existing React.js codebase.",
    summary:
      "An existing codebase I refactored independently for better structure, maintainability and performance.",
    seo: {
      title: "Q-Plus: React.js Refactoring Case Study",
      description:
        "Q-Plus case study: an existing React.js codebase refactored independently for better structure, maintainability, scalability and performance.",
    },
    updatedAt: "2026-12-24",
    tags: ["React.js", "Code Refactoring"],
    highlights: [
      "Focused on code quality, performance optimization and maintainability.",
      "Improved the application structure, scalability and overall performance.",
    ],
    kinds: ["web", "performance"],
    motif: "refactor",
    accent: "#c6ef7a",
    links: {},
  },
  {
    id: "diamond",
    slug: "diamond",
    title: "Diamond",
    category: "Event-based Marketplace · Bidding",
    description:
      "An event-based diamond marketplace where users can create events for specific times, and bidders can register and place bids on diamonds and raw diamond materials.",
    intro: "An event-based marketplace for diamonds and raw diamond materials.",
    summary:
      "A marketplace built around timed events, where registered bidders place bids on diamonds and raw diamond materials.",
    seo: {
      title: "Diamond: Real-Time Bidding Marketplace",
      description:
        "Case study of an event-based marketplace with real-time bidding on diamonds and raw diamond materials, built with Next.js, TypeScript and MySQL.",
    },
    updatedAt: "2026-12-24",
    tags: ["Next.js", "TypeScript", "Material UI", "MySQL", "API Integration", "Real-time Bidding"],
    highlights: [
      "Users create events for specific times.",
      "Bidders register and place their bids.",
    ],
    kinds: ["web", "fullstack", "api"],
    motif: "facets",
    accent: "#bdf4ff",
    links: {},
  },
  {
    id: "flirtbate",
    slug: "flirtbate",
    title: "Flirtbate",
    category: "Live Streaming · Video Chat",
    description:
      "An interactive online platform designed for live streaming and video chat, connecting people worldwide in real-time through engaging interactive experiences.",
    intro: "An interactive online platform that connects people worldwide.",
    summary:
      "Live streaming and video chat that connects people worldwide in real time.",
    seo: {
      title: "Flirtbate: Live Streaming & Video Chat",
      description:
        "Case study of Flirtbate, a live streaming and video chat platform connecting people worldwide in real time, built with Next.js, TypeScript and MySQL.",
    },
    noindex: true,
    updatedAt: "2026-12-24",
    tags: ["Next.js", "TypeScript", "Material UI", "MySQL", "API Integration"],
    highlights: [
      "Live streaming and video chat in one platform.",
      "Interaction in real time.",
    ],
    kinds: ["web", "fullstack", "api"],
    motif: "broadcast",
    accent: "#ff9db4",
    links: {},
  },
  {
    id: "sassyescort",
    slug: "sassyescort",
    title: "SassyEscort",
    category: "Booking Platform · Earnings Model",
    description:
      "An online platform where users can discover and book admin-approved escort profiles generated by workers. The platform also includes a worker earning model based on user visits and bookings.",
    intro: "An online booking platform for users and workers.",
    summary:
      "A booking platform with admin-approved profiles and a worker earning model based on visits and bookings.",
    seo: {
      title: "SassyEscort: Booking Platform Case Study",
      description:
        "Case study of SassyEscort, a booking platform with admin-approved profiles and a worker earning model, built with Next.js, TypeScript and MySQL.",
    },
    noindex: true,
    updatedAt: "2026-12-24",
    tags: ["Next.js", "TypeScript", "Material UI", "MySQL", "API Integration"],
    highlights: [
      "Users discover and book admin-approved escort profiles created by workers.",
      "Workers earn based on user visits and bookings.",
    ],
    kinds: ["web", "fullstack", "api"],
    motif: "matrix",
    accent: "#e6c27f",
    links: {},
  },
];

/** Slider settings. */
export const projectsConfig = {
  /** Tagged as featured in the slider. Set to null for none. */
  featuredId: "ezarev" as string | null,
};

/** Discipline labels for the case study page. */
export const projectKindLabels: Record<ProjectKind, string> = {
  web: "Web Development",
  mobile: "Mobile Applications",
  fullstack: "Full Stack",
  api: "API & Integrations",
  performance: "Performance & Migration",
};
