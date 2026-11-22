#!/usr/bin/env node
/**
 * Reapply project-owned overrides to installed agent skills.
 *
 * `.agents/` is gitignored and restored by `npx skills update`, so an override
 * written there alone is temporary. The overrides below are the tracked source.
 * Run this after any `npx skills add|remove|update`:
 *
 *     node scripts/apply-skill-overrides.mjs           # patch
 *     node scripts/apply-skill-overrides.mjs --check   # verify only
 *
 * Idempotent. Exits 1 when upstream has reworded a target line, so drift is
 * noticed instead of silently skipped.
 *
 * Rationale for the override: AGENTS.md, "Project skill overrides".
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");

const overrides = [
  {
    from: "- Never dispatch multiple implementation subagents in parallel (conflicts).",
    to: "- Parallel implementation dispatch is allowed. Give each parallel implementer its own git worktree (cezar already does this per task); the per-task BASE..HEAD review package and agent-identity resume below assume one implementer per tree, so two implementers must never share a worktree.",
    files: [
      ".agents/skills/subagent-driven-development/SKILL.md",
      ".ai/cezar/skills/superpowers/subagent-driven-development/SKILL.md",
    ],
  },
];

let failed = false;

for (const { from, to, files } of overrides) {
  for (const relative of files) {
    const file = join(root, relative);

    if (!existsSync(file)) {
      console.log(`skip     ${relative} (not installed)`);
      continue;
    }

    const source = readFileSync(file, "utf8");

    if (source.includes(to)) {
      console.log(`ok       ${relative}`);
      continue;
    }

    // Patch only an unambiguous single occurrence; never half-apply an override.
    const matches = source.split(from).length - 1;
    if (matches !== 1) {
      console.error(`DRIFT    ${relative} — expected 1 upstream line, found ${matches}`);
      failed = true;
      continue;
    }

    if (checkOnly) {
      console.log(`needs    ${relative}`);
      failed = true;
      continue;
    }

    writeFileSync(file, source.replace(from, to), "utf8");
    console.log(`patched  ${relative}`);
  }
}

if (failed) process.exit(1);
