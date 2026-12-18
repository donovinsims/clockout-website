# Clockout website

The independent Astro repository for [clockout.us](https://clockout.us). Edit `src/`, use assets in `public/`, and build to `dist/`. Root legacy HTML and `serve.js` are reference artifacts.

Dec 18, 2026: the 53 vendored marketing skills under `.agents/skills/` were removed from this repository. Boring Marketing Skills is now the first-priority marketing source.

Start with [current state](docs/current-state.md), the [Dec 15–17 handoff](docs/handoff-2026-12-15-to-17.md), the [workspace handoff](docs/workspace-handoff.md) and [agent instructions](AGENTS.md). Use [architecture](docs/architecture.md) to find the relevant code and verification commands. [ClockoutHQ](https://github.com/donovinsims/clockouthq) owns business and operational policy.

```bash
npm ci
npm test
npm run check
VERCEL_ENV=production npm run build
npm run preview
node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
```

A build, browser check and Vercel release each establish different evidence. Use Node 24.24.0 to match [CI](.github/workflows/site-checks.yml). See [current state](docs/current-state.md) and the [operations runbook](docs/operations.md) for verified results and remaining checks. A branch push can trigger a preview. Main can trigger a production build.
