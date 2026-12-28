# AGENTS.md: guide for coding agents

This file is read by Claude, Codex, and other AI coding agents operating in this repository.

## Monorepo Layout

The website in `apps/web` is the live product: a merge to `main` publishes it. Read `apps/web/README.md` before
changing its words. Everything else here (`apps/server`, `apps/agent-sdk`, `packages`, `contracts`, `supabase`, `tests`,
and SPEC, ARCHITECTURE and ROADMAP in `docs`) is the marketplace we stopped building in May 2026. Do not extend it unless asked.

```
cloudagi-website/
  apps/
    web/          cloudagi.ai, the live website (Next.js static export)
    server/       Hono API server (HTTP 402, sessions, receipts)
    agent-sdk/    Provider-side adapter library (ESM)
  packages/
    shared/       Shared types, utilities, and constants
  contracts/      Anchor (Solana) programs
  docs/           Architecture, contributing, roadmap, SPEC
  scripts/        bootstrap.sh, smoke.sh
  .github/
    workflows/    CI (lint, typecheck, test) + Anchor workflow
```

## Branch Policy

- `main` is protected. Never push directly to `main`.
- All changes require a pull request with at least one review before merging.
- Branch naming: `feat/<slug>`, `fix/<slug>`, `chore/<slug>`, `docs/<slug>`.
- Before a push, `verify/gate.json` lists the checks that must pass.

## Running Tests Locally

```bash
# Install deps
bun install

# Typecheck the website and the server
bun run typecheck

# Lint
bun run lint

# Run all unit tests
bun run test

# Full smoke check (typecheck + lint + tests)
bash scripts/smoke.sh
```

## Commit Convention

Use Conventional Commits: `type(scope): description`
Types: `feat`, `fix`, `chore`, `docs`, `test`, `refactor`, `ci`, `perf`.
Example: `feat(server): add HTTP 402 session handshake endpoint`

## Key Constraints

- TypeScript strict mode everywhere. No `any`.
- ESM-first: `.js` extensions in relative imports.
- All PRs must pass CI (lint + typecheck + tests) before merge.
