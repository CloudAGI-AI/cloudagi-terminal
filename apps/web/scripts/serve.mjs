// Serve the static export in out/ the way Vercel does with cleanUrls (/work -> out/work.html),
// gzipping text, so local Lighthouse runs see what the CDN would send. Run with Bun.
import { existsSync, statSync } from "node:fs";
import path from "node:path";

const root = path.join(import.meta.dir, "..", "out");
const port = Number(process.env.PORT ?? 3000);

function resolve(urlPath) {
  const clean = decodeURIComponent(urlPath).replace(/\/+$/, "") || "/";
  const rel = clean.slice(1);
  const candidates = clean === "/" ? ["index.html"] : [rel, `${rel}.html`, `${rel}/index.html`];
  for (const c of candidates) {
    const p = path.join(root, c);
    if (!p.startsWith(root)) return null;
    if (existsSync(p) && statSync(p).isFile()) return p;
  }
  return null;
}

Bun.serve({
  port,
  async fetch(req) {
    const found = resolve(new URL(req.url).pathname);
    const file = Bun.file(found ?? path.join(root, "404.html"));
    const headers = { "content-type": file.type };
    if (found?.includes("/_next/static/"))
      headers["cache-control"] = "public, max-age=31536000, immutable";
    let body = file;
    if (
      /text|javascript|json|svg|xml/.test(file.type) &&
      (req.headers.get("accept-encoding") ?? "").includes("gzip")
    ) {
      body = Bun.gzipSync(new Uint8Array(await file.arrayBuffer()));
      headers["content-encoding"] = "gzip";
    }
    return new Response(body, { status: found ? 200 : 404, headers });
  },
});
process.stdout.write(`serving ${root} on http://localhost:${port}\n`);
