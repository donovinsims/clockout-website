/* Interaction layer. Everything here is progressive: the markup works
   without it, and nothing depends on measured text or timed repairs. */

import { mountCalc } from './calc';

const $ = <T extends Element>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) => [...root.querySelectorAll<T>(sel)];
const inertWhen = (el: Element | null, on: boolean) => el?.toggleAttribute('inert', on);

/* ---------------- navigation ---------------- */

function nav() {
  const root = $<HTMLElement>('[data-nav]');
  if (!root) return;

  const panel = $<HTMLElement>('#tslNavPanel', root);
  const toggle = $<HTMLButtonElement>('.tsl-nav_toggle', root);
  if (!panel || !toggle) return;

  function setPanelOpen(isOpen: boolean) {
    root!.classList.toggle('is-open', isOpen);
    inertWhen(panel, !isOpen);
    panel?.setAttribute('aria-hidden', String(!isOpen));
    toggle?.setAttribute('aria-expanded', String(isOpen));
    toggle?.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setPanelOpen(!root.classList.contains('is-open')));
  root.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || !root.classList.contains('is-open')) return;
    setPanelOpen(false);
    toggle.focus();
  });
  // Reset the mobile state when the desktop navigation becomes visible.
  const desktopNav = $<HTMLElement>('.tsl-dd', root);
  if (desktopNav) {
    new ResizeObserver(() => {
      if (desktopNav.getClientRects().length) setPanelOpen(false);
    }).observe(root);
  }
}

/* ---------------- FAQ ---------------- */

function faq() {
  for (const item of $$<HTMLElement>('.tsl-faq_item')) {
    const btn = $<HTMLButtonElement>('.tsl-faq_q', item);
    if (!btn) continue;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
      const answer = $<HTMLElement>('.tsl-faq_a', item);
      if (answer) answer.hidden = !isOpen;
    });
  }
}

/* ---------------- newsletter ---------------- */

/* The bridge Worker adds the address to the Sequenzy list with double opt-in
   and silently drops any request that fills its hidden trap fields. */
const NEWSLETTER_ENDPOINT = 'https://whop-kit-bridge.emaildonovin.workers.dev/subscribe';
const NEWSLETTER_DOWN = 'The signup service is unavailable for a moment. Try again, or email donovin@clockout.us.';

function newsletter() {
  const forms = $$<HTMLFormElement>('[data-newsletter]');
  for (const [i, form] of forms.entries()) {
    const email = $<HTMLInputElement>('input[type="email"]', form);
    const status = $<HTMLElement>('[data-status]', form);
    const button = $<HTMLButtonElement>('button[type="submit"]', form);
    if (!email || !status || !button) continue;
    let pending = false;

    // Announce the outcome with the field it belongs to.
    status.id = `newsletter-status-${i + 1}`;
    email.setAttribute('aria-describedby', status.id);

    const report = (message: string, error = false) => {
      status.textContent = message;
      status.classList.toggle('is-error', error);
    };
    const invalidEmail = () => {
      report('That email doesn’t look right — check it and try again.', true);
      email.setAttribute('aria-invalid', 'true');
      email.focus();
    };
    const field = (name: string) => $<HTMLInputElement>(`[name="${name}"]`, form)?.value ?? '';

    email.addEventListener('input', () => {
      email.removeAttribute('aria-invalid');
      if (status.classList.contains('is-error')) report('');
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (pending) return;
      const value = email.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) || value.length > 254) {
        invalidEmail();
        return;
      }
      email.removeAttribute('aria-invalid');
      pending = true;
      button.disabled = true;
      form.setAttribute('aria-busy', 'true');
      report('One moment…');
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      try {
        const res = await fetch(NEWSLETTER_ENDPOINT, {
          method: 'POST',
          signal: controller.signal,
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: value,
            website: field('website'),
            company: field('company'),
            title: field('title'),
          }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.ok === true) {
          if (!field('website') && !field('company') && !field('title')) {
            document.dispatchEvent(new Event('clockout:newsletter-requested'));
          }
          report('Almost done — check your inbox and click the confirmation link.');
          form.reset();
        } else if (res.status === 400) {
          invalidEmail();
        } else if (res.status === 429) {
          report('Too many attempts. Wait a minute, then try again.', true);
        } else {
          document.dispatchEvent(new Event('clockout:newsletter-unavailable'));
          report(NEWSLETTER_DOWN, true);
        }
      } catch {
        document.dispatchEvent(new Event('clockout:newsletter-unavailable'));
        report(NEWSLETTER_DOWN, true);
      } finally {
        clearTimeout(timer);
        pending = false;
        form.removeAttribute('aria-busy');
        button.disabled = false;
      }
    });
  }
}



/* ---------------- article table of contents ---------------- */

function toc() {
  const links = $$<HTMLAnchorElement>('[data-toc] a');
  if (!links.length) return;
  const targets = links
    .map((a) => {
      const id = a.getAttribute('href')?.slice(1);
      const el = id ? document.getElementById(id) : null;
      return el ? { link: a, el } : null;
    })
    .filter(Boolean) as { link: HTMLAnchorElement; el: HTMLElement }[];

  if (!('IntersectionObserver' in window) || !targets.length) return;
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        const hit = targets.find((t) => t.el === entry.target);
        if (!hit) continue;
        for (const t of targets) t.link.classList.toggle('is-active', t === hit);
      }
    },
    { rootMargin: '-20% 0px -70% 0px', threshold: 0 }
  );
  for (const t of targets) io.observe(t.el);
}

/* ---------------- copy to clipboard ---------------- */

function copyBlocks() {
  for (const btn of $$<HTMLButtonElement>('[data-copy]')) {
    btn.addEventListener('click', async () => {
      const block = btn.closest('[data-copy-block]');
      const node = block?.querySelector<HTMLElement>('[data-copy-text]');
      if (!node) return;
      const label = btn.textContent;
      try {
        await navigator.clipboard.writeText(node.innerText);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      btn.textContent = 'Copied';
      window.setTimeout(() => {
        btn.textContent = label;
      }, 1600);
    });
  }
}

/* ---------------- article tables ---------------- */

/* Tables in a phone column keep a readable cell width and scroll inside
   their own box. The cue only exists when the table really is clipped. */
function tableScroll() {
  for (const table of $$<HTMLTableElement>('.prose table')) {
    if (table.closest('.table_scroll')) continue;
    const wrap = document.createElement('div');
    const box = document.createElement('div');
    const cue = document.createElement('span');
    wrap.className = 'table_scroll';
    box.className = 'table_scroll_box';
    box.tabIndex = 0;
    box.setAttribute('role', 'region');
    box.setAttribute('aria-label', 'Table, scrolls sideways');
    cue.className = 'table_cue';
    cue.setAttribute('aria-hidden', 'true');
    cue.textContent = 'Scroll →';
    table.replaceWith(wrap);
    box.append(table);
    wrap.append(cue, box);

    const sync = () => {
      const overflow = box.scrollWidth - box.clientWidth > 1;
      wrap.classList.toggle('is-scrollable', overflow);
      wrap.classList.toggle(
        'is-end',
        !overflow || box.scrollLeft + box.clientWidth >= box.scrollWidth - 2
      );
    };
    box.addEventListener('scroll', sync, { passive: true });
    if (typeof ResizeObserver === 'function') new ResizeObserver(sync).observe(box);
    else window.addEventListener('resize', sync, { passive: true });
    sync();
  }
}

function boot() {
  nav();
  faq();
  newsletter();
  toc();
  tableScroll();
  mountCalc();
  copyBlocks();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
