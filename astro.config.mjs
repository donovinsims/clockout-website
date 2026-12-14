// Static rebuild of clockout.us. The old export at the repo root is kept as
// reference; Astro's source lives in src/ and builds to dist/.
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/static';
import { execFileSync } from 'node:child_process';
import { readdir, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const uploadSourceMaps = process.env.POSTHOG_UPLOAD_SOURCEMAPS === 'true';

export default defineConfig({
  site: 'https://clockout.us',
  output: 'static',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  build: { format: 'directory' },
  vite: { build: { sourcemap: uploadSourceMaps ? 'hidden' : false } },
  integrations: uploadSourceMaps ? [{
    name: 'clockout-posthog-source-maps',
    hooks: {
      'astro:build:done': async ({ dir }) => {
        const assets = new URL('_astro/', dir);
        try {
          const commit = process.env.VERCEL_GIT_COMMIT_SHA;
          if (!commit || !/^[a-f0-9]{40}$/i.test(commit)) throw new Error('PostHog source-map upload requires the Vercel Git commit SHA.');
          execFileSync('hog', [
            'error-tracking', 'process', fileURLToPath(assets), '--kind', 'js',
            '--release-name', 'clockout-website', '--release-version', commit,
          ], { stdio: 'inherit' });
        } finally {
          for (const file of await readdir(assets)) {
            if (file.endsWith('.js.map')) await rm(new URL(file, assets));
          }
        }
      },
    },
  }] : [],
  trailingSlash: 'never',
  // Astro defaults to 4321, which is the cezar cockpit. Pin the site so a bare
  // `npm run dev` can never take the cockpit's documented address.
  server: { port: 4400, host: '127.0.0.1' },
  preview: { port: 4400, host: '127.0.0.1' },
});
