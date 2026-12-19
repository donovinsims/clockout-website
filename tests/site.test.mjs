import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import test from 'node:test';

import { carePlans, freeReview, offers } from '../src/data/catalog.ts';
import {
  offerInquiryHref,
  offerIds,
  selectedService,
  tallyInquiryParams,
} from '../src/data/inquiry.ts';
import {
  buildWhopJoinUrl,
  computeStickyCtaVisibility,
  extractAllowedUtms,
  WHOP_COMMUNITY_URL,
} from '../src/data/community/config.ts';
import { SERVICE_AREA_TOWNS } from '../src/data/serviceArea.ts';

const articleDir = new URL('../src/content/blog/', import.meta.url);
const articles = readdirSync(articleDir)
  .filter((name) => name.endsWith('.md'))
  .sort()
  .map((name) => ({
    slug: name.replace(/\.md$/, ''),
    text: readFileSync(new URL(name, articleDir), 'utf8'),
  }));

test('the commercial catalog exposes exactly the seven approved offers', () => {
  assert.equal(offers.length, 7);
  assert.deepEqual(
    offers.map((offer) => offer.id).sort(),
    Object.values(offerIds).sort(),
  );
  assert.equal(new Set(offers.map((offer) => offer.id)).size, offers.length);
  for (const offer of offers) {
    assert.ok(offer.name && offer.price && offer.timeline && offer.availability, offer.id);
    assert.ok(offer.includes.length > 0, `${offer.id} has no inclusions`);
    assert.ok(offer.assurance, `${offer.id} has no assurance`);
    assert.ok(offer.cta.label, `${offer.id} has no CTA label`);
  }
});

test('the free audit and care plans stay on the published terms', () => {
  assert.equal(freeReview.name, 'Free Business Audit');
  assert.equal(freeReview.cta, 'Request a Free Business Audit');
  assert.equal(freeReview.duration, 'About an hour');
  assert.equal(carePlans.length, 2);
  assert.deepEqual(carePlans.map((plan) => plan.price).sort(), ['$99', 'From $249']);
});

test('the homepage website card presents its starting price once', () => {
  const home = readFileSync(new URL('../src/pages/index.astro', import.meta.url), 'utf8');
  assert.equal(home.split('New websites from {websitesFrom.price}').length - 1, 1);
  assert.match(home, /find\(\(offer\) => offer\.id === 'web-founding'\)/);
});

test('only approved offer ids pass the inquiry allowlist', () => {
  assert.equal(selectedService(new URLSearchParams('service=blueprint')), 'blueprint');
  assert.equal(selectedService(new URLSearchParams('service=web-founding')), 'web-founding');
  for (const bad of ['free-look', 'unknown', '', '../blueprint']) {
    assert.equal(selectedService(new URLSearchParams(`service=${encodeURIComponent(bad)}`)), undefined);
  }
  assert.equal(
    offerInquiryHref('web-five', '/pricing'),
    '/contact?service=web-five&originPage=%2Fpricing',
  );
});

test('origin attribution accepts allowlisted paths and same-origin fallback only', () => {
  const pages = ['/pricing', '/blog/example'];
  assert.equal(
    tallyInquiryParams(new URLSearchParams('originPage=%2Fpricing'), pages).get('originPage'),
    '/pricing',
  );
  assert.equal(
    tallyInquiryParams(new URLSearchParams('originPage=https%3A%2F%2Fevil.test'), pages).get('originPage'),
    '/contact',
  );
  assert.equal(
    tallyInquiryParams(new URLSearchParams(), pages, '/blog/example').get('originPage'),
    '/blog/example',
  );
  assert.equal(
    tallyInquiryParams(new URLSearchParams(), pages, '/not-approved').get('originPage'),
    '/contact',
  );
  const attributed = tallyInquiryParams(
    new URLSearchParams('service=web-founding&email=owner%40example.com&originPage=%2Fpricing'),
    pages,
  );
  assert.equal(attributed.get('service'), 'web-founding');
  assert.equal(attributed.get('email'), null);
});

