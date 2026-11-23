#!/usr/bin/env node
// Full-page captures of the blog routes, driven over the DevTools protocol.
// No dependencies: Node's global WebSocket plus the Chrome already installed.
//
// Why this exists: viewport screenshots miss everything below the fold, and the
// in-app preview panel returns blank frames once the page has been scrolled.
// This walks the page so lazy images start loading, waits until every image is
// decoded, then captures the whole document (and optional slices of it) and
// prints the geometry it captured, so the result can be checked rather than
// taken on faith.
//
// Usage
//   node scripts/capture-blog.mjs
//     the four canonical shots into review-blog-ui/full
//   node scripts/capture-blog.mjs --expect \
//     blog-390=5915,blog-1440=3513,article-390=15762,article-1440=10338
//     same, but exits 1 when a page height has drifted. Values current as of
//     2026-11-23: the 44px tap-target pass made the footer links taller, which
//     added 208px / 41px to /blog (all of it inside <footer>) and 293px /
//     121px to the article route (taller breadcrumb and related rows).
//   node scripts/capture-blog.mjs --path /blog --width 390 --height 844 --out /tmp/x
//     one ad-hoc shot
//   node scripts/capture-blog.mjs --slice 0
//     full page only, no slices
//
// Options
//   --base <url>      site origin (default http://127.0.0.1:4400)
//   --out <dir>       output directory (default review-blog-ui/full)
//   --path <route>    single-shot mode: route to capture
//   --name <slug>     single-shot mode: output prefix (default: the route)
//   --width <px>      viewport width (default 390)
//   --height <px>     viewport height (default 844)
//   --slice <px>      slice height, 0 disables (default 4000)
//   --expect <list>   name=height pairs; non-zero exit on mismatch
//
// The site of record runs on :4400 (`npm run dev`, or `npm run build && npm run
// preview`). Verify the origin with `node scripts/site-status.mjs --url
// http://127.0.0.1:4400/ --expect astro` before trusting a capture.
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const CANONICAL = [
  { name: 'blog-390', path: '/blog', width: 390, height: 844 },
  { name: 'blog-1440', path: '/blog', width: 1440, height: 900 },
  { name: 'article-390', path: '/blog/ai-automation-roi-small-business', width: 390, height: 844 },
  { name: 'article-1440', path: '/blog/ai-automation-roi-small-business', width: 1440, height: 900 },
];

function parseArgs(argv) {
  const opts = {
    base: 'http://127.0.0.1:4400',
    out: 'review-blog-ui/full',
    slice: 4000,
    expect: {},
    shots: null,
  };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    const next = () => {
      const v = argv[++i];
      if (v === undefined) throw new Error(`${arg} needs a value`);
      return v;
    };
    if (arg === '--base') opts.base = next().replace(/\/$/, '');
    else if (arg === '--out') opts.out = next().replace(/\/$/, '');
    else if (arg === '--path') { opts.adHoc = true; opts.shots = [{ path: next() }]; }
    else if (arg === '--name') opts.name = next();
    else if (arg === '--width') opts.width = Number(next());
    else if (arg === '--height') opts.height = Number(next());
    else if (arg === '--slice') opts.slice = Number(next());
    else if (arg === '--expect') {
      for (const pair of next().split(',')) {
        const [name, height] = pair.split('=');
        if (!name || !Number.isFinite(Number(height))) throw new Error(`bad --expect pair: ${pair}`);
        opts.expect[name.trim()] = Number(height);
      }
    } else if (arg === '--help' || arg === '-h') {
      console.log('See the header of scripts/capture-blog.mjs for usage.');
      process.exit(0);
    } else throw new Error(`unknown option: ${arg}`);
  }
  if (!opts.shots) opts.shots = CANONICAL;
  if (opts.adHoc) {
    const shot = opts.shots[0];
    shot.width = opts.width || shot.width || 390;
    shot.height = opts.height || shot.height || 844;
    shot.name = opts.name || shot.path.replace(/^\/+|\/+$/g, '').replace(/\//g, '-') || 'page';
  }
  for (const shot of opts.shots) {
    if (!shot.name || !shot.width || !shot.height) {
      throw new Error('each shot needs a name, width and height');
    }
  }
  return opts;
}

