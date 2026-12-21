# cloudagi.ai

The CloudAGI company site: Next.js (App Router), fully static, no client JavaScript of its own.

- `bun run dev` / `bun run build` (static export to `out/`) / `bun run start` (serves `out/` like Vercel does)
- `bun run test`: the claim checks (see below). Run it after `bun run build` so the built pages are checked too.
- `bun run lighthouse [url]`: mobile Lighthouse on every page of a running build.

## Rules for editing copy

1. Every claim lives in `src/content/site.ts` as `c(text, ...factIds)` and cites lines in `content/facts.md`.
   The tests fail when a claim cites a missing fact or carries a number its facts do not contain,
   and when a built page shows a number that is nowhere in `content/facts.md`.
   The Vercel build runs these tests after `next build` (REQUIRE_BUILD=1), so a deploy with an unbacked number fails.
2. `content/facts.md` is served at `/facts`. Add the fact, with its source, before the claim.
3. Anything not yet decided is a visible `<Todo>` (renders `TODO-ARYA: ...`). Do not fill a gap with a guess.
4. The notes in `content/notes/*.html` are the published explainers, copied verbatim; the site
   renders their `<main>` inside its own layout. Their fact sheets are in `content/notes/sheets/`.
   A test checks that every number in each note survives the build unchanged.
