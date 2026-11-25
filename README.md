# Clockout website

**Start here:** [workspace handoff](docs/workspace-handoff.md),
[current website state](docs/current-state.md), and [agent instructions](AGENTS.md).

This is the independent website repository for [clockout.us](https://clockout.us).
The site is Astro: edit `src/`, use assets in `public/`, and build to `dist/`.
Root legacy HTML and `serve.js` are reference-only. The owner-machine active clone
is `~/clockout-website`, outside the separate ClockoutHQ business/sales workspace.

```bash
npm ci
npm run build
npm run preview
```

The documented Astro preview port is 4400. Confirm the served artifact with
`node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro`.
A successful build does not establish full QA; see the handoff's current gate issue.

This documentation records completed local reorganization and distinguishes local
SEO tools from files available in a fresh clone. Main pushes can deploy through
Vercel, including documentation-only changes; inspection is not release approval.
