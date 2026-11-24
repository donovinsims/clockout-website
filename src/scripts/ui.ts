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

  const dd = $<HTMLElement>('[data-dd]', root);
  const drop = $<HTMLElement>('[data-dd-drop]', root);
  const panel = $<HTMLElement>('#tslNavPanel', root);
  const buttons = $$<HTMLButtonElement>('.tsl-dd_item', root);
  const panels = $$<HTMLElement>('.tsl-dd_panel', root);
  const hl = $<HTMLElement>('.tsl-dd_hl', root);
  let open: string | null = null;
  let closeTimer = 0;
  let suppressFocusOpen = false;

  /* The mobile panel is collapsed by CSS and inert. `inert` is missing in
     Safari <17, so aria-hidden plus the stylesheet's visibility switch are
     what keep the collapsed links out of the tab order there. */
  function setPanelOpen(isOpen: boolean) {
    if (!panel) return;
    inertWhen(panel, !isOpen);
    if (isOpen) panel.removeAttribute('aria-hidden');
    else panel.setAttribute('aria-hidden', 'true');
  }

  for (const p of panels) inertWhen(p, true);
  for (const list of $$('.tsl-dd_mlist', root)) inertWhen(list, true);
  setPanelOpen(false);

  function highlight(btn: HTMLButtonElement | null) {
    if (!hl || !btn) return;
    hl.style.transform = `translateX(${btn.offsetLeft}px)`;
    hl.style.width = `${btn.offsetWidth}px`;
    hl.classList.add('is-glide', 'is-on');
  }

  function showPanel(id: string) {
    const panel = panels.find((p) => p.dataset.panel === id);
    const btn = buttons.find((b) => b.dataset.item === id);
    if (!panel || !btn || !drop) return;
    open = id;
    for (const p of panels) {
      const on = p === panel;
      p.classList.toggle('is-on', on);
      p.setAttribute('aria-hidden', String(!on));
      inertWhen(p, !on);
    }
    for (const b of buttons) b.setAttribute('aria-expanded', String(b === btn));
    const skin = $<HTMLElement>('.tsl-dd_skin', drop);
    const width = panel.offsetWidth;
    const height = panel.offsetHeight;
    if (skin) {
      skin.style.width = `${width}px`;
      skin.style.height = `${height}px`;
    }
    drop.style.width = `${width}px`;
    drop.style.height = `${height}px`;
    /* offsetLeft is measured against .tsl-dd, but the drop is positioned
       against .tsl-nav_inner, so the two numbers were never in the same
       coordinate space. Measure both against the drop's own container. */
    const container = drop.offsetParent as HTMLElement | null;
    const origin = container ? container.getBoundingClientRect().left : 0;
    drop.style.transform = `translateX(${btn.getBoundingClientRect().left - origin}px)`;
    drop.classList.add('is-open');
    highlight(btn);
  }

  function hide() {
    open = null;
    drop?.classList.remove('is-open');
    for (const p of panels) {
      p.classList.remove('is-on');
      p.setAttribute('aria-hidden', 'true');
      inertWhen(p, true);
    }
    for (const b of buttons) b.setAttribute('aria-expanded', 'false');
    hl?.classList.remove('is-on');
  }

  function scheduleHide() {
    clearTimeout(closeTimer);
    closeTimer = window.setTimeout(hide, 180);
  }
  function cancelHide() {
    clearTimeout(closeTimer);
  }

  for (const btn of buttons) {
    btn.addEventListener('pointerenter', () => {
      cancelHide();
      if (btn.dataset.item) showPanel(btn.dataset.item);
    });
    btn.addEventListener('focus', () => {
      if (suppressFocusOpen) return;
      if (btn.dataset.item) showPanel(btn.dataset.item);
    });
    btn.addEventListener('click', () => {
      const id = btn.dataset.item!;
      if (open === id) hide();
      else showPanel(id);
    });
  }

  dd?.addEventListener('pointerleave', scheduleHide);
  drop?.addEventListener('pointerenter', cancelHide);
  drop?.addEventListener('pointerleave', scheduleHide);

  /* Focus can move from a trigger into the drop, and the drop is a sibling of
     the menu rather than a child. Check both subtrees before closing, or
     tabbing into a panel would dismiss it. */
  root.addEventListener('focusout', (e) => {
    if (!open) return;
    const next = e.relatedTarget as Node | null;
    if (next && (dd?.contains(next) || drop?.contains(next))) return;
    hide();
  });

  /* The panel is placed from measured geometry, so a resize while it is open
     would leave it under the wrong trigger. Re-anchor instead of hiding it. */
  window.addEventListener('resize', () => {
    if (open) showPanel(open);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (open) {
      const active = buttons.find((b) => b.dataset.item === open) ?? buttons[0];
      hide();
      // Returning focus to a trigger must not reopen the panel it just closed.
      suppressFocusOpen = true;
      active?.focus();
      requestAnimationFrame(() => {
        suppressFocusOpen = false;
      });
    }
  });
  document.addEventListener('click', (e) => {
    if (!open) return;
    const t = e.target as Node;
    if (!root.contains(t)) hide();
  });

  /* mobile */
  const toggle = $<HTMLButtonElement>('.tsl-nav_toggle', root);
  toggle?.addEventListener('click', () => {
    const isOpen = root.classList.toggle('is-open');
    setPanelOpen(isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
  });

  for (const row of $$<HTMLButtonElement>('.tsl-dd_mrow', root)) {
    row.addEventListener('click', () => {
      const list = row.nextElementSibling as HTMLElement | null;
      const wasOpen = row.getAttribute('aria-expanded') === 'true';
      row.setAttribute('aria-expanded', String(!wasOpen));
      list?.classList.toggle('is-open', !wasOpen);
      list?.setAttribute('aria-hidden', String(wasOpen));
      inertWhen(list, wasOpen);
    });
  }

  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('is-open')) {
      root.classList.remove('is-open');
      setPanelOpen(false);
      toggle?.setAttribute('aria-expanded', 'false');
      toggle?.setAttribute('aria-label', 'Open menu');
      toggle?.focus();
    }
  });
}

