import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { NOTES, plain } from "../src/lib/notes";

// Checks the static export that `next build` writes to out/. Skipped when there is no build,
// unless REQUIRE_BUILD=1 (the Vercel build sets it, so a deploy cannot skip these checks).
const root = path.resolve(import.meta.dirname, "..");
const app = path.join(root, "out");
const numbers = (s: string): string[] => s.match(/\d+(?:[.,]\d+)*/g) ?? [];
const factNumbers = new Set(numbers(readFileSync(path.join(root, "content/facts.md"), "utf8")));
// Note numbers used in link labels ("Note 01") are labels, not claims.
const LABELS = new Set(["01", "02", "03"]);

function bodyText(html: string): string {
  const body = html.slice(html.indexOf("<body"));
  return plain(
    body.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " "),
  );
}

function builtNote(file: string): string {
  const html = readFileSync(path.join(app, file), "utf8");
  const start = html.indexOf('<article class="note"');
  const end = html.lastIndexOf("</article>");
  expect(start, `no note article in ${file}`).toBeGreaterThan(-1);
  return plain(html.slice(start, end));
}

function sourceNote(file: string): string {
  const html = readFileSync(path.join(root, "content/notes", file), "utf8");
  const m = html.match(/<main>([\s\S]*?)<\/main>/);
  return plain(m?.[1] ?? "");
}

describe.skipIf(!existsSync(app) && process.env.REQUIRE_BUILD !== "1")("built pages", () => {
  it.each(["index.html", "work.html", "join.html", "contact.html", "about.html", "lab.html"])(
    "%s shows only numbers that appear in content/facts.md",
    (file) => {
      // "n8n" is a product name, not a number.
      const text = bodyText(readFileSync(path.join(app, file), "utf8")).replaceAll("n8n", "");
      const stray = numbers(text).filter((n) => !factNumbers.has(n) && !LABELS.has(n));
      expect(stray).toEqual([]);
    },
  );

  const notes = [
    ...NOTES.map((n) => [n.file, `notes/${n.slug}.html`] as const),
    ["index.html", "notes.html"] as const,
  ];
  it.each(notes)("note %s keeps every number of the published note", (src, built) => {
    const want = numbers(sourceNote(src));
    expect(want.length).toBeGreaterThan(5);
    expect(numbers(builtNote(built))).toEqual(want);
  });
});
