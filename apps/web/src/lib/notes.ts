import { readFileSync } from "node:fs";
import path from "node:path";

export type NoteMeta = { slug: string; file: string; number: string };

export const NOTES: readonly NoteMeta[] = [
  { slug: "harness-adapters", file: "01-harness-adapters.html", number: "01" },
  { slug: "agent-ladder", file: "02-agent-ladder.html", number: "02" },
  { slug: "telugu-asr", file: "03-telugu-asr.html", number: "03" },
];

// SITE_ROOT lets tests run from the repo root; next build runs in apps/web.
export const NOTES_DIR = path.join(process.env.SITE_ROOT ?? process.cwd(), "content", "notes");

// Notes are our own static pages; refuse anything that would run code if one ever slipped in.
export const UNSAFE =
  /<script|<\/style|<iframe|<object|<embed|[\s/"']on[a-z]+\s*=|javascript:|vbscript:|data:text\/html/i;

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

/** The site has one light look, so drop the notes' dark-mode blocks. */
export function lightOnly(css: string): string {
  let out = css;
  for (;;) {
    const start = out.search(/@media[^{]*prefers-color-scheme:\s*dark[^{]*\{/);
    if (start < 0) return out;
    let depth = 0;
    let end = out.indexOf("{", start);
    do {
      if (out[end] === "{") depth++;
      if (out[end] === "}") depth--;
      end++;
    } while (depth > 0 && end < out.length);
    out = out.slice(0, start) + out.slice(end);
  }
}

/** Read one published note and return its main content, scoped CSS and metadata. */
export function readNote(file: string): NotePage {
  const html = readFileSync(path.join(NOTES_DIR, file), "utf8");
  const title = plain(pick(html, /<title>([\s\S]*?)<\/title>/, "title", file)).replace(
    /\s+—\s+CloudAGI$/,
    "",
  );
  const css = lightOnly(pick(html, /<style>([\s\S]*?)<\/style>/, "style", file));
  const body = pick(html, /<main>([\s\S]*?)<\/main>/, "main", file).replace(
    /href="([^"]+)"/g,
    (all, href: string) => (LINKS[href] ? `href="${LINKS[href]}"` : all),
  );
  if (UNSAFE.test(body) || UNSAFE.test(css)) throw new Error(`${file} contains script-like markup`);
  const summary = html.match(/class="summary"[^>]*>\s*<p>([\s\S]*?)<\/p>/);
  const description = summary?.[1] ? plain(summary[1]) : title;
  // The note's rules apply only inside .note. Its :root variables (including chart colours) are
  // declared on .note itself via :scope; its html, body and header rules match nothing there.
  const scoped = css.replace(/:root/g, ":scope");
  return { title, description, css: `@scope (.note) {\n${scoped}\n}`, body };
}
