import { readFileSync } from "node:fs";
import path from "node:path";

export type Fact = { id: string; text: string; source: string; section: string };
export type Source = { key: string; text: string };

export const FACTS_FILE = path.join(process.env.SITE_ROOT ?? process.cwd(), "content", "facts.md");

/** Parse content/facts.md: "## Section", then "- **id**: text" with an indented "Source: ..." line. */
export function parseFacts(md: string): { intro: string[]; sources: Source[]; facts: Fact[] } {
  const intro: string[] = [];
  const sources: Source[] = [];
  const facts: Fact[] = [];
  let section = "";
  for (const line of md.split("\n")) {
    const h = line.match(/^## (.+)$/);
    if (h?.[1]) {
      section = h[1].trim();
      continue;
    }
    const s = line.match(/^- `([a-z]+)`: (.+)$/);
    if (s?.[1] && s[2] && section === "Sources") {
      sources.push({ key: s[1], text: s[2].trim() });
      continue;
    }
    const f = line.match(/^- \*\*([a-z0-9-]+)\*\*: (.+)$/);
    if (f?.[1] && f[2]) {
      facts.push({ id: f[1], text: f[2].trim(), source: "", section });
      continue;
    }
    const src = line.match(/^\s+Source: (.+)$/);
    const last = facts[facts.length - 1];
    if (src?.[1] && last) {
      last.source = src[1].trim();
      continue;
    }
    if (!section && line.trim() && !line.startsWith("#")) intro.push(line.trim());
  }
  return { intro, sources, facts };
}

export function loadFacts() {
  return parseFacts(readFileSync(FACTS_FILE, "utf8"));
}
