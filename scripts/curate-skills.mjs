#!/usr/bin/env node
/**
 * Limit which installed skills Claude Code shows the model.
 *
 * 523 skills are installed in `.agents/skills/` and linked into `.claude/skills/`.
 * Claude Code puts every skill's name and description into context on every turn
 * (the bodies only load when a skill is invoked), so the full listing is ~191k
 * characters of index before any work starts. This script keeps the skills this
 * project actually uses visible and hides the rest from the model, without
 * deleting anything: a hidden skill is still on disk and still typeable as
 * `/skill-name`.
 *
 * `.claude/` is gitignored and rewritten by `npx skills update`, so the allowlist
 * below is the tracked source of truth. Run this after any `npx skills add|remove|update`:
 *
 *     node scripts/curate-skills.mjs            # hide everything not allowlisted
 *     node scripts/curate-skills.mjs --name-only  # list the rest by name, no description
 *     node scripts/curate-skills.mjs --check    # verify only
 *
 * Idempotent. Exits 1 when settings drift from this file or an allowlisted skill
 * is missing, so a renamed or dropped skill is noticed instead of silently hidden.
 *
 * Rationale: AGENTS.md, "Skill exposure".
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const skillsDir = join(root, ".agents/skills");
const settingsFile = join(root, ".claude/settings.json");

const checkOnly = process.argv.includes("--check");
const nameOnly = process.argv.includes("--name-only");

/**
 * Skills this project deliberately uses. Everything else is hidden from the
 * model but remains invocable with `/name`.
 *
 * Process skills are mandated by AGENTS.md; the UI/CRO skills back the audit
 * and the Astro rebuild.
 */
const allowlist = [
  // Superpowers — how work is routed and verified (AGENTS.md).
  "using-superpowers",
  "brainstorming",
  "writing-plans",
  "executing-plans",
  "systematic-debugging",
  "diagnosing-superpowers",
  "verification-before-completion",
  "subagent-driven-development",
  "dispatching-parallel-agents",
  "requesting-code-review",
  "receiving-code-review",
  "finishing-a-development-branch",
  "using-git-worktrees",
  "writing-skills",
  "test-driven-development",
  // UI / CRO — the site of record and its audit.
  "ui-review",
  "design-audit",
  "iterate-until-verified",
  "refactoring-ui",
  "web-design-guidelines",
  "fixing-accessibility",
  "accessibility",
  "better-typography",
  "better-layout",
  "better-colors",
  "responsive-design",
  "core-web-vitals",
  "seo",
];

const hiddenValue = nameOnly ? "name-only" : "user-invocable-only";

/** Directory names of every installed skill (a skill is a dir holding SKILL.md). */
function installedSkills() {
  return readdirSync(skillsDir)
    .filter((name) => !name.startsWith("."))
    .filter((name) => {
      const dir = join(skillsDir, name);
      return statSync(dir).isDirectory() && existsSync(join(dir, "SKILL.md"));
    })
    .sort();
}

/** Characters of description a skill contributes to the listing. */
function descriptionChars(name) {
  const file = join(skillsDir, name, "SKILL.md");
  if (!existsSync(file)) return 0;
  const source = readFileSync(file, "utf8");
  const match = source.match(/^description:\s*(.*)$/m);
  return match ? match[1].length : 0;
}

const installed = installedSkills();
const installedSet = new Set(installed);

const missing = allowlist.filter((name) => !installedSet.has(name));
if (missing.length > 0) {
  console.error(`DRIFT    allowlisted but not installed: ${missing.join(", ")}`);
}

const hidden = installed.filter((name) => !allowlist.includes(name));
const savedChars = hidden.reduce((total, name) => total + descriptionChars(name), 0);

const settings = existsSync(settingsFile)
  ? JSON.parse(readFileSync(settingsFile, "utf8"))
  : {};

const desired = {};
for (const name of allowlist) {
  if (installedSet.has(name)) desired[name] = "on";
}
for (const name of hidden) desired[name] = hiddenValue;

const current = settings.skillOverrides ?? {};
const drifted = Object.keys(desired).some((name) => current[name] !== desired[name]);

console.log(
  `${installed.length} installed, ${Object.keys(desired).length - hidden.length} visible to the model, ` +
    `${hidden.length} ${hiddenValue} (~${Math.round(savedChars / 1000)}k description chars kept out of the listing)`,
);

if (!drifted) {
  console.log(`ok       ${".claude/settings.json"} (skillOverrides current)`);
} else if (checkOnly) {
  console.log(`needs    .claude/settings.json (run: node scripts/curate-skills.mjs)`);
} else {
  const next = { ...settings, skillOverrides: desired };
  mkdirSync(dirname(settingsFile), { recursive: true });
  writeFileSync(settingsFile, `${JSON.stringify(next, null, 2)}\n`, "utf8");
  console.log(`wrote    .claude/settings.json (${Object.keys(desired).length} overrides)`);
}

if (missing.length > 0 || (checkOnly && drifted)) process.exit(1);
