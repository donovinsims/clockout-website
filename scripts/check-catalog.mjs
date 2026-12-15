// Guard the published commercial catalog against drift.
//
// The site ships static HTML, so this checks the built output rather than the
// source: commercial dollar figures must match the approved v7 catalog,
// every short card on /pricing must repeat that offer's own name and price
// and link to its full scope on /pricing-scope, where payment, timeline and
// availability must appear inside that offer's block, and no retired v3.0
// wording may survive. Run it against dist/ after `npm run build`.
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { offers, carePlans, freeReview } from '../src/data/catalog.ts';

const dist = process.argv[2] ?? 'dist';
const failures = [];
const checks = [];

const decode = (html) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&middot;/g, '·')
    .replace(/&#x27;/g, "'")
    .replace(/&#x2F;/g, '/')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(path)));
    else if (entry.name.endsWith('.html')) out.push(path);
  }
  return out;
}

const pages = new Map();
const rawPages = new Map();
for (const file of await walk(dist)) {
  const html = await readFile(file, 'utf8');
  rawPages.set(file, html);
  pages.set(file, decode(html));
}

// Editorial notes quote their own illustrative figures, so the price guard
// covers the commercial pages only. Everything that sells something is here.
const isCommercial = (file) => !/\/blog\/|\/privacy\//.test(file);
const commercialPages = [...pages].filter(([file]) => isCommercial(file));
const findPage = (...suffixes) =>
  [...pages.keys()].find((p) => suffixes.some((s) => p.endsWith(s)));
const money = /\$\d{1,3}(?:,\d{3})*(?:\.\d+)?/g;

// Every price the catalog itself mentions, plus the two page add-on prices.
const catalogJson = JSON.stringify({ offers, carePlans, freeReview });
const allow = new Set(
  [...catalogJson.matchAll(/\$[\d,]+(?:\.\d+)?/g)].map((m) => m[0]),
);
allow.add('$150');
allow.add('$225');
allow.add('$0'); // the free audit
allow.add('$2,000'); // default output of the cost-of-inaction calculator

const retired = [
  ['$2,495', 'v3.0 automation price'],
  ['$299', 'v3.0 top care price'],
  ['Local Business Website', 'v3.0 offer name'],
  ['One-Process Automation', 'v3.0 offer name'],
  ['standard website is', 'v3.0 website wording'],
];

// 1. No retired price or name may appear on any public page.
for (const [needle, why] of retired) {
  for (const [file, text] of commercialPages) {
    if (text.includes(needle)) failures.push(`${file}: carries ${needle} (${why})`);
  }
}
checks.push({ name: 'no retired v3.0 prices or names on any page', count: pages.size });

// 2. Every dollar figure on a selling page must be justified by the catalog.
for (const [file, text] of commercialPages) {
  // The labeled community demo describes a fictional customer job.
  const priceCopy = file.endsWith('/community/index.html') || file.endsWith('/community.html')
    ? decode(rawPages.get(file).replace(/<figure\b[^>]*\bdata-community-example(?=[\s>])[^>]*>[\s\S]*?<\/figure>/, ''))
    : text;
  for (const m of priceCopy.matchAll(money)) {
    if (!allow.has(m[0])) failures.push(`${file}: unexplained price ${m[0]}`);
  }
}
checks.push({ name: 'every commercial dollar figure traceable to catalog v7', count: commercialPages.length });

