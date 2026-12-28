// Copy the parts of the unkernel package that /lab loads into public/, so they are served from our
// own site. The folder carries the package version, so it can be cached for a year.
// Runs before `next build`; the copy is not committed.
import {
  cpSync,
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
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
// Code from other packages inside the practice shell. just-bash ships one pre-built browser file, so
// the list was read off a rebuild of its tagged source with esbuild's metafile (the first ten), plus
// the three imports that file leaves for Next to bundle. It holds for one just-bash version.
const bundled = [
  "@borewit/text-codec",
  "@tokenizer/inflate",
  "debug",
  "file-type",
  "ieee754",
  "ms",
  "re2js",
  "strtok3",
  "token-types",
  "uint8array-extras",
  "diff",
  "sprintf-js",
  "turndown",
];
const readJson = (dir) => JSON.parse(readFileSync(path.join(dir, "package.json"), "utf8"));
const shell = realpathSync(path.join(modules, "just-bash"));
if (readJson(shell).version !== "3.6.5") {
  throw new Error("just-bash changed: list its bundled packages again in scripts/copy-vm.mjs");
}
// Walk the installed dependencies; a package's own are beside it in its node_modules folder.
const found = new Map();
const queue = [shell];
for (const dir of queue) {
  const manifest = readJson(dir);
  let beside = path.dirname(dir);
  if (manifest.name.startsWith("@")) beside = path.dirname(beside);
  for (const name of Object.keys(manifest.dependencies ?? {})) {
    if (found.has(name) || !existsSync(path.join(beside, name))) continue;
    found.set(name, realpathSync(path.join(beside, name)));
    queue.push(found.get(name));
  }
}
const notices = bundled.map((name) => {
  const dir = found.get(name);
  const file = dir && readdirSync(dir).find((f) => /^(licen[sc]e|copying)/i.test(f));
  if (!file) throw new Error(`no licence text for ${name}`);
  const { version: at, license } = readJson(dir);
  const text = readFileSync(path.join(dir, file), "utf8").trim();
  return `${name} ${at} (${license})\n\n${text}\n`;
});
writeFileSync(path.join(to, "practice-shell-third-party.txt"), notices.join("\n----\n\n"));

process.stdout.write(`copied unkernel ${version} to public/lab-vm\n`);
