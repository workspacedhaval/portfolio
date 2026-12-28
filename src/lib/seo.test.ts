import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { projectJsonLd } from "./seo";

describe("projectJsonLd", () => {
  it.each(projects)("describes $title only with text the page shows", (project) => {
    const nodes = projectJsonLd(project)["@graph"] as Record<string, unknown>[];
    const work = nodes.find((n) => n["@type"] === "CreativeWork");
    expect(work?.description).toBe([project.intro, ...(project.highlights ?? [])].join(" "));

    const person = nodes.find((n) => n["@type"] === "Person");
    expect(Object.keys(person ?? {}).sort()).toEqual(["@id", "@type", "jobTitle", "name", "url"]);
  });
});
