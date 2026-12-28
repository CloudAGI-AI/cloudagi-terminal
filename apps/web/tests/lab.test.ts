import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { gzipSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { lab, meta } from "../src/content/site";
import { pages } from "../src/lib/about";
import {
  LINUX_COMMANDS,
  PRACTICE_COMMANDS,
  VM_BASE,
  VM_VERSION,
  canRunLinux,
  leavesTerminal,
  lineShell,
} from "../src/lib/lab";

const root = process.env.SITE_ROOT ?? process.cwd();
const out = path.join(root, "out");
const read = (p: string) => readFileSync(path.join(root, p), "utf8");
const built = !existsSync(out) && process.env.REQUIRE_BUILD !== "1";
const component = read("src/components/lab.tsx");

type Rule = { source: string; headers: { key: string; value: string }[] };
const vercel = JSON.parse(read("../../vercel.json")) as { headers: Rule[] };
const headersFor = (url: string) =>
  Object.fromEntries(
    vercel.headers
      .filter((r) => new RegExp(`^${r.source}$`).test(url))
      .flatMap((r) => r.headers.map((h) => [h.key, h.value])),
  );

describe("links to /lab", () => {
  it("are plain links, because a soft page change would skip the headers it needs", () => {
    for (const f of ["src/app/page.tsx", "src/app/layout.tsx"]) {
      const code = readFileSync(path.join(process.env.SITE_ROOT ?? ".", f), "utf8");
      expect(code).toContain('href="/lab"');
      expect(code).not.toMatch(/<Link[^>]*href="\/lab"/);
    }
  });
});

describe("/lab headers", () => {
  it("isolates the page and lets its files load inside it", () => {
    expect(headersFor("/lab")).toEqual({
      "Cross-Origin-Opener-Policy": "same-origin",
      "Cross-Origin-Embedder-Policy": "require-corp",
    });
    const file = headersFor(`${VM_BASE}/unkernel.wasm`);
    expect(file["Cross-Origin-Embedder-Policy"]).toBe("require-corp");
    expect(file["Cross-Origin-Resource-Policy"]).toBe("same-origin");
  });
  it("adds nothing to any other page", () => {
    const others = pages.map((p) => p.path).filter((p) => p !== "/lab");
    others.push("/labs", "/lab-notes", "/_next/static/chunks/a.js", "/llms.txt");
    expect(others.filter((p) => Object.keys(headersFor(p)).length)).toEqual([]);
  });
});

describe("the machine", () => {
  it("is the pinned unkernel version, and dependencies are pinned", () => {
    const deps = JSON.parse(read("package.json")).dependencies as Record<string, string>;
    expect(deps.unkernel).toBe(VM_VERSION);
    expect(Object.values(deps).filter((v) => /^[\^~*]/.test(v))).toEqual([]);
  });
  it("gets no network and is loaded from our own site", () => {
    const boot = component.match(/createKernel\(\{[^}]*\}\)/)?.[0] ?? "";
    expect(boot).toContain("worker: true");
    expect(boot).not.toMatch(/\bnet\b/);
    expect(component + read("src/lib/lab.ts")).not.toMatch(/https?:|wss?:|unpkg|jsdelivr/);
  });
  it("imports the terminal and both shells only when asked", () => {
    expect(component).not.toMatch(/^import (?!type).*(xterm|just-bash|unkernel)/m);
  });
  it("offers 4 to 6 one-tap commands, none of which needs a network", () => {
    for (const list of [LINUX_COMMANDS, PRACTICE_COMMANDS]) {
      expect(list.length).toBeGreaterThanOrEqual(4);
      expect(list.length).toBeLessThanOrEqual(6);
      expect(list.map((c) => c.run).join(" ")).not.toMatch(/wget|curl|ping|apk|apt|http/);
    }
  });
  it("uses no dash longer than a hyphen in its words", () => {
    expect(JSON.stringify([lab, meta.lab]) + component).not.toMatch(/[\u2013\u2014]/);
  });
  it("needs JSPI", () => {
    expect(canRunLinux({ WebAssembly: { Suspending: () => {} } })).toBe(true);
    expect(canRunLinux({ WebAssembly: {} })).toBe(false);
    expect(canRunLinux({})).toBe(false);
  });
  it("lets Shift and Tab leave the terminal, and keeps Tab", () => {
    expect(leavesTerminal({ key: "Tab", shiftKey: true })).toBe(true);
    expect(leavesTerminal({ key: "Tab", shiftKey: false })).toBe(false);
  });
});

