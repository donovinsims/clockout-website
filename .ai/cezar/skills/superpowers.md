---
name: superpowers
description: How work gets done in this repo. Read this before starting any task; it routes you to the process skill that governs the work.
---

# Superpowers (methodology layer)

This repo runs two layers: **superpowers** (how the work is done) and **cezar**
(where the work runs). This file is the entry point for the first. You are
almost certainly running inside a cezar worktree, so this is the only copy of
these skills you can reach — `.agents/` is gitignored and does not exist here.

Full copies live beside this file in `superpowers/<skill>/` (SKILL.md plus any
scripts and references it names). Read the routed skill in full before acting;
do not work from memory of what it says.

## Route the task first

State one line out loud before touching a file:

`Routing: <skill> · <in-session | cezar> · because <reason>`

| The task looks like | Read first |
| --- | --- |
| New feature, or a request with anything open in it | `superpowers/brainstorming/SKILL.md` |
| A spec or requirements exist for multi-step work | `superpowers/writing-plans/SKILL.md` |
| Executing a plan in this session | `superpowers/executing-plans/SKILL.md` |
| Executing a plan with a fresh implementer/reviewer per task | `superpowers/subagent-driven-development/SKILL.md` |
| A bug, failing check or unexpected behaviour | `superpowers/systematic-debugging/SKILL.md` |
| Writing code under a plan | `superpowers/test-driven-development/SKILL.md` |
| 2+ independent pieces of work in one agent | `superpowers/dispatching-parallel-agents/SKILL.md` |
| About to claim something is done, fixed or passing | `superpowers/verification-before-completion/SKILL.md` |
| Branch is finished, merging or opening a PR | `superpowers/finishing-a-development-branch/SKILL.md` |
| Need an isolated checkout before implementing | `superpowers/using-git-worktrees/SKILL.md` |
| Reviewing or receiving review of a diff | `superpowers/requesting-code-review/SKILL.md`, `superpowers/receiving-code-review/SKILL.md` |
| Writing or changing a skill | `superpowers/writing-skills/SKILL.md` |
| A skill is misfiring or being ignored | `superpowers/diagnosing-superpowers/SKILL.md` |
| Anything at all, for the full rule set | `superpowers/using-superpowers/SKILL.md` |

## Non-negotiables

- **Evidence beats assertion.** No "done", "fixed" or "passing" without the
  command and its output in this session. A cezar verify step exiting 0 is not
  the proof; the served result is.
- **Root cause before fix.** No speculative patches; reproduce, isolate, then fix.
- **Rulings, not silent deviation.** If the plan or spec is wrong, decide, then
  record `Ruling: <what> — <why> — <cost if wrong>` in the ledger.
- **Small tasks skip the plan, never the verification.** A one-line change still
  runs the project gate: `bash .ai/cezar/verify-site.sh`.

## Plan wires

- Plans: `docs/superpowers/plans/YYYY-MM-DD-<feature>.md` (committed).
- Specs: `docs/superpowers/specs/YYYY-MM-DD-<topic>-design.md` (committed).
- Executor scratch (ledger, briefs, review packages): `.superpowers/sdd/<plan>/`
  — gitignored. Never commit it; never delete another plan's directory.

## This repo's gate

The site of record is the Astro rebuild (`src/` → `dist/`), served on **4400**.
`bash .ai/cezar/verify-site.sh` installs dependencies when the worktree has
none, builds `dist/`, previews it on a free port, fetches `/`, `/about`,
`/services`, `/how-it-works`, `/contact`, `/blog` and `/privacy`, checks an
`/_astro/*.css`
asset, and requires a bogus path to 404. A failing run is a real failure, not a
flaky check to re-run.

Ports: **4400** site (`npm run dev`), **4321** cezar cockpit only, **3000**
legacy export (reference). Astro defaults to 4321, so `astro.config.mjs` pins
dev and preview to 4400. Before reporting a URL, run
`node scripts/site-status.mjs --url <url> --expect astro`.