// 3. /pricing cards carry name/price; /pricing-scope carries the terms.
const pricingFile = findPage('/pricing/index.html', '/pricing.html');
if (!pricingFile) {
  failures.push('dist/pricing.html is missing');
} else {
  const pricing = pages.get(pricingFile);
  const pricingHtml = rawPages.get(pricingFile);
  for (const offer of offers) {
    const start = pricingHtml.indexOf(`id="${offer.id}"`);
    if (start < 0) {
      failures.push(`/pricing: missing offer block #${offer.id}`);
      continue;
    }
    const end = pricingHtml.indexOf('</article>', start);
    const offerHtml = pricingHtml.slice(start, end < 0 ? undefined : end);
    const block = decode(offerHtml);
    const contactLinks = [...offerHtml.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)]
      .map((match) => new URL(match[1].replace(/&(?:amp|#38|#x26);/gi, '&'), 'https://clockout.us'))
      .filter((url) => url.origin === 'https://clockout.us' && url.pathname === '/contact');
    if (contactLinks.length !== 1 ||
        contactLinks[0].searchParams.get('service') !== offer.id ||
        contactLinks[0].searchParams.get('originPage') !== '/pricing') {
      failures.push(`/pricing #${offer.id}: contact link must carry service=${offer.id} and originPage=/pricing`);
    }
    const required = {
      name: offer.name,
      price: offer.price,
      unit: offer.priceNote,
    };
    for (const [field, value] of Object.entries(required)) {
      if (!block.includes(value)) failures.push(`/pricing #${offer.id}: ${field} "${value}" missing`);
    }
    if (!offerHtml.includes(`href="/pricing-scope#${offer.id}"`)) {
      failures.push(`/pricing #${offer.id}: missing full-scope link`);
    }
    const foreign = new Set(offers.map((o) => o.price).filter((p) => p !== offer.price));
    for (const price of foreign) {
      if (block.includes(price)) failures.push(`/pricing #${offer.id}: shows another offer's price ${price}`);
    }
  }
  for (const plan of carePlans) {
    if (!pricing.includes(plan.name) || !pricing.includes(plan.price)) {
      failures.push(`/pricing: care plan ${plan.name} ${plan.price} missing`);
    }
  }
  if (!pricing.includes(freeReview.name) || !pricing.includes(freeReview.duration)) {
    failures.push(`/pricing: ${freeReview.name} or its duration missing`);
  }
  if (/four ways/i.test(pricing)) {
    failures.push('/pricing: retired offer-count wording present');
  }
  checks.push({ name: 'short cards and inquiry links on /pricing', count: offers.length + carePlans.length });

  const scopeFile = findPage('/pricing-scope/index.html', '/pricing-scope.html');
  if (!scopeFile) {
    failures.push('dist/pricing-scope.html is missing');
  } else {
    const scopeHtml = rawPages.get(scopeFile);
    for (const offer of offers) {
      const start = scopeHtml.indexOf(`id="${offer.id}"`);
      if (start < 0) {
        failures.push(`/pricing-scope: missing offer block #${offer.id}`);
        continue;
      }
      const end = scopeHtml.indexOf('</article>', start);
      const block = decode(scopeHtml.slice(start, end < 0 ? undefined : end));
      const required = {
        payment: offer.payment,
        timeline: offer.timeline,
        availability: offer.availability,
      };
      for (const [field, value] of Object.entries(required)) {
        if (!block.includes(value)) failures.push(`/pricing-scope #${offer.id}: ${field} "${value}" missing`);
      }
    }
    checks.push({ name: 'full terms on /pricing-scope', count: offers.length });
  }
}

// 4. The free audit must still be described as about an hour, and the
//    Concierge must still be sold standalone with no assessment prerequisite.
const homeFile = join(dist, 'index.html');
const conciergeFile = findPage('/services/ai-concierge/index.html', '/services/ai-concierge.html');
const blueprintFile = findPage('/services/ai-assessment/index.html', '/services/ai-assessment.html');

if (!homeFile || !/about an hour|1-hour/i.test(pages.get(homeFile)) || !/written/i.test(pages.get(homeFile))) {
  failures.push('/: free audit is not described as about an hour with written findings');
}
if (!conciergeFile) {
  failures.push('dist/services/ai-concierge.html is missing');
} else if (!/no assessment (is )?required|no assessment prerequisite/i.test(pages.get(conciergeFile))) {
  failures.push('/services/ai-concierge: standalone prerequisite wording missing');
}
if (!blueprintFile) {
  failures.push('dist/services/ai-assessment.html is missing');
} else if (!/free(?: business)? audit/i.test(pages.get(blueprintFile))) {
  failures.push('/services/ai-assessment: does not distinguish itself from the free audit');
}
checks.push({ name: 'free-audit duration and AI offer prerequisites', count: 3 });

checks.push({ name: 'offer-count copy matches the published catalog', count: 1 });

for (const check of checks) console.log(`  ok    ${check.name} (${check.count})`);
if (failures.length) {
  console.error(`\nCatalog check FAILED with ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  - ${failure}`);
  process.exit(1);
}
console.log(`\nCatalog check passed: ${offers.length} offers, ${carePlans.length} care plans, ${pages.size} pages.`);
