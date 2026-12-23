import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "divtech",
    role: "Full Stack Developer",
    company: "DivTech System",
    location: "Surat",
    start: "January 2024",
    end: null,
    startIso: "2024-01",
    endIso: null,
    groups: [
      {
        heading: "Software Development & Performance Optimization",
        points: [
          "Building modern, responsive, and high-performance web applications.",
          "Developing dynamic frontend interfaces using React.js and Next.js.",
          "Creating scalable Node.js APIs.",
          "Working with databases and backend architecture.",
          "Integrating third-party APIs and services.",
          "Participating in feature development and deployments.",
          "Debugging, testing, and optimizing application performance.",
          "Refactoring codebases to improve maintainability and scalability.",
        ],
      },
    ],
  },
  {
    id: "handstogether",
    role: "Trainee React Developer",
    company: "HandsTogether",
    location: "Surat",
    start: "October 2023",
    end: "December 2023",
    startIso: "2023-10",
    endIso: "2023-12",
    groups: [
      {
        heading: "Development & Optimization",
        points: [
          "Created responsive website templates using HTML, CSS, and Bootstrap.",
          "Developed dynamic JavaScript applications.",
          "Worked with Tailwind CSS.",
          "Integrated APIs and implemented CRUD operations.",
          "Used Redux for state management.",
          "Built a blog platform with comments and likes functionality.",
          "Developed an address book application using TypeScript.",
        ],
      },
    ],
  },
];
