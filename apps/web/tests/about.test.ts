import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { company, llmsText, pages } from "../src/lib/about";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "out");
const facts = readFileSync(path.join(root, "content/facts.md"), "utf8");
const numbers = (s: string): string[] => s.match(/\d+(?:[.,]\d+)*/g) ?? [];
const paths = new Set(pages.map((p) => p.path));

describe("what machines read", () => {
  it("llms.txt has a title, a summary and only numbers from facts.md", () => {
    const text = llmsText();
    expect(text).toMatch(/^# CloudAGI\n\n> CloudAGI is /);
    const known = new Set(numbers(facts));
    const words = text.replace(/\(https?:[^)]*\)/g, "").replaceAll("nl2shell", "");
    expect(numbers(words).filter((n) => !known.has(n))).toEqual([]);
  });

  it("llms.txt links only to pages in the sitemap", () => {
    const own = [...llmsText().matchAll(/\(https:\/\/cloudagi\.ai([^)]*)\)/g)].map((m) => m[1]);
    expect(own.length).toBeGreaterThan(5);
    expect(own.filter((p) => !paths.has(p ?? ""))).toEqual([]);
  });

  it("company data claims no reviews, ratings, company profiles or street address", () => {
    expect(JSON.stringify(company)).not.toMatch(/review|rating|streetAddress/i);
    expect(company["@graph"].filter((x) => "sameAs" in x)).toEqual([]);
  });

  it.skipIf(!existsSync(out) && process.env.REQUIRE_BUILD !== "1")(
    "every page has a share picture",
    () => {
      const files = pages.map((p) => (p.path === "/" ? "index.html" : `${p.path.slice(1)}.html`));
      const missing = files.filter(
        (f) => !readFileSync(path.join(out, f), "utf8").includes('property="og:image"'),
      );
      expect(missing).toEqual([]);
    },
  );

  it.skipIf(!existsSync(out) && process.env.REQUIRE_BUILD !== "1")("the build ships it", () => {
    expect(readFileSync(path.join(out, "llms.txt"), "utf8")).toBe(llmsText());
    expect(readFileSync(path.join(out, "sitemap.xml"), "utf8")).toContain("<lastmod>");
    expect(readFileSync(path.join(out, "index.html"), "utf8")).toContain('"@type":"WebSite"');
  });
});
