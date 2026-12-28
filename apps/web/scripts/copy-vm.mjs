// Copy the parts of the unkernel package that /lab loads into public/, so they are served from our
// own site. The folder carries the package version, so it can be cached for a year.
// Runs before `next build`; the copy is not committed.
import { cpSync, mkdirSync, readFileSync, realpathSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const web = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const modules = path.join(web, "node_modules");
const pkg = realpathSync(path.join(modules, "unkernel"));
const { version } = JSON.parse(readFileSync(path.join(pkg, "package.json"), "utf8"));
const out = path.join(web, "public", "lab-vm");
const to = path.join(out, version);

rmSync(out, { recursive: true, force: true });
mkdirSync(path.join(to, "_chunks"), { recursive: true });

const files = {
  "dist/web.mjs": "web.mjs",
  "dist/_chunks/core.mjs": "_chunks/core.mjs",
  "dist/_chunks/client.mjs": "_chunks/client.mjs",
  "dist/unkernel.wasm": "unkernel.wasm",
  LICENSE: "GPL-2.0.txt",
  "LICENSE-MIT": "unkernel-MIT.txt",
  "THIRD-PARTY.md": "unkernel-third-party.txt",
};
// The terminal's stylesheet, linked only after Start.
cpSync(
  path.join(realpathSync(path.join(modules, "@xterm/xterm")), "css/xterm.css"),
  path.join(to, "xterm.css"),
);
for (const [from, name] of Object.entries(files)) cpSync(path.join(pkg, from), path.join(to, name));

// The terminal view and the practice shell are bundled by Next; ship their licence texts too.
for (const [dep, name] of [
  ["@xterm/xterm", "xterm-MIT.txt"],
  ["just-bash", "just-bash-Apache-2.0.txt"],
]) {
  cpSync(path.join(realpathSync(path.join(modules, dep)), "LICENSE"), path.join(to, name));
}
process.stdout.write(`copied unkernel ${version} to public/lab-vm\n`);
