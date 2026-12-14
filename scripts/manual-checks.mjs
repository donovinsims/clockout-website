#!/usr/bin/env node
/**
 * Functional journey checks for the Clockout release candidate.
 *
 * Runs in one browser tab on purpose: the chat preview host authenticates the
 * tab with its own cookie, so a fresh context would receive the host's 403
 * page instead of the site.
 *
 * Usage:
 *   node scripts/manual-checks.mjs --base http://127.0.0.1:4400 \
 *     --out docs/release/evidence/journeys.json
 *
 * Requirements: production-equivalent build (VERCEL_ENV=production) and a
 * local Playwright install. See scripts/release-audit.mjs.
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
const BASE = arg('base', 'http://127.0.0.1:4400').replace(/\/+$/, '');
const OUT = arg('out', 'docs/release/evidence/journeys.json');

const LISTING = 'https://whop.com/clockout-59ae/clockout-local-business-owners-10';
const ALLOWED_UTM = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term']);
const results = [];
const notes = [];
const record = (name, ok, detail = '') => {
  results.push({ name, ok: Boolean(ok), detail: String(detail).slice(0, 200) });
  console.log(`${ok ? 'ok  ' : 'FAIL'}  ${name}${detail ? ` — ${detail}` : ''}`);
};
const attempt = async (name, fn) => {
  try {
    await fn();
  } catch (err) {
    record(`${name} (error)`, false, String(err).slice(0, 180));
  }
};

const browser = await chromium.launch({ args: ['--no-sandbox', '--disable-dev-shm-usage'] });
try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  let analyticsRequests = 0;
  page.on('request', (r) => { if (/posthog/.test(r.url())) analyticsRequests += 1; });

  await attempt('header', async () => {
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
    const nav = await page.locator('header nav a').allTextContents();
    record('header shows commercial navigation', ['Services', 'Pricing', 'How it works', 'About'].every((t) => nav.some((n) => n.trim().includes(t))), nav.map((n) => n.trim()).join(' | '));
    record('header keeps the Free Business Audit call to action', (await page.locator('header a', { hasText: /free business audit/i }).count()) > 0);
    const trigger = page.locator('.tsl-dd button[data-item]').first();
    await trigger.hover();
    await page.waitForTimeout(500);
    const open = await page.locator('[data-dd-drop]').evaluate((d) => d.classList.contains('is-open'));
    const links = await page.locator('.tsl-dd_panel.is-on a').evaluateAll((as) => as.filter((a) => a.getBoundingClientRect().width > 0).map((a) => a.getAttribute('href')));
    record('Resources dropdown opens on hover with its links', open && links.includes('/community') && links.includes('/blog'), links.join(','));
    await page.keyboard.press('Escape');
    await page.waitForTimeout(200);
    record('Escape closes the dropdown', !(await page.locator('[data-dd-drop]').evaluate((d) => d.classList.contains('is-open'))));
    const skip = page.locator('a[href="#main"]').first();
    await skip.focus();
    const box = await skip.boundingBox();
    record('skip link becomes visible on focus', Boolean(box && box.height > 0), JSON.stringify(box));
  });

  await attempt('mobile navigation', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
    const toggle = page.locator('.tsl-nav_toggle').first();
    await toggle.click();
    await page.waitForTimeout(350);
    const links = await page.locator('#tslNavPanel a:visible').count();
    record('mobile menu opens with links', (await toggle.getAttribute('aria-expanded')) === 'true' && links >= 4, `links=${links}`);
    await page.keyboard.press('Escape');
    await page.waitForTimeout(300);
    record('Escape closes the mobile menu', (await toggle.getAttribute('aria-expanded')) !== 'true');
    record('home has no horizontal overflow at 390', (await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)) <= 0);
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  await attempt('pricing', async () => {
    await page.goto(`${BASE}/pricing/`, { waitUntil: 'domcontentloaded' });
    const text = await page.locator('body').innerText();
    // Exact prices belong to scripts/check-catalog.mjs; this checks the terms.
    record('pricing keeps the optional care plans', /care plan/i.test(text));
    record('pricing keeps the one-hour free audit', /free business audit/i.test(text) && /(one hour|1 hour|about an hour|~1 hour)/i.test(text));
    record('pricing links to the inquiry form', (await page.locator('a[href*="/contact"]').count()) > 0);
  });

  await attempt('tally', async () => {
    await page.goto(`${BASE}/contact/?service=web-five&originPage=/pricing`, { waitUntil: 'domcontentloaded' });
    await page.waitForSelector('iframe[src*="tally.so"]', { timeout: 15000 });
    const src = await page.locator('iframe[src*="tally.so"]').first().getAttribute('src');
    const params = new URLSearchParams(src.split('?')[1] ?? '');
    record('contact renders the Tally embed', Boolean(src), src.slice(0, 110));
    record('Tally embed carries the selected service', params.get('service') === 'web-five', params.get('service'));
    record('Tally embed carries the source page', params.get('originPage') === '/pricing', params.get('originPage'));
  });

  await attempt('community', async () => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE}/community/`, { waitUntil: 'domcontentloaded' });
    const hrefs = await page.locator('a[href*="whop.com"]').evaluateAll((as) => as.map((a) => a.href));
    record('every join link targets the free Whop listing', hrefs.length > 0 && hrefs.every((h) => { const u = new URL(h); return u.origin + u.pathname === LISTING; }), `${hrefs.length} links`);
    const extra = hrefs.flatMap((h) => [...new URL(h).searchParams.keys()]).filter((k) => !ALLOWED_UTM.has(k));
    record('join links add no unapproved parameters', extra.length === 0, [...new Set(extra)].join(',') || 'none');
    const details = await page.locator('details').count();
    if (details) {
      const first = page.locator('details').first();
      await first.locator('summary').click();
      record('community FAQ opens as a native disclosure', await first.evaluate((d) => d.open));
    } else {
      record('community FAQ opens as a native disclosure', false, 'no details element');
    }
    await page.evaluate(() => window.scrollTo(0, 2200));
    await page.waitForTimeout(900);
    const mid = await page.locator('[data-community-sticky]').evaluate((el) => ({ hidden: el.hasAttribute('hidden'), h: Math.round(el.getBoundingClientRect().height) }));
    record('sticky join appears mid-page on mobile', mid.hidden === false && mid.h > 0, JSON.stringify(mid));
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(600);
    record('sticky join stays hidden at the hero', await page.locator('[data-community-sticky]').evaluate((el) => el.hasAttribute('hidden')));
    await page.setViewportSize({ width: 1440, height: 900 });
  });

  await attempt('reduced motion', async () => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(`${BASE}/community/`, { waitUntil: 'domcontentloaded' });
    const animated = await page.evaluate(() => {
      let n = 0;
      for (const el of document.querySelectorAll('*')) {
        const cs = getComputedStyle(el);
        if (cs.animationName !== 'none' && parseFloat(cs.animationDuration) > 0.01) n += 1;
      }
      return n;
    });
    record('reduced motion stops animations', animated === 0, `animated=${animated}`);
    await page.emulateMedia({ reducedMotion: 'no-preference' });
  });

  await attempt('discovery', async () => {
    const xml = await (await page.request.get(`${BASE}/sitemap.xml`)).text();
    record('community appears in the production sitemap', xml.includes('/community'));
    const rss = await (await page.request.get(`${BASE}/rss.xml`)).text();
    record('RSS lists the 18 articles', (rss.match(/<item>/g) || []).length === 18, `${(rss.match(/<item>/g) || []).length} items`);
    await page.goto(`${BASE}/community/`, { waitUntil: 'domcontentloaded' });
    const robots = await page.locator('meta[name="robots"]').getAttribute('content').catch(() => null);
    record('community is indexable in the production build', !/noindex/i.test(String(robots)), `robots=${robots ?? 'none'}`);
  });

  // Consent only runs where the site allows analytics: clockout.us or an
  // explicit local test build served on localhost.
  const host = new URL(BASE).hostname;
  if (host === 'clockout.us' || host === 'localhost' || host === '127.0.0.1') {
    await attempt('consent', async () => {
      await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
      await page.evaluate(() => localStorage.clear());
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1500);
      const start = analyticsRequests;
      record('banner appears before any choice', await page.locator('[data-privacy-decline]').first().isVisible());
      record('no analytics request before consent', analyticsRequests === start, `${analyticsRequests - start} new`);
      await page.locator('[data-privacy-decline]').first().click();
      await page.waitForTimeout(1200);
      record('decline sends no request', analyticsRequests === start, `${analyticsRequests - start} new`);
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1200);
      record('decline persists after reload', analyticsRequests === start, `${analyticsRequests - start} new`);
      await page.locator('footer [data-privacy-open]').first().click();
      await page.waitForTimeout(400);
      await page.locator('[data-privacy-allow]').first().click();
      await page.waitForTimeout(2200);
      record('allow starts the analytics client', analyticsRequests > start, `${analyticsRequests - start} new`);
      await page.locator('footer [data-privacy-open]').first().click();
      await page.waitForTimeout(400);
      await page.locator('[data-privacy-decline]').first().click();
      await page.waitForTimeout(900);
      const before = analyticsRequests;
      await page.reload({ waitUntil: 'domcontentloaded' });
      await page.waitForTimeout(1800);
      record('withdrawal stops analytics after reload', analyticsRequests === before, `before=${before} after=${analyticsRequests}`);
    });
  } else {
    notes.push({
      name: 'analytics consent',
      reason: `Skipped: ${host} is neither clockout.us nor localhost, and src/scripts/posthog-site.ts only starts on those hosts. Run the site on http://localhost:4400, or check the production domain after deployment.`,
    });
    console.log('skip  analytics consent — host is not clockout.us or localhost');
  }

  await fs.mkdir(path.dirname(OUT), { recursive: true });
  const failed = results.filter((r) => !r.ok);
  await fs.writeFile(OUT, JSON.stringify({ base: BASE, generatedAt: new Date().toISOString(), passed: results.length - failed.length, total: results.length, results, skipped: notes }, null, 2));
  console.log(`\n${results.length - failed.length}/${results.length} journey checks passed`);
  if (failed.length) process.exitCode = 1;
} finally {
  await browser.close();
}