describe("practice shell line editor", () => {
  function setup() {
    let screen = "";
    const ran: string[] = [];
    const shell = lineShell(
      (t) => {
        screen += t;
      },
      async (line) => {
        ran.push(line);
        if (line === "boom") throw new Error("no such thing");
        return { stdout: "a\nb\n", stderr: "", cwd: "/tmp" };
      },
    );
    return { shell, ran, text: () => screen };
  }
  it("runs a typed line, with backspace, and keeps the folder", async () => {
    const s = setup();
    await s.shell.input("lx\x7fs\r");
    expect(s.ran).toEqual(["ls"]);
    expect(s.text()).toContain("a\r\nb\r\npractice /tmp $ ");
  });
  it("drops the line on Ctrl C, ignores arrow keys and reports errors", async () => {
    const s = setup();
    await s.shell.input("abc\x03\x1b[Aboom\r");
    expect(s.ran).toEqual(["boom"]);
    expect(s.text()).toContain("no such thing");
  });
});

describe.skipIf(built)("the built /lab", () => {
  const vm = path.join(out, VM_BASE);
  it("downloads nothing for the machine before Start", () => {
    const html = read("out/lab.html");
    const loaded = [...html.matchAll(/<(?:script|link)[^>]+(?:src|href)="([^"]+)"/g)].map(
      (m) => m[1] ?? "",
    );
    expect(loaded.length).toBeGreaterThan(3);
    expect(loaded.filter((u) => u.startsWith("/lab-vm") || u.startsWith("http:"))).toEqual([]);
    const chunks = readdirSync(path.join(out, "_next/static/chunks"), {
      recursive: true,
      encoding: "utf8",
    }).filter((f) => f.endsWith(".js"));
    // A string only the terminal view has, and one only the practice shell has.
    for (const marker of ["xterm-helper-textarea", "BASH_VERSION"]) {
      const holding = chunks.filter((f) => read(`out/_next/static/chunks/${f}`).includes(marker));
      expect(holding.length, `${marker} is in no chunk, so this check proves nothing`).toBe(1);
      expect(loaded).not.toContain(`/_next/static/chunks/${holding[0]}`);
    }
  });
  it("ships notices for the code inside the practice shell", () => {
    const text = readFileSync(path.join(vm, "practice-shell-third-party.txt"), "utf8");
    for (const name of ["re2js", "file-type", "ieee754", "diff", "sprintf-js", "turndown"]) {
      expect(text).toMatch(new RegExp(`^${name} \\d`, "m"));
    }
  });
  it("ships the licence texts it links to", () => {
    for (const t of lab.texts) expect(existsSync(path.join(vm, t.file)), t.file).toBe(true);
  });
  it("says a download size close to the measured one", () => {
    const sent = ["web.mjs", "_chunks/core.mjs", "_chunks/client.mjs", "unkernel.wasm"].reduce(
      (n, f) => n + gzipSync(readFileSync(path.join(vm, f))).length,
      0,
    );
    const said = Number(lab.size.text.match(/([\d.]+) MB/)?.[1]);
    // The terminal view adds about 0.1 MB on top of these four files.
    expect(Math.abs(said - (sent / 1e6 + 0.1))).toBeLessThan(0.4);
  });
  it("stays well inside static hosting limits", () => {
    const files = readdirSync(vm, { recursive: true, encoding: "utf8" })
      .map((f) => statSync(path.join(vm, f)))
      .filter((s) => s.isFile());
    expect(files.length).toBeLessThan(20);
    expect(files.reduce((n, s) => n + s.size, 0)).toBeLessThan(20e6);
  });
});
