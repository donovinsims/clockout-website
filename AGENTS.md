# Project instructions

**Returning agents:** read [the workspace handoff](docs/workspace-handoff.md) and
[the current website state](docs/current-state.md) first. The active owner-machine
checkout is `~/clockout-website`, outside HQ. That folder move is complete. Old
plans and paths are dated evidence; do not restore the earlier nested layout.


This repo holds two artifacts:

- **The site of record — Astro.** Source in `src/`, built to `dist/`. This is what the user means by "the website". There is no test suite.
- **The pre-rebuild Framer export — reference only.** Root `index.html`, `subpages/`, `styles/`, `assets/`, served by `serve.js`. Keep it for comparison; never treat it as the site.

It is a git repo; `.agents/` (except the tracked marketing subset and context doc described below), `.claude/` and `node_modules/` are ignored, and `dist/` is generated.

**Tracked skills subset.** The 53 marketing skills under `.agents/skills/` come from [coreyhaines31/marketingskills](https://github.com/coreyhaines31/marketingskills) at the SHA pinned in `.agents/skills/README.md`; that tracked subset is committed on purpose and is the source of truth for cloud sessions. Everything else in `.agents/` remains ignored, and the Clockout overrides in the README beat any skill.

**Tracked context doc.** `.agents/product-marketing.md` is committed on purpose so a cloud checkout inherits the positioning, audience and offer context. It is the one file in `.agents/` outside the marketing subset that belongs in git.

**What a cloud checkout has.** A clean clone has `src/`, `public/`, `scripts/`, `docs/`, `UI ISSUES/`, the root Framer export (reference only), `.ai/cezar/` with the gate and the Superpowers mirror, the 53 tracked marketing skills under `.agents/skills/`, and `.agents/product-marketing.md`. It lacks the rest of the installed `.agents/skills/` library (523 skills, ~320 MB, restored with `npx skills add`), `.claude/`, `node_modules/` and `dist/`. `docs/current-state.md` records the live state and the open items.

## Audit of record

The 15-finding [UI ISSUES audit](<UI ISSUES/AUDIT — combined findings.md>) is the task spec. Any finding number in a plan or handoff means that audit's numbering. Read its companion records before planning UI/CRO work:

- [implementation status](docs/implementation-status-2026-11-21.md) — what is done, what was rendered, and what remains unverified.
- [rescue and shipping plan](docs/superpowers/plans/2026-11-21-repo-rescue-and-shipping.md) — the current P1/cutover plan.
- [remaining UI/CRO work](docs/superpowers/plans/2026-11-21-remaining-ui-cro-work.md) — the deferred P2 list.

[`CLOCKOUT-AUDIT.md`](CLOCKOUT-AUDIT.md) is a later re-audit with different numbering. Its banner says so; do not use its section numbers for plan items.

## Local URLs — non-negotiable

| Port | What it is | Start it with |
| --- | --- | --- |
| **4400** | **Clockout site of record (Astro)** | `npm run dev` (live) or `npm run build && npm run preview` (built) |
| **4321** | **cezar cockpit — a different app** | `npx cezar-run --no-open` |
| **3000** | Legacy Framer export, reference only | `node serve.js` |

Astro's own default port is 4321, which is why `astro.config.mjs` pins dev and preview to 4400. `serve.js` refuses 4321 and 4400 outright.

**Before you give the user any URL, identify it:** `node scripts/site-status.mjs --url <url> --expect astro`. It must answer `astro`. If it says `legacy-export` or `other`, you have the wrong app — do not report that URL as the site.

## Two layers, both mandatory

Work here is split into two independent layers. Neither replaces the other, and every task uses both:

- **Superpowers — how an agent works.** Methodology: brainstorm, plan, debug systematically, verify before claiming done. The routed skills live at `.ai/cezar/skills/superpowers/<name>/SKILL.md`, which is tracked, so a cloud checkout has them. On the owner's machine the same skills also live in `.agents/skills/` (symlinked into `.claude/skills/`), sourced from [obra/superpowers](https://github.com/obra/superpowers); that full library is not in git.
- **cezar — how work gets run.** Execution: parallel tasks, one git worktree each, queued, optionally unattended or raced between models. Local cockpit at `.ai/cezar/`, served at http://localhost:4321.

## Step 0 — route the task, out loud

Before touching a file, state one line: `Routing: <superpowers skill> · <in-session | cezar> · because <reason>`. Then follow it.

| The task looks like | Run it | Why |
| --- | --- | --- |
| Any task at all | Superpowers routing below | Always applies, however small |
| One change, one agent, visible in this session | **In-session** with the relevant Superpowers skill | Worktrees add overhead for no isolation benefit |
| 2+ genuinely independent pieces of work | **cezar** if one of its providers is authorized; otherwise the **opencode + worktree route** below — one task per worktree either way | Real parallel checkouts, not subagents sharing one tree |
| Want the best of 2–3 approaches, or a second model's judgement | **cezar variants ×2/×3**, compare diffs, keep one | Superpowers cannot run Codex/Cursor inside Claude Code |
| Long, mechanical or "come back later" work | **cezar autonomous** | A run that never stops to ask |
| Risky change needing a clean revert | **cezar** | Isolated worktree; nothing auto-merges |

If a piece of work could go either way, prefer in-session — it is faster and the result is immediately reviewable. Escalate to cezar for parallelism, isolation, or unattended runs, not for convenience.

## Superpowers routing

Before starting any implementation task, read `.ai/cezar/skills/superpowers/using-superpowers/SKILL.md` and follow it. Announce the skill you are using and why, then follow that skill's process.

- **Any new feature or unclear request** → `.ai/cezar/skills/superpowers/brainstorming/SKILL.md` first, before writing code.
- **Non-trivial work** → `writing-plans` to produce a plan, then `executing-plans` to carry it out.
- **Bug, failure or unexpected behaviour** → `systematic-debugging` before proposing a fix. Do not guess at a cause.
- **2+ independent pieces of work inside one agent** → `dispatching-parallel-agents`.
- **Work needing a second opinion or iteration** → `subagent-driven-development`.
- **Before claiming anything is done** → `verification-before-completion`. Run the check; do not assert success from inspection alone.

Do not skip a skill because a task looks small or because the answer seems obvious. If a skill in `.ai/cezar/skills/superpowers/` clearly applies, use it. If one turns out to be wrong for the situation, say so and continue without it.

## cezar rules

- Start it with `npx cezar-run --no-open` for the CLI, or open http://localhost:4321 for the cockpit. Headless one-off: `npx cezar-run run "<task>"`.
- `quick-task` works with no setup. `.ai/cezar/workflows/fix-and-verify.yaml` adds an implement → verify → retry loop.
- Every task gets its own worktree, so **never point two agents at the same working tree**, and never let a task write to the main checkout to "save time".
- Nothing merges on its own. Review the diff, then merge deliberately.
- cezar reads skills from `.ai/skills/` and `.ai/cezar/skills/`. The 523 UI skills in `.agents/skills/` are **not** visible to it — reference paths explicitly, or mirror a skill into `.ai/cezar/skills/` when a task needs one.
- An agent already running inside a cezar task must not dispatch more cezar tasks (`CEZ_DISPATCH=0`).
- `fix-and-verify` already verifies something real: its check runs `bash .ai/cezar/verify-site.sh`, which installs dependencies when the worktree has none, builds the Astro site to `dist/`, previews it on a free port, fetches `/`, `/about`, `/services`, `/how-it-works`, `/contact`, `/blog` and `/privacy`, checks the Astro build marker, the `id="agents"` anchor on `/services`, `<lastmod>` in `/sitemap.xml`, the item count in `/rss.xml`, an `/_astro/*.css` asset, that no footer link points back at the page being served, and requires a bogus path to 404. Exit code 1 feeds the failing output back to the agent for up to two retries.

### Parallel agents without cezar (route verified on this machine)

cezar needs a provider it knows — Claude Code, Codex or Cursor. On 2026-11-22 all three were unusable here (Claude OAuth expired, Codex over its usage limit, Cursor logged out), so `cezar run` tasks failed at start with "Claude Code credentials are unavailable". `opencode` did work, so this is the route that actually runs:

    base=$(git rev-parse HEAD)
    git worktree add -q -b task-a .superpowers/parallel/task-a "$base"
    git worktree add -q -b task-b .superpowers/parallel/task-b "$base"
    ( cd .superpowers/parallel/task-a && opencode run "<task A>" ) &
    ( cd .superpowers/parallel/task-b && opencode run "<task B>" ) &
    wait
    bash .ai/cezar/skills/superpowers/subagent-driven-development/scripts/review-package -C .superpowers/parallel/task-a <plan> "$base" HEAD
    bash .ai/cezar/skills/superpowers/subagent-driven-development/scripts/review-package -C .superpowers/parallel/task-b <plan> "$base" HEAD

One worktree and one branch per agent, launched concurrently; each review package is built from its own `BASE..HEAD`, which is what keeps a task's diff out of another task's review. `.superpowers/` is gitignored, so the worktrees stay out of `git status`.

Verified 2026-11-22 with two concurrent `opencode` agents: both exited 0, each committed only in its own branch, and each review package named only its own file. The model is third-party (`nvidia/nemotron-3-ultra-550b` via opencode), not a Freebuff model. Re-check provider availability before relying on this, and clean up with `git worktree remove --force` plus `git branch -D`.

## Verification for this project

The whole check for a website change in `src/` is: `npm run build` succeeds, the built site is served from `dist/` on 4400, `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` says `astro`, and `bash .ai/cezar/verify-site.sh` passes. State plainly what was checked and what was not — a UI change that was never rendered is unverified.

`node serve.js` only verifies the legacy reference export. It is not the site gate.

This gate applies to cezar tasks too: a task is not done because the agent says so or because a check exited 0. Look at the served result.

## Saving work

- **Commit before you finish.** cezar builds each task's worktree from `git HEAD`, so anything uncommitted is invisible to every task and is destroyed when its worktree is removed. Uncommitted work is lost work.
- Commit with a message that says why the change was made, not what changed. Never commit `.agents/` except the tracked marketing subset and `.agents/product-marketing.md`; never commit `.claude/` or `export.log`. `.gitignore` excludes the rest.
- This file, `.ai/cezar/` and the conventions below travel with the repo, so a future session inherits the same routing without being told again.
- Not reproducible from this repo: 50 of the 523 skills in `.agents/skills/` predate `skills-lock.json` (473 entries), so `npx skills update` cannot rebuild them. Keep a copy of `.agents/` somewhere outside this folder.

## Working conventions

- Preserve `.agents/`, `.claude/` and `skills-lock.json` as installed; do not hand-edit them. Use `npx skills add|remove|update` instead. The exceptions are the project overrides, the skill-exposure allowlist below, and the tracked marketing subset under `.agents/skills/` (re-copied from a pinned SHA, never edited by hand); each exception has its own tracked source of truth.
- Do not add another build step, framework or dependency to this project without being asked.
- `export.log` and `export-report.json` are artefacts of the site export, not source files.

### Skill exposure — keep the listing small

The 523 installed skills are a reference library, not a per-task reading list. Claude Code puts every skill's name and description into context on **every turn** (bodies load only when a skill is invoked), so the full index is ~191k characters before any work starts. `/skill-doctor` reports what each skill costs and how often it is used; `/doctor` reports the listing's total.

`.claude/settings.json` therefore hides everything except the skills this project actually uses, via [`skillOverrides`](https://code.claude.com/docs/en/skills#override-skill-visibility-from-settings). A hidden skill is still installed and still available as `/skill-name`; `"user-invocable-only"` only stops the model from seeing it or choosing it on its own. Nothing is deleted, so `npx skills update` restores nothing.

`.claude/` is gitignored, so the allowlist lives in `scripts/curate-skills.mjs` and is reapplied:

    node scripts/curate-skills.mjs              # hide all but the allowlist
    node scripts/curate-skills.mjs --name-only  # list the rest by name, no description
    node scripts/curate-skills.mjs --check       # verify; exits 1 on drift

Run it after every `npx skills add|remove|update` and after installing skills fresh. Add a name to `allowlist` in that script when a task genuinely needs a skill the model should pick on its own.

This governs the Claude Code surface (`.claude/skills/`). Harnesses that read `.agents/skills/` directly have no such budget and see the whole index.

### Project skill overrides

`.agents/` is gitignored and restored by `npx skills update`, so an override written only there does not survive. Project-owned overrides live in this file and are reapplied to the installed copies by a tracked script.

**Parallel implementer dispatch — allowed.** Upstream `subagent-driven-development` says "Never dispatch multiple implementation subagents in parallel." This project overrides that rule: independent implementation tasks may be dispatched in parallel. The mechanism is one worktree per implementer — cezar already does this per task. It matters because `scripts/review-package` builds each task's review from the `BASE..HEAD` range and implementers resume by agent identity; two implementers in one tree interleave commits, and the review package then mixes unrelated tasks without failing loudly.

A plain `npx skills update` leaves this file alone while the skill already sits at its locked commit, but any command that re-materializes skills overwrites it — `npx skills experimental_install` put the upstream line back on 2026-11-22. Run this after every `npx skills` command that re-fetches or re-adds skills:

    node scripts/apply-skill-overrides.mjs

It patches `.agents/skills/subagent-driven-development/SKILL.md` and its tracked mirror `.ai/cezar/skills/superpowers/subagent-driven-development/SKILL.md`, is idempotent, accepts `--check`, and exits non-zero when upstream rewords the line so the drift is noticed instead of silently skipped. The `.ai/cezar/` mirror is tracked and survives updates on its own; the `.agents/` copy is the one that needs the script.