test('the standalone Tally link comes before the embed in keyboard and reading order', () => {
  const contact = readFileSync(new URL('../src/pages/contact.astro', import.meta.url), 'utf8');
  assert.match(contact, /<a\b[^>]*\bdata-tally-fallback\b[^>]*>[\s\S]*?<\/a>[\s\S]*?<iframe\b/,
    'keep the standalone link reachable before visitors encounter the embedded form');
});

test('the Whop handoff keeps only approved campaign parameters', () => {
  assert.equal(buildWhopJoinUrl(''), WHOP_COMMUNITY_URL);
  const url = new URL(buildWhopJoinUrl(
    '?utm_source=google&utm_medium=local&utm_campaign=launch&email=owner%40example.com&bottleneck=sales',
  ));
  assert.equal(url.origin + url.pathname, WHOP_COMMUNITY_URL);
  assert.equal(url.searchParams.get('utm_source'), 'google');
  assert.equal(url.searchParams.get('utm_medium'), 'local');
  assert.equal(url.searchParams.get('utm_campaign'), 'launch');
  assert.equal(url.searchParams.get('email'), null);
  assert.equal(url.searchParams.get('bottleneck'), null);
  assert.deepEqual(extractAllowedUtms('?utm_source=%00%20google%20'), { utm_source: 'google' });
  assert.equal(extractAllowedUtms('?utm_source=' + 'a'.repeat(200)).utm_source.length, 120);
});

test('the mobile sticky CTA never competes with another primary CTA', () => {
  const base = { finalTop: 2000, viewportHeight: 800 };
  assert.equal(computeStickyCtaVisibility({ ...base, heroBottom: 10 }), false);
  assert.equal(computeStickyCtaVisibility({ ...base, heroBottom: -1 }), true);
  assert.equal(
    computeStickyCtaVisibility({ ...base, heroBottom: -1, midCtaBounds: [{ top: 500, bottom: 560 }] }),
    false,
  );
  assert.equal(computeStickyCtaVisibility({ ...base, heroBottom: -1, finalTop: 700 }), false);
  assert.equal(computeStickyCtaVisibility({ ...base, heroBottom: -1, viewportHeight: 0 }), false);
});

test('service-area claims use one approved Winnebago County list', () => {
  assert.deepEqual([...SERVICE_AREA_TOWNS], [
    'Roscoe',
    'Rockford',
    'Rockton',
    'Loves Park',
    'Machesney Park',
    'South Beloit',
  ]);
  assert.ok(!SERVICE_AREA_TOWNS.includes('Belvidere'));
  assert.ok(!SERVICE_AREA_TOWNS.includes('Janesville'));
});

test('all eighteen articles keep readable metadata', () => {
  assert.equal(articles.length, 18);
  for (const article of articles) {
    const title = article.text.match(/^title:\s*"(.*)"$/m)?.[1] ?? '';
    const description = article.text.match(/^description:\s*"(.*)"$/m)?.[1] ?? '';
    assert.ok(title.length > 0 && title.length <= 60, `${article.slug} title is ${title.length}`);
    assert.ok(description.length > 0 && description.length <= 160, `${article.slug} description is ${description.length}`);
  }
});

test('every article ends with a working audit link carrying its origin', () => {
  for (const article of articles) {
    const needle = `[Free Business Audit](/contact?originPage=%2Fblog%2F${article.slug})`;
    assert.ok(article.text.includes(needle), `${article.slug} audit CTA is not a link`);
  }
});

test('promised tables exist before their illustrative disclaimer', () => {
  const promises = [
    /Use this table/i,
    /Use this matrix/i,
    /The table below/i,
    /The handoff looks like this/i,
    /Put the repeat checks/i,
  ];
  for (const article of articles) {
    const lines = article.text.split('\n');
    lines.forEach((line, index) => {
      if (!promises.some((pattern) => pattern.test(line))) return;
      const window = lines.slice(index + 1, index + 8);
      assert.ok(
        window.some((next) => next.trim().startsWith('|')),
        `${article.slug}:${index + 1} promises a table but none follows`,
      );
    });
  }
});

