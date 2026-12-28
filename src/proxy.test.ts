// @vitest-environment node
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { proxy } from "./proxy";

const rewriteOf = (path: string) =>
  proxy(new NextRequest(`https://example.com${path}`)).headers.get("x-middleware-rewrite");

describe("proxy", () => {
  it.each(projects.map((p) => p.slug))("lets /projects/%s and its prefetches through", (slug) => {
    expect(rewriteOf(`/projects/${slug}`)).toBeNull();
    expect(rewriteOf(`/projects/${slug}.segments/_tree.segment.rsc`)).toBeNull();
  });

  it.each(["nope", "ezarev-2", "EZAREV", "nope.segments/_tree.segment.rsc"])("sends /projects/%s to the 404 page", (slug) => {
    expect(rewriteOf(`/projects/${slug}`)).toBe("https://example.com/not-found");
  });
});
