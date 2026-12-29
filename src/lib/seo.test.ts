import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { siteConfig } from "@/config/site";
import { projects } from "@/data/projects";
import { personJsonLd, projectJsonLd } from "./seo";

describe("personJsonLd", () => {
  it("names the person, the job title and the public profiles", () => {
    const person = personJsonLd();
    expect(person).toMatchObject({
      "@type": "Person",
      name: "Dhaval Parmar",
      jobTitle: "Full Stack Developer | React & Next.js Developer",
      url: `${siteConfig.url}/`,
      knowsAbout: ["React.js", "Next.js", "Node.js", "TypeScript", "JavaScript", "MERN Stack"],
    });
    expect(person.sameAs).toEqual([siteConfig.social.linkedin, siteConfig.social.github]);
  });
});

describe("projectJsonLd", () => {
  it.each(projects)("describes $title only with text the page shows", (project) => {
    const nodes = projectJsonLd(project)["@graph"] as Record<string, unknown>[];
    const work = nodes.find((n) => n["@type"] === "CreativeWork");
    expect(work?.description).toBe(
      [project.intro, ...(project.caseStudy?.problem ?? project.highlights ?? [])].join(" ")
    );
    expect(work?.author).toEqual({ "@id": personJsonLd()["@id"] });
  });
});

describe("indexable pages", () => {
  it("are the only entries in the sitemap", () => {
    expect(sitemap().map((entry) => entry.url)).toEqual([
      siteConfig.url,
      `${siteConfig.url}/projects/ezarev`,
      `${siteConfig.url}/projects/tcgmarkets`,
      `${siteConfig.url}/projects/q-plus`,
      `${siteConfig.url}/projects/diamond`,
    ]);
  });

  it.each(projects.filter((p) => !p.noindex))("$title has enough text to be indexed", (project) => {
    const { problem, features, stack, architecture, role } = project.caseStudy!;
    const words = [...problem, ...features, stack, architecture, role].join(" ").split(/\s+/).length;
    expect(words).toBeGreaterThanOrEqual(250);
  });
});
