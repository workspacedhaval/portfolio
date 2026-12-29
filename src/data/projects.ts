import type { Project, ProjectKind } from "@/types";

/**
 * All projects, in display order (also the order of the slider).
 *
 * To add a project, append an object here. Nothing else needs to change:
 * the slider, the case study page, the sitemap and metadata
 * are all derived from this array.
 *
 * A project without `noindex` needs a `caseStudy`: without the long text the page is too thin
 * for search engines to index.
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
      title: "EZAREV: EV Charging App in React Native & Next.js",
      description:
        "EZAREV case study by Dhaval Parmar: an EV charging platform for finding nearby stations and managing charging on web and mobile, with React Native, Next.js and Supabase.",
    },
    updatedAt: "2026-12-24",
    tags: ["React Native", "Next.js", "Supabase", "EV Charging", "API Integration"],
    caseStudy: {
      problem: [
        "Driving an electric vehicle means planning around charging. A driver has to know where the nearest charging station is, and then needs a simple way to handle the charging itself. When those steps are spread across different places, charging takes more effort than it should.",
        "EZAREV is an EV charging platform that brings these steps together. It helps users discover nearby charging stations, manage their charging experience and access convenient EV charging services, from a web application and from a mobile application.",
      ],
      features: [
        "Station discovery: users find the charging stations that are near them.",
        "Charging management: users manage their charging experience from the platform, instead of handling each step separately.",
        "EV charging services: the platform gives access to convenient charging services in one place.",
        "Web and mobile: EZAREV is available as a web application and as a mobile application, so it can be used at a desk or on the road.",
      ],
      stack:
        "The mobile application is built with React Native and the web application with Next.js, so both are written in React. Supabase provides the backend and the database, and outside services are connected through API integrations.",
      architecture:
        "EZAREV has two clients and one backend. The React Native application and the Next.js web application both work with Supabase, so the web and the mobile application show the same data. API integrations connect the platform to the services it depends on. With one backend behind both clients, a change to the data is made once, not once for each application.",
      role:
        "I worked on EZAREV as a Full Stack Developer, across the web application, the mobile application and the API integrations that connect them to the backend.",
    },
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
        "How Dhaval Parmar converted TCGMarkets from React.js to Next.js for better performance and SEO, and migrated its backend and authentication from Firebase to Supabase.",
    },
    updatedAt: "2026-12-24",
    tags: ["Next.js", "Supabase", "Performance Optimization"],
    caseStudy: {
      problem: [
        "TCGMarkets was an existing React.js application with a Firebase backend. The goal was better performance and better SEO. A React.js application typically renders its pages in the browser, so a search engine or a first-time visitor has to wait for JavaScript before the content appears. Next.js can render pages on the server and send finished HTML, which helps both loading speed and search visibility.",
        "The project had two parts: convert the frontend from React.js to Next.js, and move the backend from Firebase to Supabase, including authentication and database logic.",
      ],
      features: [
        "React.js to Next.js conversion: the existing application was converted into Next.js for improved performance and SEO.",
        "Firebase to Supabase migration: the backend was moved from Firebase to Supabase.",
        "Authentication: authentication was migrated to Supabase together with the rest of the backend.",
        "Database logic: the database logic was carried over from Firebase to Supabase.",
        "Deployment: the migration was taken all the way to a deployed application.",
      ],
      stack:
        "The application now runs on Next.js, with Supabase for authentication and the database. Before the migration it was a React.js application backed by Firebase. Performance optimization was a goal of the work from the start.",
      architecture:
        "Before the project, a React.js frontend worked with Firebase. After it, a Next.js application works with Supabase. Because the frontend and the backend both changed, the work started with architecture planning and ended with deployment.",
      role:
        "I managed the project independently, from architecture planning to deployment. That covered the React.js to Next.js conversion, the Firebase to Supabase migration, including authentication and database logic, and the deployment of the result.",
    },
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
      title: "Q-Plus: React.js Code Refactoring Case Study",
      description:
        "Q-Plus case study: how Dhaval Parmar independently refactored an existing React.js codebase for better structure, maintainability, scalability and performance.",
    },
    updatedAt: "2026-12-24",
    tags: ["React.js", "Code Refactoring"],
    caseStudy: {
      problem: [
        "Q-Plus was an existing React.js application, and the work was on its codebase. As an application grows, its code tends to become harder to change: the structure drifts, similar logic appears in several places, and each new feature takes longer than the last one. Performance often suffers along with it.",
        "The task on Q-Plus was to improve that foundation by refactoring the existing codebase, not by starting over: improve the code quality, optimize performance, and make the application easier to maintain and to scale.",
      ],
      features: [
        "Code quality: the existing codebase was refactored with a strong focus on code quality improvement.",
        "Application structure: the refactoring was aimed at a better application structure.",
        "Performance: performance optimization was part of the work, with the overall performance of the application as a goal.",
        "Maintainability and scalability: the code was refactored so that it is easier to maintain and can scale.",
      ],
      stack:
        "Q-Plus is a React.js application. The work was code refactoring within that stack: the code written with React.js was improved, and the application was not moved to a different technology.",
      architecture:
        "Refactoring changes how the code is organized, not what the application does for the people who use it. On Q-Plus the focus was the application structure. A clearer structure makes the code easier to read, makes a change safer to make, and gives the application room to scale.",
      role:
        "I handled the project independently, and I was responsible for the code quality improvement, the performance optimization and the maintainability of the React.js codebase. Working on it alone meant deciding what to refactor as well as doing the refactoring.",
    },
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
      title: "Diamond: Real-Time Bidding Marketplace in Next.js",
      description:
        "Diamond case study by Dhaval Parmar: an event-based marketplace with real-time bidding on diamonds and raw diamond materials, built with Next.js, TypeScript and MySQL.",
    },
    updatedAt: "2026-12-24",
    tags: ["Next.js", "TypeScript", "Material UI", "MySQL", "API Integration", "Real-time Bidding"],
    caseStudy: {
      problem: [
        "Selling by bidding only works when everyone involved knows when the sale happens, who may bid, and what the current bid is. For diamonds and raw diamond materials, that calls for a marketplace organized around scheduled sales.",
        "Diamond is an event-based diamond marketplace built for this. A user creates an event for a specific time, bidders register, and they place bids on diamonds and raw diamond materials. The event gives every sale a fixed moment, and registration means that the people bidding in it are known to the marketplace.",
      ],
      features: [
        "Timed events: users create events for specific times.",
        "Bidder registration: bidders register on the marketplace so that they can place bids.",
        "Diamonds and raw materials: bids can be placed on diamonds and on raw diamond materials.",
        "Real-time bidding: bidding on the marketplace happens in real time.",
        "Web application: the marketplace runs in the browser, as a full stack Next.js application.",
      ],
      stack:
        "The marketplace is built with Next.js and TypeScript, with Material UI for the interface and MySQL for the data. Other services are connected through API integrations.",
      architecture:
        "Diamond is a full stack web application. Next.js and TypeScript run the application, Material UI provides the interface components, and MySQL stores the marketplace data. The marketplace is organized around the event: an event has a set time, and bidders register and bid. Real-time bidding matters in a timed event, because a bid is only useful if the other bidders see it at once.",
      role:
        "I worked on Diamond as a Full Stack Developer, across the web application and its API integrations.",
    },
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
