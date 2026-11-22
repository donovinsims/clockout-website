#!/usr/bin/env node
/**
 * Reapply project-owned overrides to installed agent skills.
 *
 * `.agents/` is gitignored and restored by `npx skills update`, so an override
 * written there alone is temporary. This script is the tracked source of those
 * overrides. Run it after any `npx skills add|remove|update`:
 *
 *     node scripts/apply-skill-overrides.mjs
 *
 * It is idempotent, and it exits non-zero when upstream has reworded the line
 * it patches, so that drift is noticed instead of silently skipped.
 *
 * `--check` reports without writing (exit 1 if anything needs patching).
 *
 * The rationale for each override lives in AGENTS.md, "Project skill overrides".
 */
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const checkOnly = process.argv.includes("--check");

const overrides = [
  {
    name: "parallel implementer dispatch is allowed",
    files: [
      ".agents/skills/subagent-driven-development/SKILL.md",
      ".ai/cezar/skills/superpowers/subagent-driven-development/SKILL.md",
    ],
    from: "- Never dispatch multiple implementation subagents in parallel (conflicts).",
    to: "- Parallel implementation dispatch is allowed. Give each parallel implementer its own git worktree (cezar already does this per task); the per-task BASE..HEAD review package and agent-identity resume below assume one implementer per tree, so two implementers must never share a worktree.",
  },
];

let problems = 0;
let patched = 0;
let current = 0;

for (const override of overrides) {
  for (const relative of override.files) {
    const file = join(root, relative);

    if (!existsSync(file)) {
      console.log(`skip     ${relative} (not installed)`);
      continue;
    }

    const source = readFileSync(file, "utf8");

    if (source.includes(override.to)) {
      console.log(`ok       ${relative}`);
      current += 1;
      continue;
    }

    if (!source.includes(override.from)) {
      console.error(`DRIFT    ${relative}`);
      console.error(`         expected upstream line not found: ${override.from}`);
      problems += 1;
      continue;
    }

    if (checkOnly) {
      console.log(`needs    ${relative}`);
      problems += 1;
      continue;
    }

    writeFileSync(file, source.replace(override.from, override.to), "utf8");
    console.log(`patched  ${relative}`);
    patched += 1;
  }
}

const summary = [
  `${current} already applied`,
  `${patched} patched`,
  `${problems} needing attention`,
].join(", ");

if (problems > 0) {
  console.error(`${summary}`);
  process.exit(1);
}

console.log(`${summary}`);
