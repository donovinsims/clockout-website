import type { CaptureResult } from 'posthog-js';

export const TALLY_ORIGIN = 'https://tally.so';
const TALLY_FORM_ID = 'e5QDAO';
const offers = new Set(['blueprint', 'concierge', 'system-build']);
const sources = new Set(['google', 'google-business-profile', 'bing', 'newsletter', 'sequenzy', 'linkedin', 'facebook', 'instagram', 'chatgpt', 'perplexity', 'claude', 'qr']);
const mediums = new Set(['organic', 'local', 'email', 'social', 'referral', 'cpc', 'paid-social', 'qr']);
const campaignIds = new Set((import.meta.env.PUBLIC_POSTHOG_CAMPAIGNS ?? '').split(',').map((id: string) => id.trim().toLowerCase()).filter(Boolean));
const referrers = new Set(['google.com', 'bing.com', 'duckduckgo.com', 'linkedin.com', 'facebook.com', 'instagram.com', 'chatgpt.com', 'perplexity.ai', 'claude.ai']);

export const eventNames = {
  cta: 'contact_cta_clicked',
  fallback: 'tally_link_clicked',
  phone: 'phone_clicked',
  email: 'email_clicked',
  enquiry: 'enquiry_submitted',
  newsletter: 'newsletter_confirmation_requested',
  communityJoin: 'community_join_clicked',
  communityResource: 'community_resource_preview_opened',
  communityFaq: 'community_faq_opened',
} as const;

export type SiteEvent = typeof eventNames[keyof typeof eventNames];

export function routePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

export function offerFrom(url: URL): string {
  const service = url.searchParams.get('service');
  return service && offers.has(service) ? service : 'free-look';
}

export function contactClick(anchor: HTMLAnchorElement, page: URL): { name: SiteEvent; offer?: string } | null {
  const url = new URL(anchor.href, page);
  if (url.protocol === 'tel:' || url.protocol === 'sms:') return { name: eventNames.phone };
  if (url.protocol === 'mailto:') return { name: eventNames.email };
  if (url.origin === TALLY_ORIGIN && routePath(url.pathname) === '/r/' + TALLY_FORM_ID) {
    return { name: eventNames.fallback, offer: offerFrom(url) };
  }
  if (url.origin !== page.origin || routePath(url.pathname) !== '/contact') return null;
  if (!anchor.matches('.tsl-btn') && !anchor.closest('header, nav, footer')) return null;
  return { name: eventNames.cta, offer: offerFrom(url) };
}

export function isTallySubmission(event: MessageEvent, frame: HTMLIFrameElement): boolean {
  if (event.origin !== TALLY_ORIGIN || !frame.contentWindow || event.source !== frame.contentWindow) return false;
  if (typeof event.data !== 'string' || !event.data.includes('Tally.FormSubmitted')) return false;
  try {
    const message = JSON.parse(event.data);
    return message?.event === 'Tally.FormSubmitted' &&
      (message.payload?.formId ?? message.formId) === TALLY_FORM_ID;
  } catch {
    return false;
  }
}

const sdkFields = new Set([
  'token', 'distinct_id', '$device_id', '$session_id', '$window_id', '$process_person_profile',
  '$insert_id', '$time', '$lib', '$lib_version', '$is_bot', '$os', '$os_version', '$browser',
  '$browser_version', '$device_type', '$viewport_width', '$viewport_height', '$screen_width',
  '$screen_height', '$pageview_id', '$prev_pageview_id', '$prev_pageview_duration',
  '$prev_pageview_last_scroll', '$prev_pageview_max_scroll', '$prev_pageview_last_scroll_percentage',
  '$prev_pageview_max_scroll_percentage', '$prev_pageview_last_content', '$prev_pageview_max_content',
  '$prev_pageview_last_content_percentage', '$prev_pageview_max_content_percentage',
]);
const siteEvents = new Set<string>(Object.values(eventNames));
const pageEvents = new Set(['$pageview', '$pageleave', '$web_vitals']);
const vitalNames = ['LCP', 'INP', 'CLS', 'FCP'];

function attribution(page: URL, referrer: string): Record<string, string> {
  const data: Record<string, string> = {};
  for (const [key, allowed] of [['utm_source', sources], ['utm_medium', mediums], ['utm_campaign', campaignIds]] as const) {
    const value = page.searchParams.get(key)?.toLowerCase();
    if (value && allowed.has(value)) data[key] = value;
  }
  if (!referrer) return data;
  const ref = new URL(referrer);
  const host = ref.hostname.replace(/^www\./, '');
  if (ref.origin === page.origin) return data;
  if (referrers.has(host)) {
    data.$referring_domain = host;
    data.$referrer = 'https://' + host + '/';
  } else {
    data.$referring_domain = 'other';
  }
  return data;
}

export function filterEvent(event: CaptureResult, canonical: URL, page: URL, referrer: string, diagnostics: boolean): CaptureResult | null {
  const properties = event.properties;
  if (event.event === '$snapshot') return diagnostics ? event : null;
  const heatmap = diagnostics && event.event === '$$heatmap';
  if (!pageEvents.has(event.event) && !siteEvents.has(event.event) && event.event !== '$exception' && !heatmap) return null;

  const clean = Object.fromEntries(Object.entries(properties).filter(([name, value]) =>
    sdkFields.has(name) && ['number', 'string', 'boolean'].includes(typeof value),
  ));
  Object.assign(clean, {
    $current_url: canonical.href,
    $host: canonical.host,
    $pathname: canonical.pathname,
    $geoip_disable: true,
    ...attribution(page, referrer),
  });

  if (siteEvents.has(event.event)) {
    for (const key of ['offer', 'placement', 'area']) {
      if (typeof properties[key] === 'string') clean[key] = properties[key];
    }
  }
  if (event.event === '$pageleave') {
    clean.$prev_pageview_pathname = canonical.pathname;
    clean.$prev_pageview_current_url = canonical.href;
  }
  if (event.event === '$web_vitals') {
    for (const metric of vitalNames) {
      const key = '$web_vitals_' + metric + '_value';
      if (typeof properties[key] === 'number') clean[key] = properties[key];
    }
  }
  if (event.event === '$exception') {
    // Only Clockout's explicit, scrubbed errors may carry stack frames.
    if (properties.clockout_sanitized !== true) return null;
    for (const key of ['$exception_list', '$exception_type', '$exception_message', '$exception_level', '$exception_fingerprint', 'error_code', 'release']) {
      if (properties[key] !== undefined) clean[key] = properties[key];
    }
  }
  if (diagnostics && (heatmap || pageEvents.has(event.event)) && properties.$heatmap_data) {
    const points = properties.$heatmap_data[page.href];
    if (Array.isArray(points)) clean.$heatmap_data = { [canonical.href]: points };
  }
  return { ...event, properties: clean };
}
