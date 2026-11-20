# Project instructions

This folder is a static website export: `index.html`, `subpages/`, `styles/` (compiled CSS), `assets/`, `data/`, and `serve.js` (a plain Node static server, no build step). There is no bundler, no framework and no test suite unless one is added.

It is a git repo (single baseline commit `main`); `.agents/`, `.claude/` and `node_modules/` are ignored.

## Two layers, both mandatory

Work here is split into two independent layers. Neither replaces the other, and every task uses both:

- **Superpowers — how an agent works.** Methodology: brainstorm, plan, debug systematically, verify before claiming done. Skills live in `.agents/skills/` (symlinked into `.claude/skills/`), sourced from [obra/superpowers](https://github.com/obra/superpowers).
- **cezar — how work gets run.** Execution: parallel tasks, one git worktree each, queued, optionally unattended or raced between models. Local cockpit at `.ai/cezar/`, served at http://localhost:4321.

## Step 0 — route the task, out loud

Before touching a file, state one line: `Routing: <superpowers skill> · <in-session | cezar> · because <reason>`. Then follow it.

| The task looks like | Run it | Why |
| --- | --- | --- |
| Any task at all | Superpowers routing below | Always applies, however small |
| One change, one agent, visible in this session | **In-session** with the relevant Superpowers skill | Worktrees add overhead for no isolation benefit |
| 2+ genuinely independent pieces of work | **cezar** — one task per piece | Real parallel checkouts, not subagents sharing one tree |
| Want the best of 2–3 approaches, or a second model's judgement | **cezar variants ×2/×3**, compare diffs, keep one | Superpowers cannot run Codex/Cursor inside Claude Code |
| Long, mechanical or "come back later" work | **cezar autonomous** | A run that never stops to ask |
| Risky change needing a clean revert | **cezar** | Isolated worktree; nothing auto-merges |

If a piece of work could go either way, prefer in-session — it is faster and the result is immediately reviewable. Escalate to cezar for parallelism, isolation, or unattended runs, not for convenience.

## Superpowers routing

Before starting any implementation task, read `.agents/skills/using-superpowers/SKILL.md` and follow it. Announce the skill you are using and why, then follow that skill's process.

- **Any new feature or unclear request** → `.agents/skills/brainstorming/SKILL.md` first, before writing code.
- **Non-trivial work** → `writing-plans` to produce a plan, then `executing-plans` to carry it out.
- **Bug, failure or unexpected behaviour** → `systematic-debugging` before proposing a fix. Do not guess at a cause.
- **2+ independent pieces of work inside one agent** → `dispatching-parallel-agents`.
- **Work needing a second opinion or iteration** → `subagent-driven-development`.
- **Before claiming anything is done** → `verification-before-completion`. Run the check; do not assert success from inspection alone.

Do not skip a skill because a task looks small or because the answer seems obvious. If a skill in `.agents/skills/` clearly applies, use it. If one turns out to be wrong for the situation, say so and continue without it.

## cezar rules

- Start it with `npx cezar-run --no-open` for the CLI, or open http://localhost:4321 for the cockpit. Headless one-off: `npx cezar-run run "<task>"`.
- `quick-task` works with no setup. `.ai/cezar/workflows/fix-and-verify.yaml` adds an implement → verify → retry loop.
- Every task gets its own worktree, so **never point two agents at the same working tree**, and never let a task write to the main checkout to "save time".
- Nothing merges on its own. Review the diff, then merge deliberately.
- cezar reads skills from `.ai/skills/` and `.ai/cezar/skills/`. The 523 UI skills in `.agents/skills/` are **not** visible to it — reference paths explicitly, or mirror a skill into `.ai/cezar/skills/` when a task needs one.
- An agent already running inside a cezar task must not dispatch more cezar tasks (`CEZ_DISPATCH=0`).
- `fix-and-verify` already verifies something real: its check runs `bash .ai/cezar/verify-site.sh`, which starts `serve.js` on a free port with `--no-spa`, fetches the home page, every `subpages/*.html`, and the stylesheets `index.html` links to, and requires a bogus path to 404. Exit code 1 feeds the failing output back to the agent for up to two retries.
- That script enumerates committed pages from `git HEAD` as well as files on disk, so deleting a page turns the gate red until the deletion is committed. If a task is *meant* to remove a page, commit the removal rather than editing the script.

## Verification for this project

The whole check for a website change is: the page loads from `node serve.js`, the edited files are syntactically valid, and the change is visible in the served output. State plainly what was checked and what was not — a UI change that was never rendered is unverified.

This gate applies to cezar tasks too: a task is not done because the agent says so or because a check exited 0. Look at the served result.

## Saving work

- **Commit before you finish.** cezar builds each task's worktree from `git HEAD`, so anything uncommitted is invisible to every task and is destroyed when its worktree is removed. Uncommitted work is lost work.
- Commit with a message that says why the change was made, not what changed. Never commit `.agents/`, `.claude/` or `export.log`; `.gitignore` already excludes them.
- This file, `.ai/cezar/` and the conventions below travel with the repo, so a future session inherits the same routing without being told again.
- Not reproducible from this repo: 50 of the 523 skills in `.agents/skills/` predate `skills-lock.json` (473 entries), so `npx skills update` cannot rebuild them. Keep a copy of `.agents/` somewhere outside this folder.

## Working conventions

- Preserve `.agents/`, `.claude/` and `skills-lock.json` as installed; do not hand-edit them. Use `npx skills add|remove|update` instead.
- Do not add a build step, framework or dependency to this project without being asked.
- `export.log` and `export-report.json` are artefacts of the site export, not source files.
