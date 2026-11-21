/* Funnel measurement, off unless the site is built with PUBLIC_GA4_ID.
   Two events only, both observable from the page itself:
   - cta_click  : a real click on a .tsl-btn link
   - form_start : the first interaction inside the Tally embed container
   There is deliberately no generate_lead: the Tally iframe exposes no
   completion signal, and a click or an iframe load is not a submission. */

const id = import.meta.env.PUBLIC_GA4_ID as string | undefined;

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

  const form = document.querySelector('[data-tally]');
  if (!form) return;
  let started = false;
  const start = () => {
    if (started) return;
    started = true;
    gtag('event', 'form_start', { page: location.pathname });
  };
  form.addEventListener('focusin', start, { once: true });
  form.addEventListener('pointerdown', start, { once: true });
}
