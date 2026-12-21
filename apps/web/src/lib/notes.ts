import { readFileSync } from "node:fs";
import path from "node:path";

export type NoteMeta = { slug: string; file: string; number: string };

export const NOTES: readonly NoteMeta[] = [
  { slug: "harness-adapters", file: "01-harness-adapters.html", number: "01" },
  { slug: "agent-ladder", file: "02-agent-ladder.html", number: "02" },
  { slug: "telugu-asr", file: "03-telugu-asr.html", number: "03" },
];

export const NOTES_DIR = path.join(process.cwd(), "content", "notes");

const LINKS: Record<string, string> = {
  "index.html": "/notes",
  ...Object.fromEntries(NOTES.map((n) => [n.file, `/notes/${n.slug}`])),
};

export type NotePage = { title: string; description: string; css: string; body: string };

function pick(html: string, re: RegExp, what: string, file: string): string {
  const m = html.match(re);
  if (!m?.[1]) throw new Error(`${what} not found in ${file}`);
  return m[1];
}

export function plain(html: string): string {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
}

/** Read one published note and return its main content, scoped CSS and metadata. */
export function readNote(file: string): NotePage {
  const html = readFileSync(path.join(NOTES_DIR, file), "utf8");
  const title = plain(pick(html, /<title>([\s\S]*?)<\/title>/, "title", file)).replace(
    /\s+—\s+CloudAGI$/,
    "",
  );
  const css = pick(html, /<style>([\s\S]*?)<\/style>/, "style", file);
  const body = pick(html, /<main>([\s\S]*?)<\/main>/, "main", file).replace(
    /href="([^"]+)"/g,
    (all, href: string) => (LINKS[href] ? `href="${LINKS[href]}"` : all),
  );
  const summary = html.match(/class="summary"[^>]*>\s*<p>([\s\S]*?)<\/p>/);
  const description = summary?.[1] ? plain(summary[1]) : title;
  // The note's own rules apply only inside .note; its :root, header and body rules match nothing there.
  return { title, description, css: `@scope (.note) {\n${css}\n}`, body };
}
