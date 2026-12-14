// Static rebuild of clockout.us. The old export at the repo root is kept as
// reference; Astro's source lives in src/ and builds to dist/.
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel/static';

export default defineConfig({
  site: 'https://clockout.us',
  output: 'static',
  adapter: vercel({
    webAnalytics: {
      enabled: true,
    },
  }),
  build: { format: 'directory' },
  trailingSlash: 'never',
  // Astro defaults to 4321, which is the cezar cockpit. Pin the site so a bare
  // `npm run dev` can never take the cockpit's documented address.
  server: { port: 4400, host: '127.0.0.1' },
  preview: { port: 4400, host: '127.0.0.1' },
});
