# Clockout website agent instructions

Start with [current state](docs/current-state.md) and the [workspace handoff](docs/workspace-handoff.md). Confirm the checkout, branch, working changes and relevant PR state. Load [architecture](docs/architecture.md) or [marketing context](.agents/product-marketing.md) only when relevant. ClockoutHQ owns business policy, private operations and customer commitments. This repository owns the website and [public catalog](src/data/catalog.ts).

## Work in the right source

Astro lives in `src/`, uses `public/` and builds to `dist/`. The owner-machine checkout is `~/clockout-website`; inspect it without modifying existing work and create an isolated worktree from verified `origin/main`. Root export files and `serve.js` preserve the legacy site. Use the [workspace handoff](docs/workspace-handoff.md) for local dependencies and recovery context.

| Port | Purpose |
| --- | --- |
| 4400 | Astro dev or built preview. Use `npm run dev` or `npm run build && npm run preview`. |
| 4321 | Optional installed cezar cockpit. |
| 3000 | Legacy export only, via `node serve.js`. |

Check a served site URL with `node scripts/site-status.mjs --url <url> --expect astro` before reporting it as the current site.

## Execution and QA

Use the tracked [Superpowers entry skill](.ai/cezar/skills/superpowers/using-superpowers/SKILL.md) and the smallest task-specific skill. State the skill and execution route before file changes. Use the approved plan when one exists. Apply systematic debugging for failures and fresh verification before completion.

Use in-session work for a single task. Use cezar or another authorized agent runner for isolated, independent work when appropriate. Give each implementer a separate worktree. A cezar task cannot dispatch nested cezar tasks. See [agent tooling](docs/architecture.md#agent-tooling) for the workflow, skill exposure and optional runner dependencies.

For source changes, run `npm run build`, identify the served `dist/` artifact, run `bash .ai/cezar/verify-site.sh`, and inspect the changed behavior in a browser. For documentation, check changed links, paths, claims and any affected technical verification. Report results and blockers separately. See [current state](docs/current-state.md) and [operations](docs/operations.md) for the baseline, release rules and current blockers.

For UI/CRO work, use the [combined audit](<UI ISSUES/AUDIT — combined findings.md>) for finding numbers and [operations](docs/operations.md) for open status. Older rescue, redesign and remaining-work plans preserve the previous reasoning.

## Changes and release

Preserve unrelated changes. Stage only reviewed paths. Keep credentials, private evidence, exports and local tool state outside Git. The [tracked marketing subset](.agents/skills/README.md), [marketing context](.agents/product-marketing.md) and tracked Superpowers mirror travel with the checkout. Keep the wider installed skill library and dependencies out of unrelated changes.

Commit, push, open a PR or deploy under the applicable authorization. A website branch push can trigger Vercel Preview, and main can trigger production. Verify the release effect and authorization before either. Work from isolated review branches and preserve QA and customer-action boundaries.
