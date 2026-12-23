import type { Service } from "@/types";

/** What a client gets from each service. Keep it to work the projects and experience already show. */
export const services: Service[] = [
  {
    id: "full-stack",
    title: "Full Stack Web Development",
    description: "One developer for the interface, the API and the database, so every part is built to fit the others.",
    tech: ["nextjs", "nodejs", "mysql"],
    project: "diamond",
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Responsive interfaces that stay consistent as they grow, built from reusable React.js and Next.js components.",
    tech: ["react", "nextjs", "typescript"],
    project: "tcgmarkets",
  },
  {
    id: "backend",
    title: "Backend & API Development",
    description: "Node.js APIs with authentication and validation built in, connected to the third-party services you rely on.",
    tech: ["nodejs", "php"],
    project: "ezarev",
  },
  {
    id: "mobile",
    title: "React Native Application Development",
    description: "Mobile apps in React Native, able to share one backend with your web product.",
    tech: ["reactnative"],
    project: "ezarev",
  },
  {
    id: "database",
    title: "Database Design & Architecture",
    description: "Data structured around how your product works, on MySQL, MongoDB, Supabase or Firebase.",
    tech: ["mysql", "mongodb", "supabase", "firebase"],
    project: "tcgmarkets",
  },
  {
    id: "performance",
    title: "Performance Optimization",
    description: "Slow pages, heavy bundles and inefficient queries found and fixed, and older code refactored so it is easier to maintain.",
    tech: ["react", "nextjs", "nodejs"],
    project: "q-plus",
  },
];