test('article disclaimers do not sit under an unexplained table promise', () => {
  for (const article of articles) {
    const lines = article.text.split('\n');
    lines.forEach((line, index) => {
      if (!line.startsWith('*This is an illustrative')) return;
      const previous = [...lines.slice(0, index)].reverse().find((entry) => entry.trim());
      assert.ok(previous, `${article.slug}:${index + 1} disclaimer has no preceding content`);
      assert.ok(
        previous.startsWith('|') || previous.startsWith('- ') || previous.startsWith('*') || previous.length > 40,
        `${article.slug}:${index + 1} disclaimer has no visible artifact above it`,
      );
    });
  }
});

test('analytics events stay on the allowlist and drop unconsented or unknown data', async () => {
  const { contactClick, eventNames, filterEvent, isTallySubmission } = await import('../src/scripts/analytics.ts');
  const page = new URL('https://clockout.us/pricing?utm_source=google&utm_medium=local&utm_campaign=unknown&email=owner%40example.com');
  const canonical = new URL('https://clockout.us/pricing');
  const anchor = (href, isButton = false, inNav = false) => ({
    href,
    matches: (selector) => isButton && selector === '.tsl-btn',
    closest: (selector) => (inNav && selector.includes('nav') ? {} : null),
  });

  assert.deepEqual(contactClick(anchor('tel:+18155550100'), page), { name: eventNames.phone });
  assert.deepEqual(contactClick(anchor('mailto:donovin@clockout.us'), page), { name: eventNames.email });
  assert.deepEqual(
    contactClick(anchor('https://tally.so/r/e5QDAO?service=blueprint'), page),
    { name: eventNames.fallback, offer: 'blueprint' },
  );
  assert.deepEqual(
    contactClick(anchor('/contact?service=web-founding', true), page),
    { name: eventNames.cta, offer: 'web-founding' },
  );
  assert.equal(contactClick(anchor('/contact', false, false), page), null);
  assert.equal(contactClick(anchor('/blog', true), page), null);
  assert.equal(contactClick(anchor('https://evil.example/contact', true), page), null);

  const frame = { contentWindow: {} };
  const message = (origin, source, data) => ({ origin, source, data });
  const payload = JSON.stringify({ event: 'Tally.FormSubmitted', payload: { formId: 'e5QDAO' } });
  assert.equal(isTallySubmission(message('https://tally.so', frame.contentWindow, payload), frame), true);
  assert.equal(isTallySubmission(message('https://tally.so.evil.test', frame.contentWindow, payload), frame), false);
  assert.equal(isTallySubmission(message('https://tally.so', {}, payload), frame), false);
  assert.equal(isTallySubmission(message('https://tally.so', frame.contentWindow, '{not json'), frame), false);
  assert.equal(
    isTallySubmission(message('https://tally.so', frame.contentWindow, JSON.stringify({ event: 'Tally.FormSubmitted', payload: { formId: 'other' } })), frame),
    false,
  );

  const filtered = filterEvent(
    {
      event: '$pageview',
      properties: {
        token: 'phc_test',
        email: 'owner@example.com',
        $current_url: 'https://clockout.us/pricing?email=owner%40example.com',
        $pathname: '/pricing',
      },
    },
    canonical,
    page,
    'https://www.google.com/search?q=clockout',
    false,
  );
  assert.equal(filtered.properties.$current_url, 'https://clockout.us/pricing');
  assert.equal(filtered.properties.$pathname, '/pricing');
  assert.equal(filtered.properties.$referring_domain, 'google.com');
  assert.equal(filtered.properties.utm_source, 'google');
  assert.equal(filtered.properties.utm_medium, 'local');
  assert.equal(filtered.properties.utm_campaign, undefined);
  assert.equal(filtered.properties.email, undefined);
  assert.equal(filtered.properties.token, 'phc_test');

  assert.equal(filterEvent({ event: 'arbitrary_event', properties: {} }, canonical, page, '', false), null);
  assert.equal(filterEvent({ event: '$snapshot', properties: {} }, canonical, page, '', false), null);
  assert.deepEqual(filterEvent({ event: '$snapshot', properties: {} }, canonical, page, '', true), { event: '$snapshot', properties: {} });
  assert.equal(filterEvent({ event: '$exception', properties: { $exception_message: 'raw' } }, canonical, page, '', false), null);

  const enquiry = filterEvent(
    {
      event: eventNames.enquiry,
      properties: {
        offer: 'web-five',
        placement: 'pricing',
        email: 'owner@example.com',
        $insert_id: 'abc',
        $session_id: 'sess',
        $current_url: 'https://evil.test/?x=1',
      },
    },
    new URL('https://clockout.us/contact'),
    new URL('https://clockout.us/contact?service=web-five'),
    '',
    false,
  );
  assert.deepEqual(enquiry.properties.offer, 'web-five');
  assert.deepEqual(enquiry.properties.placement, 'pricing');
  assert.equal(enquiry.properties.email, undefined);
  assert.equal(enquiry.properties.$current_url, 'https://clockout.us/contact');

  const community = filterEvent(
    { event: eventNames.communityJoin, properties: { placement: 'header', area: '/community', $insert_id: 'x' } },
    new URL('https://clockout.us/community'),
    new URL('https://clockout.us/community'),
    '',
    false,
  );
  assert.equal(community.properties.placement, 'header');
  assert.equal(community.properties.area, '/community');
});

