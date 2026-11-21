#!/usr/bin/env node
// Identify which app a local URL is serving. The Astro site and other local
// apps can look alike in a browser tab; this makes the answer explicit before
// anyone reports a URL.
const KNOWN = [
  { port: 4400, role: 'Clockout site (site of record)', expect: 'astro' },
  { port: 4321, role: 'other local app (never the site)', expect: 'other' },
];

const args = process.argv.slice(2);
const flag = (name) => {
  const index = args.indexOf(name);
  return index >= 0 ? args[index + 1] : undefined;
};

if (args.includes('--help') || args.includes('-h')) {
  console.log(`Identify the app behind a local URL.

  node scripts/site-status.mjs
      Probe 4400 and 4321 and flag a Clockout page on the wrong port.

  node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro
      Check one URL. --expect accepts astro or other.
`);
  process.exit(0);
}

const url = flag('--url');
const expected = flag('--expect');

if (expected && !['astro', 'other'].includes(expected)) {
  console.error('--expect must be astro or other.');
  process.exit(2);
}
if (expected && !url) {
  console.error('--expect needs --url.');
  process.exit(2);
}

async function inspect(target) {
  try {
    const response = await fetch(target, { signal: AbortSignal.timeout(2500), redirect: 'manual' });
    const html = await response.text();
    const marker = html.match(/<meta\s+name=["']clockout-build["']\s+content=["']([^"']+)["']/i);
    if (marker) return { build: marker[1] };
    if (/\/_astro\//.test(html)) return { build: 'astro-unmarked' };
    if (/<title>[^<]*Clockout/i.test(html)) return { build: 'clockout-unmarked' };
    return { build: 'other' };
  } catch {
    return { build: 'down' };
  }
}

const isClockout = (build) =>
  build === 'astro' || build === 'clockout-unmarked' || build === 'astro-unmarked';

function verdict(build, expect) {
  if (build === 'down') return 'MISMATCH: nothing answered';
  if (expect === 'astro') return build === 'astro' ? 'OK' : `MISMATCH: expected astro, found ${build}`;
  return build === 'other' ? 'OK' : `MISMATCH: expected a non-Clockout app, found ${build}`;
}

if (url) {
  const result = await inspect(url);
  const label = result.build === 'down' ? 'nothing answered' : result.build;
  if (!expected) {
    console.log(`${url} -> ${label}`);
    process.exit(0);
  }
  const state = verdict(result.build, expected);
  console.log(`${url} -> ${label} (expected ${expected}) ${state}`);
  process.exit(state === 'OK' ? 0 : 1);
}

let failed = false;
const rows = [];
for (const entry of KNOWN) {
  const result = await inspect(`http://127.0.0.1:${entry.port}/`);
  let state;
  if (result.build === 'down') {
    state = 'free (not running)';
  } else if (entry.expect === 'other') {
    if (isClockout(result.build)) {
      state = 'COLLISION: Clockout is serving on this port';
      failed = true;
    } else {
      state = 'OK';
    }
  } else if (result.build === 'astro') {
    state = 'OK';
  } else if (result.build === 'astro-unmarked') {
    state = 'MISMATCH: stale build (run npm run build)';
    failed = true;
  } else {
    state = `MISMATCH: serving ${result.build}`;
    failed = true;
  }
  rows.push({ port: entry.port, role: entry.role, build: result.build, state });
}

const width = Math.max(...rows.map((row) => row.role.length));
for (const row of rows) {
  console.log(`${row.port}  ${row.role.padEnd(width)}  ${row.build.padEnd(18)}  ${row.state}`);
}
process.exit(failed ? 1 : 0);
