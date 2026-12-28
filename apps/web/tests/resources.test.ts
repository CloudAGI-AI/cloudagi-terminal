import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { lightOnly } from "../src/lib/notes";
import { checked, licence, tools } from "../src/lib/tools";

const src = path.resolve(import.meta.dirname, "../src");

describe("free tools", () => {
  it("has a check date and no archived or repeated project", () => {
    expect(checked).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(tools.filter((t) => t.archived)).toEqual([]);
    expect(new Set(tools.map((t) => t.repo)).size).toBe(tools.length);
  });
  it.each(tools.map((t) => [t.name, t] as const))("%s is complete", (_n, t) => {
    expect(t.repo).toMatch(/^[\w.-]+\/[\w.-]+$/);
    expect(t.stars).toBeGreaterThan(1000);
    expect(t.what.length).toBeGreaterThan(20);
    expect(licence(t.license)).toBeTruthy();
  });
  it("tells the reader to check an unknown licence", () => {
    expect(licence(null)).toContain("read it");
  });
});

describe("site rules", () => {
  it("removes dark-mode blocks from notes", () => {
    expect(lightOnly("a{b:c}@media (prefers-color-scheme: dark){a{b:d}}e{f:g}")).toBe(
      "a{b:c}e{f:g}",
    );
  });
  it("has no TODO left on a public page", () => {
    for (const f of ["layout.tsx", "page.tsx", "contact/page.tsx", "join/page.tsx"])
      expect(readFileSync(path.join(src, "app", f), "utf8")).not.toMatch(/<Todo|TODO-ARYA/);
  });
});
