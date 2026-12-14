#!/usr/bin/env node
/**
 * Release audit harness for the integrated Clockout release candidate.
 *
 * Modes:
 *   render  - route x viewport checks, console/network errors, screenshots
 *   perf    - three cold runs on desktop and throttled mobile
 *   all     - render + perf
 *
 * Usage:
 *   node scripts/release-audit.mjs --base http://127.0.0.1:4400 \
 *     --out docs/release/evidence --shots docs/release/evidence/screenshots
 *
 * Playwright is a local review tool, not a project dependency. Install it
 * outside the lockfile before use: `npm install --no-save playwright &&
 * npx playwright install chromium`. Build with VERCEL_ENV=production so
 * /community is indexable and listed in the sitemap, matching deployment.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import process from 'node:process';
import { chromium } from 'playwright';

const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};

const MODE = arg('mode', 'all');
const BASE = arg('base', 'http://127.0.0.1:4400').replace(/\/+$/, '');
const OUT = arg('out', 'docs/release/evidence');
const SHOTS = arg('shots', '');
const DIST = arg('dist', 'dist');

const WIDTHS = [
  { width: 320, height: 900, label: '320' },
  { width: 390, height: 844, label: '390' },
  { width: 768, height: 1024, label: '768' },
  { width: 1024, height: 768, label: '1024' },
  { width: 1440, height: 900, label: '1440' },
];
const CORE = new Set(['/', '/services', '/pricing', '/contact', '/community', '/how-it-works', '/about']);
const SLOW_4G = { latency: 150, downloadThroughput: (1.6 * 1024 * 1024) / 8, uploadThroughput: (750 * 1024) / 8 };

const slug = (route) => (route === '/' ? 'home' : route.replace(/^\/+/, '').replace(/\/+/g, '-').replace(/\.html$/, ''));

async function htmlRoutes() {
  const out = [];
  const walk = async (dir) => {
    for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) await walk(full);
      else if (entry.name.endsWith('.html')) {
        const rel = `/${path.relative(DIST, full).split(path.sep).join('/')}`;
        out.push(rel.replace(/\/index\.html$/, '').replace(/\.html$/, '') || '/');
      }
    }
  };
  await walk(DIST);
  return [...new Set(out)].sort();
}

const CHECK_SCRIPT = `(() => {
  const vw = document.documentElement.clientWidth;
  const visible = (el) => {
    const cs = getComputedStyle(el);
    if (cs.display === 'none' || cs.visibility === 'hidden' || Number(cs.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  };
  const clipped = (el) => {
    for (let p = el.parentElement; p; p = p.parentElement) {
      const cs = getComputedStyle(p);
      if (['hidden', 'clip', 'scroll', 'auto'].includes(cs.overflowX)) return true;
    }
    return false;
  };
  const nameOf = (el) => (el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || el.getAttribute('title') || el.textContent || '').trim();
  const overflowing = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!visible(el) || el.classList.contains('skip') || el.closest('[aria-hidden="true"]')) continue;
    const r = el.getBoundingClientRect();
    if ((r.left < -2 || r.right > vw + 2) && !clipped(el)) {
      overflowing.push({ tag: el.tagName.toLowerCase(), cls: String(el.className || '').slice(0, 80), left: Math.round(r.left), right: Math.round(r.right) });
    }
  }
  const brokenImages = [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).map((i) => i.currentSrc || i.src);
  const emptyLinks = [...document.querySelectorAll('a')].filter((a) => {
    const href = a.getAttribute('href');
    return visible(a) && (!href || href === '#') && !a.hasAttribute('data-privacy-open');
  }).map((a) => nameOf(a).slice(0, 60));
  const unnamedControls = [...document.querySelectorAll('a, button, summary, input, select, textarea')].filter((el) => {
    if (!visible(el) || el.matches('input[type="hidden"]')) return false;
    if (el.matches('input')) {
      const id = el.id;
      return !(el.getAttribute('aria-label') || el.getAttribute('aria-labelledby') || (id && document.querySelector('label[for="' + CSS.escape(id) + '"]')));
    }
    return !nameOf(el);
  }).map((el) => el.tagName.toLowerCase() + '.' + String(el.className || '').slice(0, 40));
  const ids = [...document.querySelectorAll('[id]')].map((el) => el.id);
  const duplicateIds = [...new Set(ids.filter((id, i) => ids.indexOf(id) !== i))];
  const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(visible);
  const headingSkips = [];
  let prev = 0;
  for (const h of headings) {
    const level = Number(h.tagName[1]);
    if (prev && level > prev + 1) headingSkips.push({ from: 'h' + prev, to: h.tagName.toLowerCase(), text: h.textContent.trim().slice(0, 60) });
    prev = level;
  }
  const h1s = headings.filter((h) => h.tagName === 'H1').map((h) => h.textContent.trim().slice(0, 90));
  const smallTargets = [...document.querySelectorAll('a, button, summary, input, select, textarea')].filter((el) => {
    if (!visible(el) || el.matches('input[type="hidden"]')) return false;
    if (el.tagName === 'A' && getComputedStyle(el).display === 'inline') return false;
    const r = el.getBoundingClientRect();
    return r.width < 24 || r.height < 24;
  }).map((el) => ({ tag: el.tagName.toLowerCase(), name: nameOf(el).slice(0, 40), w: Math.round(el.getBoundingClientRect().width), h: Math.round(el.getBoundingClientRect().height) }));
  return {
    title: document.title,
    h1: h1s,
    h1Count: h1s.length,
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: vw,
    scrollHeight: document.documentElement.scrollHeight,
    overflow: overflowing.slice(0, 15),
    brokenImages,
    emptyLinks,
    unnamedControls,
    duplicateIds,
    headingSkips,
    smallTargets,
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    robots: document.querySelector('meta[name="robots"]')?.content ?? null,
  };
})()`;

async function runRender(browser, routes) {
  const results = [];
  const jobs = routes.flatMap(route => WIDTHS.map(vp => ({route, vp})));
  const concurrency = Math.min(8, Math.max(1, Number(arg('concurrency', '1')) || 1));
  async function worker() {
    for (;;) {
      const job = jobs.shift();
      if (!job) return;
      const { route, vp } = job;
      const context = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: 1, isMobile: vp.width < 600 });
      const page = await context.newPage();
      if (arg('local-fixtures', '') === 'true') {
        await context.route(/tally\.so|posthog\.com|\/_vercel\/insights\//, route => route.fulfill({status:200, body:''}));
      }
      const consoleErrors = [];
      const failedRequests = [];
      page.on('console', (m) => {
        if (m.type() === 'error' && !m.text().startsWith('Failed to load resource:')) consoleErrors.push(m.text().slice(0, 200));
      });
      page.on('response', r => {
        if (r.status() >= 400 && !(route === '/404' && r.request().isNavigationRequest() && r.status() === 404)) {
          failedRequests.push(`${r.status()} ${r.url().replace(BASE, '')}`.slice(0, 200));
        }
      });
      page.on('pageerror', (e) => consoleErrors.push(String(e).slice(0, 200)));
      page.on('requestfailed', (r) => failedRequests.push(`${r.url().replace(BASE, '')} ${r.failure()?.errorText ?? ''}`.slice(0, 200)));
      let checks;
      try {
        const res = await page.goto(BASE + (route === '/404' ? '/clockout-release-intentional-missing-route' : route), { waitUntil: 'domcontentloaded', timeout: 20000 });
        if (route === '/404' && res?.status() !== 404) failedRequests.push(`expected document 404, got ${res?.status()}`);
        await page.waitForTimeout(300);
        // Force lazy images to fetch for this asset audit without changing production markup.
        await page.evaluate(async () => {
          await document.fonts.ready;
          const images = [...document.images];
          for (const image of images) image.loading = 'eager';
          await Promise.race([Promise.allSettled(images.map(image => image.decode())), new Promise(resolve => setTimeout(resolve, 3000))]);
        });
        checks = await page.evaluate(CHECK_SCRIPT);
      } catch (err) {
        checks = { error: String(err).slice(0, 300) };
      }
      let shot = '';
      if (SHOTS && CORE.has(route) && (vp.label === '390' || vp.label === '1440')) {
        shot = path.join(SHOTS, `${slug(route)}-${vp.label}.jpg`);
        await fs.mkdir(path.dirname(shot), { recursive: true });
        await page.screenshot({ path: shot, fullPage: true, type: 'jpeg', quality: 74 });
      }
      results.push({ route, viewport: vp.label, ...checks, consoleErrors: consoleErrors.slice(0, 6), failedRequests: failedRequests.slice(0, 6), screenshot: shot });
      await context.close();
    }
  }
  await Promise.all(Array.from({length:concurrency}, worker));
  return results.sort((a,b) => a.route.localeCompare(b.route) || Number(a.viewport) - Number(b.viewport));
}

const PERF_INIT = () => {
  window.__perf = { lcp: 0, cls: 0, fcp: 0, ttfb: 0 };
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__perf.lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
    new PerformanceObserver((l) => { for (const e of l.getEntries()) if (e.name === 'first-contentful-paint') window.__perf.fcp = Math.round(e.startTime); }).observe({ type: 'paint', buffered: true });
    const nav = performance.getEntriesByType('navigation')[0];
    if (nav) window.__perf.ttfb = Math.round(nav.responseStart);
  } catch {}
};

async function runPerf(browser, routes) {
  const profiles = [
    { label: 'desktop', viewport: { width: 1440, height: 900 }, throttle: false },
    { label: 'mobile-slow4g', viewport: { width: 390, height: 844 }, throttle: true },
  ];
  const runs = [];
  for (const route of routes) {
    for (const profile of profiles) {
      for (let i = 1; i <= 3; i++) {
        const context = await browser.newContext({ viewport: profile.viewport, deviceScaleFactor: 1, isMobile: profile.label !== 'desktop' });
        const page = await context.newPage();
        await page.addInitScript(PERF_INIT);
        if (profile.throttle) {
          const cdp = await context.newCDPSession(page);
          await cdp.send('Network.emulateNetworkConditions', { offline: false, ...SLOW_4G });
          await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
        }
        await page.goto(BASE + (route === '/' ? '/' : route + '/'), { waitUntil: 'load', timeout: 45000 });
        await page.waitForTimeout(2500);
        const perf = await page.evaluate(() => window.__perf);
        runs.push({ route, profile: profile.label, run: i, lcpMs: perf.lcp, fcpMs: perf.fcp, ttfbMs: perf.ttfb, cls: Number(perf.cls.toFixed(4)) });
        await context.close();
      }
    }
  }
  return runs;
}

const browser = await chromium.launch({ ...(process.env.CLOCKOUT_CHROME_CHANNEL ? { channel: process.env.CLOCKOUT_CHROME_CHANNEL } : {}), args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  const routes = await htmlRoutes();
  await fs.mkdir(OUT, { recursive: true });

  if (MODE === 'render' || MODE === 'all') {
    const render = await runRender(browser, routes);
    await fs.writeFile(path.join(OUT, 'render.json'), JSON.stringify(render, null, 2));
    const critical = render.filter((r) => r.error || (r.overflow?.length ?? 0) > 0 || (r.brokenImages?.length ?? 0) > 0 || (r.h1Count ?? 1) !== 1 || (r.duplicateIds?.length ?? 0) > 0 || (r.consoleErrors?.length ?? 0) > 0 || (r.failedRequests?.length ?? 0) > 0);
    console.log(`render: ${render.length} page/viewport checks, ${critical.length} with findings`);
    for (const c of critical.slice(0, 25)) console.log(`  ${c.route} @${c.viewport}: ${JSON.stringify({ error: c.error, overflow: c.overflow?.slice(0, 3), broken: c.brokenImages?.slice(0, 3), h1: c.h1Count, dup: c.duplicateIds, console: c.consoleErrors?.slice(0, 2), failed: c.failedRequests?.slice(0, 2) })}`);
    const widths = [...new Set(render.map((r) => r.viewport))];
    const overflowFree = render.filter((r) => (r.overflow?.length ?? 0) === 0).length;
    console.log(`  widths: ${widths.join(', ')}; overflow-free checks: ${overflowFree}/${render.length}; screenshots: ${render.filter((r) => r.screenshot).length}`);
    if (critical.length) process.exitCode = 1;
  }

  if (MODE === 'perf' || MODE === 'all') {
    const perf = await runPerf(browser, ['/', '/pricing', '/contact', '/blog/small-business-workflow-audit']);
    await fs.writeFile(path.join(OUT, 'performance.json'), JSON.stringify(perf, null, 2));
    const summary = {};
    for (const r of perf) {
      const key = `${r.route} ${r.profile}`;
      summary[key] ??= { lcp: [], cls: [], fcp: [], ttfb: [] };
      summary[key].lcp.push(r.lcpMs);
      summary[key].cls.push(r.cls);
      summary[key].fcp.push(r.fcpMs);
      summary[key].ttfb.push(r.ttfbMs);
    }
    for (const [key, s] of Object.entries(summary)) {
      const med = (a) => [...a].sort((x, y) => x - y)[Math.floor(a.length / 2)];
      console.log(`  ${key}: LCP median ${med(s.lcp)} ms (${s.lcp.join('/')}), CLS median ${med(s.cls)}, FCP median ${med(s.fcp)} ms, TTFB median ${med(s.ttfb)} ms`);
    }
  }
} finally {
  await browser.close();
}
