# Project instructions

This folder is a static website export: `index.html`, `subpages/`, `styles/` (compiled CSS), `assets/`, `data/`, and `serve.js` (a plain Node static server, no build step). There is no bundler, no framework and no test suite unless one is added.

## Superpowers is mandatory

Skills are installed under `.agents/skills/` (symlinked into `.claude/skills/`). The source is [obra/superpowers](https://github.com/obra/superpowers), and its methodology applies to every implementation task in this folder — not just large ones.

Before starting any implementation task, read `.agents/skills/using-superpowers/SKILL.md` and follow it. Announce the skill you are using and why, then follow that skill's process.

Required routing:

- **Any new feature or unclear request** → `.agents/skills/brainstorming/SKILL.md` first, before writing code.
- **Non-trivial work** → `writing-plans` to produce a plan, then `executing-plans` to carry it out.
- **Bug, failure or unexpected behaviour** → `systematic-debugging` before proposing a fix. Do not guess at a cause.
- **2+ genuinely independent pieces of work** → `dispatching-parallel-agents`.
- **Work needing a second opinion or iteration** → `subagent-driven-development`.
- **Before claiming anything is done** → `verification-before-completion`. Run the check; do not assert success from inspection alone.

Do not skip a skill because a task looks small or because the answer seems obvious. If a skill in `.agents/skills/` clearly applies, use it. If one turns out to be wrong for the situation, say so and continue without it.

## Verification for this project

The whole check for a website change is: the page loads from `node serve.js`, the edited files are syntactically valid, and the change is visible in the served output. State plainly what was checked and what was not — a UI change that was never rendered is unverified.

## Working conventions

- Preserve `.agents/`, `.claude/` and `skills-lock.json` as installed; do not hand-edit them. Use `npx skills add|remove|update` instead.
- Do not add a build step, framework or dependency to this project without being asked.
- `export.log` and `export-report.json` are artefacts of the site export, not source files.
