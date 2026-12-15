#!/usr/bin/env node
// Browser-level acceptance of the real SDK with a mock ingestion endpoint.
// Pass four local production-mode builds: diagnostics-enabled explicit local test,
// local test disabled, no SDK token, and diagnostics-enabled on a preview-like hostname.
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { gunzipSync } from 'node:zlib';
import { chromium } from 'playwright';

const [consent, noLocal, empty, preview, out] = process.argv.slice(2);
assert.ok(consent && noLocal && empty && preview && out, 'usage: consent-release-check <consent> <no-local-test> <no-token> <preview-alias> <evidence.json>');
const localhost = new Set([new URL(consent).origin, new URL(noLocal).origin, new URL(empty).origin, new URL(preview).origin]);
for (const origin of localhost) assert.match(origin, /^http:\/\/(?:localhost|127\.0\.0\.[12]):\d+$/);
const browser = await chromium.launch({
  channel: 'chrome',
  args: ['--no-proxy-server', '--disable-background-networking'],
});
const checks = [];
const markers = { public: 'CLOCKOUT_PUBLIC_REPLAY_PROBE', blocked: 'CLOCKOUT_BLOCKED_FORM_PROBE', input: 'CLOCKOUT_MASKED_INPUT_PROBE' };
function searchReplay(value) {
  if (typeof value === 'string') {
    if (value.charCodeAt(0) === 31 && value.charCodeAt(1) === 139) {
      try { return searchReplay(gunzipSync(Buffer.from(value, 'latin1')).toString()); } catch {}
    }
    if (value.startsWith('{') || value.startsWith('[')) {
      try { return searchReplay(JSON.parse(value)); } catch {}
    }
    return Object.keys(markers).filter(k => value.includes(markers[k]));
  }
  return value && typeof value === 'object' ? Object.values(value).flatMap(searchReplay) : [];
}
const test = async (name, fn) => {
  try { const details = await fn(); checks.push({ name, passed: true, details: details ?? null }); console.log('PASS', name); }
  catch (error) { checks.push({ name, passed: false, details: String(error.message).slice(0, 500) }); console.log('FAIL', name, error.message); }
};
const pref = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('clockout-privacy-v1')));
const ids = (page) => page.evaluate(() => ({
  storage: Object.keys(localStorage).filter(k => /ph_|posthog|phc_/i.test(k)),
  cookies: document.cookie.split(';').map(c => c.trim().split('=')[0]).filter(k => /ph_|posthog|phc_/i.test(k)),
}));
const settle = (ms = 400) => new Promise(r => setTimeout(r, ms));
async function until(predicate, label, ms = 9000) {
  const start = Date.now();
  while (Date.now() - start < ms) {
    if (await predicate()) return;
    await settle(100);
  }
  throw new Error('Timed out: ' + label);
}
function payloads(request) {
  const body = request.postDataBuffer();
  if (!body) return [];
  const sources = [body.toString()];
  if (new URL(request.url()).searchParams.get('compression') === 'base64') sources.push(Buffer.from(sources[0], 'base64').toString());
  try { sources.push(gunzipSync(body).toString()); } catch {}
  const form = new URLSearchParams(sources[0]).get('data');
  if (form) sources.push(form, Buffer.from(form, 'base64').toString());
  for (const source of sources) {
    try {
      const value = JSON.parse(source);
      return Array.isArray(value) ? value : value.batch ?? [value];
    } catch {}
  }
  return [];
}
async function fixture(width = 390, replay = false) {
  const ctx = await browser.newContext({ viewport: { width, height: 844 }, serviceWorkers: 'block' });
  const trace = [];
  await ctx.route('**/*', async route => {
    const request = route.request();
    const url = new URL(request.url());
    if (url.hostname === '127.0.0.2' && url.origin === new URL(preview).origin) {      url.hostname = '127.0.0.1';      return route.fulfill({ response: await route.fetch({ url: url.href }) });    }    if (url.pathname.startsWith('/_vercel/insights/')) return route.fulfill({ status: 204, body: '' });
    if (localhost.has(url.origin)) return route.continue();
    if (url.hostname.endsWith('.posthog.com')) {
      for (const value of payloads(request)) {
        if (replay && value.event === '$snapshot') trace.push({ type: 'replay-probe', matched: [...new Set(searchReplay(value.properties?.$snapshot_data))] });
        if (value.event) trace.push({ type: 'event', name: value.event, offer: value.properties?.offer, placement: value.properties?.placement, path: value.properties?.$pathname, area: value.properties?.area });
      }
      trace.push({ type: 'mock-request', path: url.pathname });
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': '*' };
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
      if (replay && request.resourceType() === 'script' && /^\/static\/(?:[0-9.]+\/)?(lazy-recorder|recorder-v2|recorder)\.js$/.test(url.pathname)) {
        return route.fulfill({ status: 200, contentType: 'application/javascript', path: new URL('../node_modules/posthog-js/dist/' + url.pathname.split('/').pop(), import.meta.url).pathname, headers });
      }
      if (replay && url.pathname.endsWith('/config')) {
        return route.fulfill({ status: 200, json: { hasFeatureFlags: false, autocapture_opt_out: true, sessionRecording: { sampleRate: '1', minimumDurationMilliseconds: 0, endpoint:'/s/' } }, headers });
      }
      if (request.resourceType() === 'script') return route.fulfill({ status: 200, contentType: 'application/javascript', body: '', headers });
      return route.fulfill({ status: 200, json: { status: 1, featureFlags: {}, featureFlagPayloads: {}, supportedCompression: [], config: {} }, headers });
    }
    if (url.hostname === 'whop-kit-bridge.emaildonovin.workers.dev' && url.pathname === '/subscribe') {
      const headers = { 'access-control-allow-origin': '*', 'access-control-allow-methods': 'POST, OPTIONS', 'access-control-allow-headers': 'content-type' };
      if (request.method() === 'OPTIONS') return route.fulfill({ status: 204, headers });
      trace.push({ type: 'newsletter-fixture', method: request.method() });
      return route.fulfill({ status: 200, json: { ok: true, status: 'confirmation_requested' }, headers });
    }
    if (url.hostname === 'tally.so') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Local Tally fixture</title>' });
    if (url.hostname === 'whop.com') return route.fulfill({ contentType: 'text/html', body: '<!doctype html><title>Local Whop fixture</title>' });
    return route.abort();
  });
  const page = await ctx.newPage();
  page.setDefaultTimeout(6000);
  const events = (name) => trace.filter(x => x.type === 'event' && x.name === name);
  return { ctx, page, trace, events };
}
const nav = async (page, base, route = '/') => {
  const response = await page.goto(base + route, { waitUntil: 'load' });
  assert.equal(response?.status(), 200, 'Expected a rendered Clockout route: ' + route);
};
const notice = (page) => page.locator('[data-privacy-notice]');
const opener = (page) => page.locator('footer [data-privacy-open]:visible').first();
const noticeSettings = (page) => notice(page).locator('[data-privacy-open]');
const dialog = (page) => page.locator('[data-privacy-dialog]');
async function save(page) { await dialog(page).getByRole('button', { name: 'Save choices' }).click(); }
async function analyticsOnly(f, path = '/') {
  await nav(f.page, consent, path);
  await f.page.locator('[data-privacy-allow]').click();
  await until(() => f.events('$pageview').length === 1, 'real SDK sends one mocked pageview');
}
try {
  await test('fresh mobile visitor: visible notice, no preference, network, or identifiers', async () => {
    const { ctx, page, trace } = await fixture();
    try {
      await nav(page, consent); await notice(page).waitFor();
      await settle();
      assert.equal(await pref(page), null);
      assert.deepEqual(await ids(page), { storage: [], cookies: [] });
      assert.equal(trace.length, 0);
      assert.equal(await page.locator('[data-privacy-decline]').isVisible(), true);
      const start = await noticeSettings(page).evaluate(el => el.getBoundingClientRect().width);
      await noticeSettings(page).focus(); await page.keyboard.press('Enter'); await dialog(page).waitFor();
      assert.ok(start > 0);
      await page.keyboard.press('Escape'); await dialog(page).waitFor({ state: 'hidden' });
      assert.equal(await noticeSettings(page).evaluate(el => document.activeElement === el), true);
      await noticeSettings(page).click(); await dialog(page).getByRole('button', { name: 'Cancel' }).click();
      assert.equal(await dialog(page).isVisible(), false);
      assert.equal(await pref(page), null);
    } finally { await ctx.close(); }
  });
  await test('decline persists through reload and navigation with no SDK requests or identifiers', async () => {
    const { ctx, page, trace } = await fixture();
    try {
      await nav(page, consent); await page.locator('[data-privacy-decline]').click();
      assert.deepEqual(await pref(page), { analytics: false, diagnostics: false });
      await notice(page).waitFor({state:'hidden'});
      await page.reload(); await nav(page, consent, '/pricing'); await settle();
      assert.deepEqual(await pref(page), { analytics: false, diagnostics: false });
      assert.deepEqual(await ids(page), { storage: [], cookies: [] });
      assert.equal(trace.length, 0);
    } finally { await ctx.close(); }
  });
  await test('allow exercises real SDK, one pageview per visit, diagnostics off', async () => {
    const f = await fixture(1440);
    try {
      await analyticsOnly(f); await settle();
      assert.equal(f.events('$pageview').length, 1);
      assert.deepEqual(await pref(f.page), { analytics: true, diagnostics: false });
      assert.equal(f.events('$snapshot').length + f.events('$$heatmap').length, 0);
      await f.page.reload(); await until(() => f.events('$pageview').length === 2, 'reload pageview');
      await nav(f.page, consent, '/pricing'); await until(() => f.events('$pageview').length === 3, 'navigation pageview'); await settle();
      assert.equal(f.events('$pageview').length, 3);
    } finally { await f.ctx.close(); }
  });
  await test('withdrawal stops newly initiated collection and persists across reload', async () => {
    const f = await fixture();
    try {
      await analyticsOnly(f);
      await opener(f.page).click(); await dialog(f.page).locator('[name=analytics]').uncheck(); await save(f.page);
      assert.deepEqual(await pref(f.page), {analytics:false,diagnostics:false});
      await settle(); const count = f.trace.length;
      await f.page.evaluate(() => document.dispatchEvent(new CustomEvent('clockout:newsletter-requested')));
      await f.page.reload(); await nav(f.page, consent, '/community'); await settle();
      assert.equal(f.trace.length, count);
      assert.deepEqual(await pref(f.page), {analytics:false,diagnostics:false});
      assert.equal((await ids(f.page)).cookies.length, 0);
      return { remainingStorageKeys: (await ids(f.page)).storage };
    } finally { await f.ctx.close(); }
  });
  await test('real recorder requires separate diagnostic consent, masks input and blocks form, and stops on withdrawal', async () => {
    const f = await fixture(1440, true);
    try {
      await analyticsOnly(f);
      assert.equal(f.events('$snapshot').length, 0);
      assert.equal(f.trace.some(x => /recorder[^/]*\.js/.test(x.path ?? '')), false);
      await f.page.evaluate((m) => {
        const wrap = document.createElement('section');
        const publicText = document.createElement('p'); publicText.textContent = m.public;
        const form = document.createElement('form'); form.textContent = m.blocked;
        const input = document.createElement('input'); input.value = m.input;
        wrap.append(publicText, form, input); document.querySelector('main').prepend(wrap);
      }, markers);
      await opener(f.page).click();
      const diagnostic = dialog(f.page).locator('[name=diagnostics]');
      await diagnostic.check();
      await save(f.page);
      assert.deepEqual(await pref(f.page), {analytics:true,diagnostics:true});
      await until(() => f.trace.some(x => /recorder[^/]*\.js/.test(x.path ?? '')), 'local pinned recorder bundle');
      await settle(600);
      await f.page.mouse.click(180, 260);
      await f.page.keyboard.press('ArrowDown');
      await f.page.evaluate((m) => {
        document.querySelector('main > section:first-child p').textContent = m.public + ' replay mutation';
      }, markers);
      await f.page.evaluate(() => window.dispatchEvent(new Event('pagehide')));
      try { await until(() => f.trace.some(x => x.type === 'replay-probe' && x.matched.includes('public')), 'recorded public marker', 12000); }
      catch (err) { throw new Error(err.message + '; observed: ' + JSON.stringify(f.trace.map(x => x.name ?? x.path?.replace(/phc_[^/]+/g, 'fixture') ?? x.matched ?? x.type))); }
      assert.ok(f.events('$snapshot').length > 0);
      await until(() => f.events('$$heatmap').length > 0, 'mock ingestion receives a consented heatmap');
      assert.equal(f.trace.some(x => x.type === 'replay-probe' && x.matched.some(k => k !== 'public')), false);
      await nav(f.page, consent, '/contact?service=web-five');
      await until(() => f.events('$pageview').length === 2, 'contact visit');
      await settle();
      const count = f.events('$snapshot').length;
      const heatmaps = f.events('$$heatmap').length;
      await settle(1200);
      assert.equal(f.events('$snapshot').length, count);
      await opener(f.page).click(); await dialog(f.page).locator('[name=diagnostics]').uncheck(); await save(f.page);
      await nav(f.page, consent); await until(() => f.events('$pageview').length === 3,'post-disable visit');
      assert.deepEqual(await pref(f.page), {analytics:true,diagnostics:false});
      await settle(1200);
      assert.equal(f.events('$snapshot').length, count);
      assert.equal(f.events('$$heatmap').length, heatmaps);
      return { replayPayloadVerified: true, heatmapPayloadVerified: true, syntheticPublicMarkerRecorded: true, blockedFormOrInputLeaked: false, productionReplayConfigurationVerified: false };
    } finally { await f.ctx.close(); }
  });
  await test('preview-like alias, disabled local flag, and missing token fail closed', async () => {
    for (const base of [preview, noLocal, empty]) {
      const f = await fixture();
      try {
        await nav(f.page, base);
        await settle();
        assert.equal(await notice(f.page).isVisible(), false, base);
        assert.equal(await pref(f.page), null);
        assert.equal(f.trace.length, 0, base);
      } finally { await f.ctx.close(); }
    }
  });
  await test('consented CTA, newsletter fixture, Whop click, and validated Tally event once', async () => {
    const f = await fixture(1440);
    try {
      await analyticsOnly(f, '/blog');
      const newsletter = f.page.locator('form[data-newsletter]').first();
      await newsletter.locator('input[type=email]').fill('release-check@example.test');
      await newsletter.locator('button[type=submit]').click();
      await until(() => f.events('newsletter_confirmation_requested').length === 1, 'newsletter event');
      assert.equal(f.trace.filter(x => x.type === 'newsletter-fixture' && x.method === 'POST').length, 1);
      await nav(f.page, consent, '/pricing'); await until(() => f.events('$pageview').length === 2, 'pricing SDK ready');
      await f.page.locator('a[href*="service=web-five"]').first().click();
      await until(() => f.events('contact_cta_clicked').length === 1 && f.events('$pageview').length === 3, 'attributed CTA');
      assert.equal(f.events('contact_cta_clicked')[0].offer, 'web-five');
      const form = f.page.locator('[data-tally] iframe');
      await form.waitFor();
      const formUrl = new URL(await form.getAttribute('src'));
      assert.equal(formUrl.searchParams.get('service'), 'web-five');
      assert.equal(formUrl.searchParams.get('originPage'), '/pricing');
      await f.page.evaluate(() => window.postMessage({event:'Tally.FormSubmitted',payload:{formId:'e5QDAO'}}, '*'));
      await f.page.frameLocator('[data-tally] iframe').locator('body').evaluate(() => parent.postMessage(JSON.stringify({event:'Tally.FormSubmitted',payload:{formId:'wrong-form'}}), '*'));
      await settle();
      assert.equal(f.events('enquiry_submitted').length, 0);
      await f.page.frameLocator('[data-tally] iframe').locator('body').evaluate(() => {
        for (let i=0;i<2;i++) parent.postMessage(JSON.stringify({event:'Tally.FormSubmitted',payload:{formId:'e5QDAO'}}), '*');
      });
      await until(() => f.events('enquiry_submitted').length === 1, 'single validated Tally event');
      await settle();
      assert.equal(f.events('enquiry_submitted').length, 1);
      assert.equal(f.events('enquiry_submitted')[0].offer, 'web-five');
      await nav(f.page, consent, '/community?utm_source=google');
      await until(() => f.events('$pageview').length === 4,'community SDK ready');
      const join = f.page.locator('a[data-community-join="hero"]');
      const href = new URL(await join.getAttribute('href'));
      assert.equal(href.origin + href.pathname, 'https://whop.com/clockout-59ae/clockout-local-business-owners-10');
      assert.equal(href.searchParams.get('utm_source'), 'google');
      await join.click(); await until(() => f.events('community_join_clicked').length === 1,'click only, not signup');
      assert.equal(f.events('community_join_clicked')[0].placement, 'hero');
      return { emittedEvents: f.trace.filter(x => x.type === 'event').map(x => x.name) };
    } finally { await f.ctx.close(); }
  });
} finally {
  await browser.close();
  await fs.writeFile(out, JSON.stringify({ intercepted: true, realProviderWrites: false, checks }, null, 2) + '\n');
}
if (checks.some(c => !c.passed)) process.exitCode = 1;