function findChrome() {
  const candidates = [
    process.env.CHROME_PATH,
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/Applications/Chromium.app/Contents/MacOS/Chromium',
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    'google-chrome',
    'chromium',
  ].filter(Boolean);
  for (const candidate of candidates) {
    if (candidate.includes('/')) {
      if (existsSync(candidate)) return candidate;
    } else if (spawnSync('which', [candidate]).status === 0) {
      return candidate;
    }
  }
  throw new Error('no Chrome found; set CHROME_PATH to a Chrome or Chromium binary');
}

async function capture(chrome, shot, opts) {
  const url = `${opts.base}${shot.path}`;
  const profile = mkdtempSync(join(tmpdir(), 'capture-blog-'));
  const proc = spawn(chrome, [
    '--headless=new',
    '--remote-debugging-port=0',
    `--user-data-dir=${profile}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    'about:blank',
  ]);

  const endpoint = await new Promise((resolve, reject) => {
    let buf = '';
    const timer = setTimeout(() => reject(new Error('no devtools endpoint')), 20000);
    proc.stderr.on('data', (d) => {
      buf += d.toString();
      const match = buf.match(/ws:\/\/[^\s]+/);
      if (match) {
        clearTimeout(timer);
        resolve(match[0]);
      }
    });
  });

  const ws = new WebSocket(endpoint);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });

  let nextId = 1;
  const pending = new Map();
  const events = [];
  ws.onmessage = (m) => {
    const msg = JSON.parse(m.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve, reject } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
    } else if (msg.method) {
      events.push(msg);
    }
  };
  const send = (method, params = {}, sessionId) => {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      pending.set(id, { resolve, reject });
      ws.send(JSON.stringify({ id, method, params, sessionId }));
    });
  };

  try {
    const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
    const { sessionId } = await send('Target.attachToTarget', { targetId, flatten: true });
    const S = (method, params) => send(method, params, sessionId);

    await S('Page.enable');
    await S('Runtime.enable');
    await S('Emulation.setDeviceMetricsOverride', {
      width: shot.width,
      height: shot.height,
      deviceScaleFactor: 1,
      mobile: shot.width < 600,
    });

    const loaded = new Promise((resolve) => {
      const timer = setInterval(() => {
        if (events.some((e) => e.method === 'Page.loadEventFired')) {
          clearInterval(timer);
          resolve();
        }
      }, 50);
      setTimeout(resolve, 15000);
    });
    await S('Page.navigate', { url });
    await loaded;
    await new Promise((r) => setTimeout(r, 600));

    // Walk the page so lazy images and scroll-driven state settle.
    await S('Runtime.evaluate', {
      expression: `(async () => {
        const step = Math.max(300, innerHeight * 0.8);
        for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
          scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 60));
        }
        scrollTo(0, 0);
        await new Promise((r) => setTimeout(r, 250));
      })()`,
      awaitPromise: true,
    });

    // A lazy image below the fold otherwise captures as a grey disc: force the
    // fetch, decode it, and wait for naturalWidth before copying pixels.
    const imgs = await S('Runtime.evaluate', {
      expression: `(async () => {
        const all = [...document.images];
        all.forEach((i) => { i.loading = 'eager'; });
        await Promise.all(all.map((i) => i.decode().catch(() => {})));
        const t0 = Date.now();
        while (Date.now() - t0 < 8000) {
          if (all.every((i) => i.complete && i.naturalWidth > 0)) break;
          await new Promise((r) => setTimeout(r, 100));
        }
        return JSON.stringify(all.map((i) => ({
          src: (i.currentSrc || i.src).split('/').pop(),
          nat: i.naturalWidth,
          complete: i.complete,
        })));
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    const images = JSON.parse(imgs.result.value);

    const meta = await S('Runtime.evaluate', {
      expression: `(async () => {
        try { await document.fonts.ready; } catch {}
        const de = document.documentElement;
        const section = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { top: Math.round(r.top + scrollY), h: Math.round(r.height) };
        };
        const overflow = [...document.querySelectorAll('body *')]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.right > de.clientWidth + 1;
          })
          .slice(0, 8)
          .map((el) => el.tagName + '.' + String(el.className || '').split(' ')[0] + ' r=' + Math.round(el.getBoundingClientRect().right));
        return JSON.stringify({
          vw: innerWidth,
          sh: de.scrollHeight,
          sw: de.scrollWidth,
          cw: de.clientWidth,
          h1: document.querySelectorAll('h1').length,
          h2: document.querySelectorAll('h2').length,
          h3: document.querySelectorAll('h3').length,
          overflow,
          sections: {
            hero: section('main .hero') || section('.hero'),
            featured: section('.featured'),
            notes: section('.notes'),
            news: section('.news'),
            footer: section('footer'),
            related: section('.related'),
            articleHead: section('.article_head'),
            prose: section('.prose'),
          },
        });
      })()`,
      awaitPromise: true,
      returnByValue: true,
    });
    const info = JSON.parse(meta.result.value);
    const contentH = Math.ceil(info.sh);
    const out = join(opts.out, shot.name);
    mkdirSync(opts.out, { recursive: true });

    const full = await S('Page.captureScreenshot', {
      format: 'png',
      captureBeyondViewport: true,
      clip: { x: 0, y: 0, width: shot.width, height: contentH, scale: 1 },
    });
    writeFileSync(`${out}-full.png`, Buffer.from(full.data, 'base64'));

    const slices = [];
    if (opts.slice > 0) {
      for (let y = 0, i = 0; y < contentH; y += opts.slice, i++) {
        const h = Math.min(opts.slice, contentH - y);
        const shotPng = await S('Page.captureScreenshot', {
          format: 'png',
          captureBeyondViewport: true,
          clip: { x: 0, y, width: shot.width, height: h, scale: 1 },
        });
        const path = `${out}-s${String(i + 1).padStart(2, '0')}.png`;
        writeFileSync(path, Buffer.from(shotPng.data, 'base64'));
        slices.push(path);
      }
    }

    const summary = { url, width: shot.width, height: shot.height, ...info, contentH, images, full: `${out}-full.png`, slices };
    writeFileSync(`${out}.json`, JSON.stringify(summary, null, 2));
    return summary;
  } finally {
    ws.close();
    proc.kill();
  }
}

