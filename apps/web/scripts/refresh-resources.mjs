// Refreshes the GitHub facts in content/resources/tools.json. Run: bun scripts/refresh-resources.mjs
// It changes stars, licence, last update and archived only. A person writes and approves the words.
import { readFileSync, writeFileSync } from "node:fs";

const file = new URL("../content/resources/tools.json", import.meta.url);
const data = JSON.parse(readFileSync(file, "utf8"));
for (const t of data.tools) {
  const res = await fetch(`https://api.github.com/repos/${t.repo}`);
  if (!res.ok) throw new Error(`${t.repo}: GitHub answered ${res.status}. Nothing was saved.`);
  const r = await res.json();
  const id = r.license?.spdx_id;
  t.stars = r.stargazers_count;
  t.license = id && id !== "NOASSERTION" ? id : null;
  t.updated = r.pushed_at.slice(0, 10);
  t.archived = r.archived;
}
data.checked = new Date().toISOString().slice(0, 10);
writeFileSync(file, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Checked ${data.tools.length} tools.`);
