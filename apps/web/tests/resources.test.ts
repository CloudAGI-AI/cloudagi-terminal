import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { UNSAFE, lightOnly } from "../src/lib/notes";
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
    expect(t.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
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
  it.each(["<svg/onload=x>", "<img src=''onerror=x>", "a{}</style><b>", "vbscript:x"])(
    "refuses a note with %s",
    (bad) => expect(UNSAFE.test(bad)).toBe(true),
  );
  it("has no TODO left on a public page", () => {
    const files = readdirSync(path.join(src, "app"), { recursive: true, encoding: "utf8" });
    const shown = files.filter((f) => f.endsWith(".tsx"));
    expect(shown.length).toBeGreaterThan(8);
    for (const f of shown)
      expect(readFileSync(path.join(src, "app", f), "utf8"), f).not.toMatch(/<Todo|TODO-ARYA/);
  });
});
