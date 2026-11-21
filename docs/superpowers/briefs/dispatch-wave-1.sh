#!/usr/bin/env bash
# Dispatch wave 1 of docs/superpowers/plans/2026-11-20-interface-fixes.md.
#
# Two prerequisites, both currently unmet on this machine:
#   1. A runner authenticated for cezar. `cezar run` defaults to the claude CLI,
#      which answers "Claude Code credentials are unavailable. Authorize it in
#      Settings → Agents → Providers." A prior task in this repo ran on the
#      `opencode` runner, which is installed and logged in — select it per task
#      in the cockpit (http://localhost:4321/p/clockout-export/), or authorize
#      claude and run this script.
#   2. The branch cezar forks from must contain these briefs. `main` is 10
#      commits behind `afk/2026-11-19` as this script was written, so a
#      main-based worktree cannot see docs/superpowers/briefs/. Land the branch
#      (or otherwise make the briefs reachable from the fork base) first.
#
# Each task gets its own worktree and a log under $TMPDIR/cezar-wave1/.
# Nothing merges on its own: review each diff, then merge.
set -uo pipefail
cd "$(dirname "$0")/../.." || { echo "cannot find repo root"; exit 1; }

LOG="${TMPDIR:-/tmp}/cezar-wave1"
mkdir -p "$LOG"

TASKS=(
  "T1|index.html|docs/superpowers/briefs/T1-index.md"
  "T2|subpages/about.html|docs/superpowers/briefs/T2-about.md"
  "T3|subpages/services.html|docs/superpowers/briefs/T3-services.md"
  "T4|subpages/how-it-works.html|docs/superpowers/briefs/T4-how-it-works.md"
  "T5|subpages/blog.html|docs/superpowers/briefs/T5-blog.md"
  "T6|subpages/blog_the-free-look.html|docs/superpowers/briefs/T6-blog-the-free-look.md"
  "T7|subpages/blog_ai-with-a-person-in-charge.html|docs/superpowers/briefs/T7-blog-ai-with-a-person-in-charge.md"
  "T8|subpages/blog_missed-calls-are-a-process-problem.html|docs/superpowers/briefs/T8-blog-missed-calls-are-a-process-problem.md"
  "T9|subpages/contact.html|docs/superpowers/briefs/T9-contact.md"
)

# The briefs must be visible from the commit the worktrees fork from.
missing=0
for entry in "${TASKS[@]}"; do
  IFS='|' read -r id file brief <<<"$entry"
  [ -f "$brief" ] || { echo "missing brief: $brief"; missing=1; }
done
[ "$missing" -eq 0 ] || { echo "aborting: briefs missing from this checkout"; exit 1; }

pids=()
for entry in "${TASKS[@]}"; do
  IFS='|' read -r id file brief <<<"$entry"
  (
    npx --no-install cezar-run run \
      "Read $brief in this worktree and implement it exactly as written. You own $file only; every other file is read-only. Reproduce each finding with the brief's snippets before editing, and strike anything that no longer reproduces. Finish with the brief's 'Done means' checks and one commit. Report the commit SHA and the before/after JSON." \
      --workflow fix-and-verify >"$LOG/$id.log" 2>&1
  ) &
  pids+=("$!")
  echo "dispatched $id ($file) → $LOG/$id.log"
done

echo
echo "${#pids[@]} tasks dispatched in parallel; waiting for all to finish."
fail=0
for pid in "${pids[@]}"; do wait "$pid" || fail=1; done
echo "done. logs: $LOG"
[ "$fail" -eq 0 ] && echo "every task exited 0 — review the diffs, nothing merged itself" || echo "at least one task failed — read its log"
exit "$fail"