/* ---------------- FAQ ---------------- */

function faq() {
  for (const item of $$<HTMLElement>('.tsl-faq_item')) {
    const btn = $<HTMLButtonElement>('.tsl-faq_q', item);
    if (!btn) continue;
    btn.addEventListener('click', () => {
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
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
          report('Almost done — check your inbox and click the confirmation link.');
          form.reset();
        } else if (res.status === 400) {
          invalidEmail();
        } else if (res.status === 429) {
          report('Too many attempts. Wait a minute, then try again.', true);
        } else {
          report(NEWSLETTER_DOWN, true);
        }
      } catch {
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

/* ---------------- example workflow inspector ---------------- */

function inspector() {
  const root = $<HTMLElement>('[data-inspector]');
  if (!root) return;
  const rows = $$<HTMLButtonElement>('[data-trace-row]', root);
  const title = $<HTMLElement>('[data-trace-title]', root);
  const owner = $<HTMLElement>('[data-trace-owner]', root);
  const ms = $<HTMLElement>('[data-trace-ms]', root);
  const what = $<HTMLElement>('[data-trace-what]', root);
  if (!rows.length || !title) return;

  /* Arm the bars only when JS is here to finish the reveal; without this
     class they stay at full width, so a blocked script cannot erase them. */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('is-armed');
    requestAnimationFrame(() => {
      requestAnimationFrame(() => root.classList.add('is-ready'));
    });
  }

  function select(row: HTMLButtonElement) {
    for (const r of rows) {
      const on = r === row;
      r.classList.toggle('is-active', on);
      r.setAttribute('aria-pressed', String(on));
    }
    title.textContent = row.dataset.h || '';
    if (owner) owner.textContent = row.dataset.owner || '';
    if (ms) ms.textContent = row.dataset.ms || '';
    if (what) what.textContent = row.dataset.what || '';
  }

  for (const row of rows) row.addEventListener('click', () => select(row));
}

/* ---------------- stack highlight ---------------- */

function stack() {
  const list = $<HTMLElement>('[data-stack]');
  if (!list) return;
  const items = $$<HTMLElement>('[data-stack-item]', list);
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    for (const item of items) item.classList.add('is-active');
    return;
  }

  const setActive = (n: number) => {
    for (const [i, item] of items.entries()) item.classList.toggle('is-active', i === n);
  };

  const io = new IntersectionObserver(
    (entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting);
      // Between steps no item intersects the reading band; keep the last one
      // active instead of clearing every number.
      if (!visible.length) return;
      const item = visible[visible.length - 1].target as HTMLElement;
      setActive(items.indexOf(item));
    },
    { rootMargin: '-40% 0px -40% 0px', threshold: 0 }
  );
  for (const item of items) io.observe(item);
  // The first step is the resting state until the reader scrolls one into
  // view; without it, the list has no active step at the top.
  setActive(0);
}

/* ---------------- copy to clipboard ---------------- */

function copyBlocks() {
  for (const btn of $$<HTMLButtonElement>('[data-copy]')) {
    const label = btn.textContent ?? 'Copy';
    let resetTimer = 0;
    btn.addEventListener('click', async () => {
      const block = btn.closest('[data-copy-block]');
      const node = block?.querySelector<HTMLElement>('[data-copy-text]');
      if (!node) return;
      let copied = true;
      try {
        await navigator.clipboard.writeText(node.innerText);
      } catch {
        copied = false;
        // The write failed, so select the text for a manual copy and report
        // the failure. Never show a success label for a copy that did not happen.
        const range = document.createRange();
        range.selectNodeContents(node);
        const sel = window.getSelection();
        sel?.removeAllRanges();
        sel?.addRange(range);
      }
      clearTimeout(resetTimer);
      btn.textContent = copied ? 'Copied' : 'Copy failed';
      resetTimer = window.setTimeout(() => {
        btn.textContent = label;
      }, 1600);
    });
  }
}

/* ---------------- footer clock ---------------- */

function clock() {
  const el = $<HTMLElement>('[data-clock]');
  if (!el) return;
  const tick = () => {
    try {
      el.textContent = new Intl.DateTimeFormat('en-US', {
        timeZone: 'America/Chicago',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      el.textContent = '';
    }
  };
  tick();
  setInterval(tick, 1000);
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
    if ('ResizeObserver' in window) new ResizeObserver(sync).observe(box);
    else window.addEventListener('resize', sync, { passive: true });
    sync();
  }
}

function boot() {
  nav();
  faq();
  newsletter();
  toc();
  inspector();
  stack();
  tableScroll();
  clock();
  mountCalc();
  copyBlocks();
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
