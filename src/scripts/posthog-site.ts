import type { PostHog } from 'posthog-js';
import { rememberAiVisit, contactClick, eventNames, filterEvent, isTallySubmission, offerFrom, routePath } from './analytics';

const preferenceKey = 'clockout-privacy-v1';
const projectToken = import.meta.env.PUBLIC_POSTHOG_PROJECT_TOKEN ?? '';
const requestedHost = import.meta.env.PUBLIC_POSTHOG_HOST ?? '';
const regionHosts = new Set(['https://us.i.posthog.com', 'https://eu.i.posthog.com']);
const diagnosticsAvailable = import.meta.env.PUBLIC_POSTHOG_DIAGNOSTICS === 'true';
const diagnosticPaths = new Set(['/', '/services', '/how-it-works']);

type Consent = { analytics: boolean; diagnostics: boolean };
const noConsent: Consent = { analytics: false, diagnostics: false };

function readConsent(): Consent | null {
  try {
    const value = JSON.parse(localStorage.getItem(preferenceKey) ?? 'null');
    if (typeof value?.analytics !== 'boolean') return null;
    return { analytics: value.analytics, diagnostics: value.analytics && diagnosticsAvailable && value.diagnostics === true };
  } catch {
    return null;
  }
}

function productionSource(url: string, origin: string): string | null {
  try {
    const file = new URL(url);
    if (file.origin !== origin || !/^\/_astro\/[\w.-]+\.js$/.test(file.pathname)) return null;
    return file.origin + file.pathname;
  } catch {
    return null;
  }
}

