/* Funnel measurement, off unless the site is built with PUBLIC_GA4_ID.
   Two events only, both observable from the page itself:
   - cta_click   : a real click on a .tsl-btn link
   - form_submit : a verified Tally.FormSubmitted postMessage from the
                   Clockout free-look form, not a click or an iframe load
   There is deliberately no generate_lead: a submission is not a qualified
   lead, and the site has no evidence that it is one. */

const id = import.meta.env.PUBLIC_GA4_ID as string | undefined;
const TALLY_ORIGIN = 'https://tally.so';
const TALLY_FORM_ID = 'e5QDAO';

export function initAnalytics() {
  if (!id) return;
  if (document.querySelector('script[data-ga4]')) return;

  const script = document.createElement('script');
  script.async = true;
  script.dataset.ga4 = 'true';
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(script);

  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer || [];
  const gtag = (...args: unknown[]) => {
    w.dataLayer!.push(args);
  };
  w.gtag = gtag;

  gtag('js', new Date());
  gtag('config', id);

  document.addEventListener('click', (event) => {
    const target = event.target as Element | null;
    const link = target?.closest?.('a.tsl-btn') as HTMLAnchorElement | null;
    if (!link) return;
    gtag('event', 'cta_click', {
      label: (link.textContent ?? '').trim().slice(0, 60),
      href: link.getAttribute('href') ?? '',
      page: location.pathname,
    });
  });

  /* Tally embeds are cross-origin iframes. The only supported signals are
     its postMessage events; focus/pointer listeners on the wrapper cannot
     see anything that happens inside the form. */
  let submitted = false;
  window.addEventListener('message', (event) => {
    if (event.origin !== TALLY_ORIGIN) return;
    if (typeof event.data !== 'string' || !event.data.includes('Tally.FormSubmitted')) return;

    let parsed: { payload?: { formId?: string }; formId?: string } | null = null;
    try {
      parsed = JSON.parse(event.data) as { payload?: { formId?: string }; formId?: string };
    } catch {
      return;
    }
    const formId = parsed?.payload?.formId ?? parsed?.formId;
    if (formId !== TALLY_FORM_ID) return;
    if (submitted) return;

    submitted = true;
    gtag('event', 'form_submit', {
      page: location.pathname,
      form: 'free_look',
    });
  });
}