const opts = parseArgs(process.argv.slice(2));
const chrome = findChrome();
const first = opts.shots[0];
try {
  const res = await fetch(`${opts.base}${first.path}`, { method: 'GET' });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
} catch (error) {
  console.error(`cannot reach ${opts.base}${first.path} (${error.message}).`);
  console.error('Start the site of record on :4400 first: npm run dev, or npm run build && npm run preview.');
  process.exit(2);
}

const failures = [];
for (const shot of opts.shots) {
  const summary = await capture(chrome, shot, opts);
  const expected = opts.expect[shot.name];
  const drift = expected !== undefined && expected !== summary.contentH;
  if (drift) failures.push(`${shot.name}: expected ${expected}px, got ${summary.contentH}px`);
  console.log(
    `${shot.name.padEnd(12)} ${String(summary.width).padStart(4)}px  ${String(summary.contentH).padStart(6)}px  ` +
      `sw=${summary.sw} cw=${summary.cw}  h1=${summary.h1} h2=${summary.h2} h3=${summary.h3}` +
      (drift ? '  DRIFT' : expected !== undefined ? '  ok' : ''),
  );
}

if (failures.length) {
  console.error('\nheight drift:\n  ' + failures.join('\n  '));
  process.exit(1);
}
console.log(`\ncaptured ${opts.shots.length} page(s) into ${opts.out}/`);