export function initPostHog() {
  if (!/^phc_[a-zA-Z0-9]+$/.test(projectToken) || !regionHosts.has(requestedHost)) return;
  const page = new URL(location.href);
  const localTest = import.meta.env.PUBLIC_POSTHOG_LOCAL_TEST === 'true' &&
    ['localhost', '127.0.0.1'].includes(page.hostname);
  if (page.hostname !== 'clockout.us' && !localTest) return;

  const notice = document.querySelector<HTMLElement>('[data-privacy-notice]');
  const dialog = document.querySelector<HTMLDialogElement>('[data-privacy-dialog]');
  const form = dialog?.querySelector<HTMLFormElement>('[data-privacy-form]');
  const analytics = form?.querySelector<HTMLInputElement>('[name=analytics]');
  const diagnostics = form?.querySelector<HTMLInputElement>('[name=diagnostics]');
  if (!notice || !dialog || !form || !analytics) return;

  const canonical = new URL(document.querySelector<HTMLLinkElement>('link[rel=canonical]')?.href ?? '/', page);
  if (localTest) {
    canonical.hostname = page.hostname;
    canonical.port = page.port;
    canonical.protocol = page.protocol;
  }
  const referrer = document.referrer;
  const release = document.body.dataset.analyticsRelease;
  const tallyFrame = document.querySelector<HTMLIFrameElement>('[data-tally] iframe');
  const eligibleForDiagnostics = diagnosticPaths.has(routePath(canonical.pathname)) && !page.search && !page.hash;
  let stored = readConsent();
  let current = stored ?? noConsent;
  let client: PostHog | undefined;
  let starting = false;
  let submitted = false;
  let enquiryAiSource: string | undefined;

  function updateAiVisit() {
    enquiryAiSource = rememberAiVisit(page, referrer, current.analytics && navigator.doNotTrack !== '1');
  }
  const mayRecord = () => current.diagnostics && eligibleForDiagnostics && !location.hash && !location.search;

  const showNotice = () => { notice.hidden = stored !== null; };
  const syncDialog = () => {
    analytics.checked = current.analytics;
    if (diagnostics) {
      diagnostics.checked = current.diagnostics;
      diagnostics.disabled = !current.analytics;
    }
  };

  const reportError = (code: string, source?: string, line?: number, column?: number) => {
    if (!current.analytics || !client) return;
    const error = new Error(code);
    error.stack = source ? 'Error: ' + code + '\n    at ' + source + ':' + line + ':' + column : 'Error: ' + code;
    client.captureException(error, { clockout_sanitized: true, error_code: code, release });
  };

  async function start() {
    if (!current.analytics || client || starting) return;
    starting = true;
    try {
      const { default: posthog } = await import('posthog-js');
      if (!current.analytics) return;
      client = posthog.init(projectToken, {
        api_host: requestedHost,
        autocapture: false,
        capture_dead_clicks: false,
        disable_conversations: true,
        disable_product_tours: true,
        capture_pageview: true,
        capture_pageleave: true,
        capture_exceptions: false,
        disable_session_recording: !mayRecord(),
        enable_heatmaps: mayRecord(),
        enable_recording_console_log: false,
        disable_surveys: true,
        disable_web_experiments: true,
        disable_external_dependency_loading: false,
        disable_capture_url_hashes: true,
        mask_personal_data_properties: true,
        capture_performance: {
          web_vitals: true,
          web_vitals_allowed_metrics: ['LCP', 'INP', 'CLS', 'FCP'],
          web_vitals_attribution: false,
          network_timing: false,
        },
        session_recording: {
          maskAllInputs: true,
          blockSelector: 'form, iframe, [data-replay-block]',
          recordCrossOriginIframes: false,
          captureJsonLd: false,
          recordHeaders: false,
          recordBody: false,
          maskCapturedNetworkRequestFn: (request) => {
            // The replay URL callback uses a name-only object. Discard real network entries.
            if (!request.name || Object.keys(request).length > 1) return null;
            const url = new URL(request.name, page);
            if (url.origin !== page.origin) return null;
            return { ...request, name: url.origin + url.pathname };
          },
        },
        person_profiles: 'never',
        persistence: 'localStorage',
        opt_out_persistence_by_default: true,
        cross_subdomain_cookie: false,
        secure_cookie: !localTest,
        save_referrer: false,
        save_campaign_params: false,
        ip: false,
        respect_dnt: true,
        opt_out_useragent_filter: localTest,
        request_batching: false,
        get_current_url: () => canonical.href,
        before_send: (event) => current.analytics && event
          ? filterEvent(event, canonical, page, referrer, mayRecord())
          : null,
        loaded: (sdk) => {
          // The site preference is the source of truth even after an SDK opt-out on a previous visit.
          if (current.analytics && sdk.has_opted_out_capturing() && navigator.doNotTrack !== '1') {
            sdk.opt_in_capturing();
          }
        },
      });
    } catch {
      // Measuring the site must never interrupt the site.
    } finally {
      starting = false;
    }
  }

  function applyConsent() {
    showNotice();
    updateAiVisit();
    if (!client) {
      void start();
      return;
    }

    const record = mayRecord();
    if (!record) client.stopSessionRecording();
    client.set_config({ enable_heatmaps: record, disable_session_recording: !record });
    if (!current.analytics) {
      client.opt_out_capturing();
      return;
    }
    if (navigator.doNotTrack !== '1' && client.has_opted_out_capturing()) {
      client.opt_in_capturing({ captureEventName: false });
    }
    if (record && navigator.doNotTrack !== '1') client.startSessionRecording();
  }

  function save(next: Consent) {
    stored = next;
    current = next;
    try {
      localStorage.setItem(preferenceKey, JSON.stringify(next));
    } catch {
      // Continue to respect the choice on this page when browser storage is unavailable.
    }
    if (dialog?.open) dialog.close();
    applyConsent();
  }

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return;
    if (event.target.closest('[data-privacy-open]')) {
      event.preventDefault();
      syncDialog();
      if (!dialog.open) dialog.showModal();
      return;
    }
    if (event.target.closest('[data-privacy-allow]')) {
      save({ analytics: true, diagnostics: false });
      return;
    }
    if (event.target.closest('[data-privacy-decline]')) {
      save(noConsent);
      return;
    }
    if (!current.analytics || !client) return;
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (routePath(canonical.pathname) === '/community') {
      const join = event.target.closest<HTMLAnchorElement>('a[data-community-join]');
      const placement = join?.dataset.communityJoin;
      if (placement) {
        client.capture(eventNames.communityJoin, { placement }, { transport: 'sendBeacon' });
        return;
      }
      const summary = event.target.closest<HTMLElement>('summary[data-community-resource], summary[data-community-faq]');
      if (summary?.parentElement instanceof HTMLDetailsElement && !summary.parentElement.open) {
        const resource = summary.dataset.communityResource;
        const faq = summary.dataset.communityFaq;
        if (resource) client.capture(eventNames.communityResource, { area: resource });
        if (faq) client.capture(eventNames.communityFaq, { area: faq });
        return;
      }
    }
    const anchor = event.target.closest('a[href]');
    if (!(anchor instanceof HTMLAnchorElement)) return;
    const clicked = contactClick(anchor, page);
    if (clicked) {
      const placement = anchor.closest('footer') ? 'footer' : anchor.closest('nav, header') ? 'navigation' : 'main';
      client.capture(clicked.name, { offer: clicked.offer, placement }, { transport: 'sendBeacon' });
    }
  }, { capture: true });

  analytics.addEventListener('change', () => {
    if (!diagnostics) return;
    if (!analytics.checked) diagnostics.checked = false;
    diagnostics.disabled = !analytics.checked;
  });
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    save({ analytics: analytics.checked, diagnostics: analytics.checked && diagnostics?.checked === true });
  });
  dialog.querySelector('[data-privacy-cancel]')?.addEventListener('click', () => dialog.close());
  window.addEventListener('storage', (event) => {
    if (event.key !== preferenceKey && event.key !== null) return;
    stored = readConsent();
    current = stored ?? noConsent;
    if (dialog.open) syncDialog();
    applyConsent();
  });
  window.addEventListener('hashchange', () => {
    if (client && !mayRecord()) {
      client.stopSessionRecording();
      client.set_config({ enable_heatmaps: false, disable_session_recording: true });
    }
  });

  if (tallyFrame) {
    window.addEventListener('message', (event) => {
      if (!current.analytics || !client || submitted || !isTallySubmission(event, tallyFrame)) return;
      submitted = true;
      client.capture(eventNames.enquiry, {
        offer: offerFrom(new URL(tallyFrame.src)),
        ai_source: enquiryAiSource,
      });
    });
  }
  document.addEventListener('clockout:newsletter-requested', () => {
    if (current.analytics) client?.capture(eventNames.newsletter, { area: routePath(page.pathname) === '/blog' ? 'blog' : 'footer' }, { transport: 'sendBeacon' });
  });
  document.addEventListener('clockout:newsletter-unavailable', () => reportError('newsletter_unavailable'));
  window.addEventListener('error', (event) => {
    const source = productionSource(event.filename, page.origin);
    if (source && event.lineno > 0) reportError('site_script_error', source, event.lineno, event.colno || 1);
  });
  window.addEventListener('unhandledrejection', (event) => {
    if (!(event.reason instanceof Error)) return;
    const frames = event.reason.stack?.matchAll(/(https?:\/\/[^\s()]+?\.js)(?:\?[^\s():]*)?:(\d+):(\d+)/g) ?? [];
    for (const [, filename, line, column] of frames) {
      const source = productionSource(filename, page.origin);
      if (!source) continue;
      reportError('site_promise_rejection', source, Number(line), Number(column));
      break;
    }
  });

  applyConsent();
}
