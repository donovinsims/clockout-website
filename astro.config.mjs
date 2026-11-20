// Static rebuild of clockout.us. The old export at the repo root is kept as
// reference; Astro's source lives in src/ and builds to dist/.
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://clockout.us',
  output: 'static',
  build: { format: 'directory' },
  trailingSlash: 'never',
});
