import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "React.js", tech: "react" },
      { name: "Next.js", tech: "nextjs" },
      { name: "Svelte", tech: "svelte" },
      { name: "TypeScript", tech: "typescript" },
      { name: "JavaScript", tech: "javascript" },
    ],
  },
  {
    id: "backend",
    title: "Backend",
    skills: [
      { name: "Node.js", tech: "nodejs" },
      { name: "PHP", tech: "php" },
    ],
  },
  {
    id: "mobile",
    title: "Mobile",
    skills: [{ name: "React Native", tech: "reactnative" }],
  },
  {
    id: "database",
    title: "Database",
    skills: [
      { name: "MySQL", tech: "mysql" },
      { name: "MongoDB", tech: "mongodb" },
      { name: "Supabase", tech: "supabase" },
      { name: "Firebase", tech: "firebase" },
    ],
  },
  {
    id: "tools",
    title: "ORM & Tools",
    skills: [
      { name: "Prisma", tech: "prisma" },
      { name: "Docker", tech: "docker" },
    ],
  },
];
