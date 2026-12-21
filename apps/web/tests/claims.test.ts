import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import * as content from "../src/content/site";
import { parseFacts } from "../src/lib/facts";

type Claim = { text: string; facts: readonly string[] };

const root = path.resolve(import.meta.dirname, "..");
const md = readFileSync(path.join(root, "content/facts.md"), "utf8");
const { facts, sources } = parseFacts(md);
const byId = new Map(facts.map((f) => [f.id, f]));
const sourceKeys = new Set(sources.map((s) => s.key));

const numbers = (s: string): string[] => s.match(/\d+(?:[.,]\d+)*/g) ?? [];

function collect(v: unknown, out: Claim[] = []): Claim[] {
  if (Array.isArray(v)) {
    for (const x of v) collect(x, out);
  } else if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    if (typeof o.text === "string" && Array.isArray(o.facts)) out.push(o as unknown as Claim);
    else for (const x of Object.values(o)) collect(x, out);
  }
  return out;
}

const claims = collect(content);

describe("content/facts.md", () => {
  it("has facts with unique ids", () => {
    expect(facts.length).toBeGreaterThan(30);
    expect(new Set(facts.map((f) => f.id)).size).toBe(facts.length);
  });
  it("gives every fact a source that is a URL or a declared source", () => {
    const bad = facts.filter((f) => !(f.source.startsWith("https://") || sourceKeys.has(f.source)));
    expect(bad.map((f) => f.id)).toEqual([]);
  });
});

describe("claims in src/content/site.ts", () => {
  it("are all found", () => {
    expect(claims.length).toBeGreaterThan(40);
  });
  it.each(claims.map((c) => [c.text.slice(0, 70), c] as const))("%s", (_label, c) => {
    expect(c.facts.length).toBeGreaterThan(0);
    for (const id of c.facts) expect(byId.has(id), `unknown fact id ${id}`).toBe(true);
    const pool = new Set(numbers(c.facts.map((id) => byId.get(id)?.text ?? "").join(" ")));
    const stray = numbers(c.text).filter((n) => !pool.has(n));
    expect(stray, `numbers not in facts ${c.facts.join(", ")}`).toEqual([]);
  });
});