test('AI visits normalize public source aliases and submission events only retain recognized AI labels', async () => {
  const { aiVisitSource, eventNames, filterEvent } = await import('../src/scripts/analytics.ts');
  const landing = new URL('https://clockout.us/services/ai-concierge?utm_source=chatgpt.com');
  const contact = new URL('https://clockout.us/contact');
  assert.equal(aiVisitSource(landing, ''), 'chatgpt');
  assert.equal(aiVisitSource(new URL('https://clockout.us/?utm_source=openai'), ''), 'chatgpt');
  assert.equal(aiVisitSource(contact, 'https://chatgpt.com/c/private-id'), 'chatgpt');
  assert.equal(aiVisitSource(contact, landing.href), undefined);
  assert.equal(aiVisitSource(contact, 'https://chatgpt.com.example.org/'), undefined);
  assert.equal(aiVisitSource(new URL('https://clockout.us/?utm_source=other'), 'https://chatgpt.com/'), undefined);
  const hit = filterEvent({
    event: eventNames.enquiry,
    properties: { offer: 'concierge', ai_source: 'chatgpt', answer: 'private' },
  }, contact, contact, landing.href, false);
  assert.equal(hit?.properties?.ai_source, 'chatgpt');
  assert.equal(hit?.properties?.offer, 'concierge');
  assert.equal(hit?.properties?.answer, undefined);
  const unknown = filterEvent({
    event: eventNames.enquiry,
    properties: { ai_source: 'https://example.com/private' },
  }, contact, contact, '', false);
  assert.equal(unknown?.properties?.ai_source, undefined);
  const tagged = filterEvent({ event: '$pageview', properties: {} }, landing, landing, '', false);
  assert.equal(tagged?.properties?.utm_source, 'chatgpt');
});

test('AI attribution persists across internal navigation only with consent and clears on withdrawal', async () => {
  const { rememberAiVisit } = await import('../src/scripts/analytics.ts');
  const landing = new URL('https://clockout.us/services/ai-concierge?utm_source=chatgpt.com');
  const contact = new URL('https://clockout.us/contact?service=concierge');
  const values = new Map();
  const storage = () => ({
    getItem: (key) => values.get(key),
    setItem: (key, value) => values.set(key, value),
    removeItem: (key) => values.delete(key),
  });
  assert.equal(rememberAiVisit(landing, '', false, storage), undefined);
  assert.equal(values.size, 0);
  assert.equal(rememberAiVisit(landing, '', true, storage), 'chatgpt');
  assert.equal(rememberAiVisit(contact, landing.href, true, storage), 'chatgpt');
  assert.equal(rememberAiVisit(contact, landing.href, false, storage), undefined);
  assert.equal(values.size, 0);
  assert.equal(rememberAiVisit(contact, landing.href, true, storage), undefined);
  assert.equal(rememberAiVisit(landing, '', true, () => { throw Error('blocked'); }), 'chatgpt');
});
