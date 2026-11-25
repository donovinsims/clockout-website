# Website and HQ workspace handoff

Verified 2026-11-25 (America/Chicago). This record explains local topology and the
recent migration; `docs/current-state.md` owns website release/UI status.

**For returning Codex/AI agents:** read [Current Astro and v7 operating context](CODEX-OPERATING-CONTEXT.md) after this handoff. It identifies the source of public offers, the live-site code paths, QA and Tally limitations, stale documentation, and required review gates.


## Current layout

| Location on the owner's Mac | Role |
|---|---|
| `~/clockout-website` | The active Astro website checkout, separate Git repository |
| `~/ClockoutHQ` | Business knowledge, sales, operations and shared SEO tools |
| `~/seo-skills` | SEO development workspace and exported workflow packages |

The website belongs to [donovinsims/clockout-website](https://github.com/donovinsims/clockout-website).
HQ belongs to [donovinsims/clockouthq](https://github.com/donovinsims/clockouthq).
A folder nested inside HQ was still an independent Git repository. Moving it out
changed local organization, not repository ownership or the live domain.
These are owner-machine locations, not required paths for a fresh/cloud clone.

## Timeline: what changed and why

1. The website originally used static HTML. A later Framer export was also retained
   as reference material. These historical artifacts must not be mistaken for the
   current website source.
2. The production website was rebuilt in Astro. Its source is `src/`, assets are
   in `public/`, and the build emits `dist/`. The root export and `serve.js` are
   reference-only, even when their files still exist.
3. Two local checkouts became out of sync: the old static checkout inside HQ and
   the older Astro checkout at `~/clockout-export`. They pointed to the same
   website GitHub repository but had different commits and uncommitted work.
4. The HQ website checkout was synchronized to GitHub's merged Astro `main`,
   including [PR #16](https://github.com/donovinsims/clockout-website/pull/16),
   commit `c0abd2c0d0bce3a91d4950a9f6fa552b5f83040b`. This brought the approved
   v7 catalog and the AI Assessment/AI Concierge pages into that local checkout.
5. `~/clockout-export` was renamed to `~/clockout-website`. **That rename alone
   did not synchronize its code.** It temporarily left the older checkout at
   the preferred outside path while the synchronized one was still inside HQ.
6. On 2026-11-25, consolidation archived the older outside Astro checkout and an
   additional independent nested static checkout. The synchronized checkout moved
   from `~/ClockoutHQ/clockout-website` to `~/clockout-website`. No compatibility
   symlink remains inside HQ. Git history, branches, stashes, working changes and
   existing worktrees were preserved; affected worktree links were repaired.
7. Active SEO pointers were updated to the new website location. Earlier pilot
   changes were preserved as history rather than reapplied over current source.

The reason: one clear active website location, distinct business and website
release workflows, preserved recovery material, and fewer stale paths for agents.

## SEO: installed locally versus published here

The owner-machine shared runtime is `~/ClockoutHQ/SEO/searchos-skills`, currently
SearchOS **1.1.1**. The active version/fingerprint is recorded in the private
project manifest; do not infer it from an old report or package name.

The Clockout-specific entrypoint is
`~/ClockoutHQ/SEO/workflows/clockout-seo/SKILL.md`; the reusable client entrypoint
is `~/ClockoutHQ/SEO/workflows/client-seo-implementation/SKILL.md`.
Active Clockout context and evidence live outside Git at
`~/.local/share/clockout-toolkit/seo/clockout-us`. Its sourceWorkspace selects
`~/clockout-website`. Keep one primary and at most two supporting skills active.

The initial 1.1.0 upgrade added project checkpoints, evidence validation, corrected
adapter availability and origin-isolated crawling. The subsequent 1.1.1 work added
readiness/runtime identity checks. The existing local specialists and the website's
53 tracked marketing skills were retained, not wholesale replaced.

**This documentation change does not publish those local runtime or registry
changes.** A clone may contain an older bundled SearchOS version and may lack
owner-machine entrypoints/private context. Inspect what is actually present.
If a required tool, binding or dataset is absent, report it as unavailable and ask
for the operator-supplied standalone workflow or the necessary verified context.
Do not follow an old registry path blindly or invent analytics from crawl results.

Exported workflow snapshots live under `~/seo-skills/packages`; use the package's
manifest and entry skill, not an assumed versioned subfolder. Historical packages
and evidence are not the active website or automatic installation instructions.

## Verification and boundaries

At consolidation, the active website retained commit `c0abd2c` on local branch
`codex/source-sync-2026-11-24`. The Astro build passed with **29 generated pages**;
existing worktrees resolved correctly; the SEO pointer changed without resetting
its ledger or SearchOS pin. Older working changes and clean nested static history
were retained in private recovery storage.

Full website QA is **not** established by these checks. The local run of
`.ai/cezar/verify-site.sh` failed with an unmatched-quote shell error; browser parity
remains a separate unverified dependency. No code fix for that issue is included
in this documentation change. Earlier PR test claims and later local results are
separate dated observations, not interchangeable proof.

The domain `https://clockout.us` remains on Vercel project `clockout-framer-export`.
The project name is historical: it serves Astro. Production was observed READY at
`dpl_6VefZYt2JRsU62KRUNNqT5SLMEZ9` on 2026-11-25, unchanged by consolidation.
This records deployment identity, not a new end-to-end review of production.
The stale local link to a different Vercel project was quarantined earlier.

Consolidation performed no push, merge, deployment, domain/account change or website
content change. Publishing this documentation branch is a later, separate action;
merging website docs to `main` may trigger a normal Vercel production rebuild.
Do not merge or deploy merely to inspect or resume the workspace.

## Recovery and historical paths

Verified snapshots and both older checkouts are under owner-private
`~/.local/share/clockout-recovery/`. The consolidation recovery directory contains
inventories, hashes, move records and verification results. Obtain the exact
recovery location from the operator; it is not a public/shared checkout.
Do not copy recovery archives, credentials, client evidence or inquiry records
into either repository, regardless of GitHub visibility.

Old paths in dated research, plans, screenshots and evidence are historical
provenance. They are not instructions to restore those paths, edit the legacy
HTML, reapply an old SEO patch, or switch the active project back to an archive.
Retain historical documents; repair current entrypoints instead of rewriting history.

## Returning-agent checklist

1. Read this handoff and the relevant repository's `AGENTS.md` and current-state
   record. Do not assume the workspace still has last week's layout.
2. Confirm the actual clone path, Git remote, branch, commit and working changes.
   Local branch names and recorded commits are dated observations, not permanent defaults.
3. For website edits use Astro `src/`. For business context use HQ's authoritative
   records. Verify current offers rather than importing old pricing from a checkpoint.
4. For SEO load the selected project and installed runtime only where available.
   Keep observed local implementation, production release and measured SEO outcomes distinct.
5. Preserve unrelated work and private data. Stop before a release, external action
   or scope change without the applicable authorization.
