/* Scoped refinements for the reviewed surfaces. No form is submitted here. */
(function () {
  'use strict';
  var path = location.pathname.replace(/\/$/, '') || '/';
  var servicePage = ['/', '/services', '/how-it-works', '/about', '/contact'].indexOf(path) !== -1;
  if (servicePage) document.body.classList.add('co-service-site');
  if (path === '/services') document.body.classList.add('co-page-services');
  function visible(el) {
    var bounds = el.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return false;
    if (el.checkVisibility) return el.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true });
    var s = getComputedStyle(el);
    return s.visibility !== 'hidden' && s.display !== 'none';
  }
  function skipLink() {
    var target = Array.prototype.find.call(document.querySelectorAll('main'), visible) || Array.prototype.find.call(document.querySelectorAll('h1'), visible);
    if (!target) return;
    if (!target.id) target.id = 'co-main-content';
    target.setAttribute('tabindex', '-1');
    var link = document.querySelector('.tsl-skip,.co-skip-link');
    if (!link) {
      link = document.createElement('a');
      link.className = 'co-skip-link';
      link.textContent = 'Skip to content';
      document.body.insertBefore(link, document.body.firstChild);
    }
    link.classList.add('co-skip-link');
    link.href = '#' + target.id;
  }
  function pageNav() {
    if (path !== '/') return;
    var hero = document.querySelector('[data-framer-name="Hero"]');
    if (!hero) return;
    var items = [['The Math','The math'],['Blueprints','Services'],['Pricing','Working together'],['FAQ','Questions']];
    var nav = document.querySelector('.co-page-nav');
    if (!nav) { nav = document.createElement('nav'); nav.className = 'co-page-nav'; nav.setAttribute('aria-label', 'On this page'); hero.parentElement.insertBefore(nav, hero.nextSibling); }
    items.forEach(function (item, i) {
      var section = document.querySelector('[data-framer-name="' + item[0] + '"]');
      if (!section) return;
      if (!section.id) section.id = 'co-section-' + i;
      var link = nav.querySelector('[data-section="' + i + '"]');
      if (!link) { link = document.createElement('a'); link.dataset.section = i; link.textContent = item[1]; nav.appendChild(link); }
      link.href = '#' + section.id;
    });
  }
  function tally() {
    var frame = document.querySelector('.co-tally iframe');
    if (!frame) return;
    if (window.Tally && window.Tally.loadEmbeds) { window.Tally.loadEmbeds(); return; }
    if (document.getElementById('co-tally-embed-helper')) return;
    var script = document.createElement('script');
    script.id = 'co-tally-embed-helper';
    script.src = 'https://tally.so/widgets/embed.js';
    script.async = true;
    script.onload = function () { if (window.Tally) window.Tally.loadEmbeds(); };
    document.head.appendChild(script);
  }
  function comparison() {
    if (path !== '/how-it-works' || document.querySelector('.co-comparison')) return;
    var source = document.querySelector('[data-framer-name="Table [reveal]"]');
    var inner = source && source.querySelector('[data-framer-name="Table Inner"]');
    if (!inner) return;
    var head = inner.querySelector('[data-framer-name="Head Row"]');
    if (!head || head.children.length !== 4) return;
    var region = document.createElement('div');
    region.className = 'co-comparison';
    var hint = document.createElement('p');
    hint.className = 'co-comparison-hint';
    hint.textContent = 'Scroll to compare all three steps.';
    var scroll = document.createElement('div');
    scroll.className = 'co-comparison-scroll';
    scroll.setAttribute('role', 'region');
    scroll.setAttribute('aria-label', 'Compare the free look, diagnosis, and implementation');
    scroll.tabIndex = 0;
    var table = document.createElement('table');
    table.className = 'co-comparison-table';
    var thead = table.createTHead(), hr = thead.insertRow();
    Array.prototype.forEach.call(head.children, function (cell) {
      var th = document.createElement('th'); th.scope = 'col'; th.textContent = cell.innerText.trim(); hr.appendChild(th);
    });
    var tbody = table.createTBody(), rows = 0;
    Array.prototype.forEach.call(inner.children, function (group) {
      var name = group.getAttribute('data-framer-name');
      if (name === 'Group Row') {
        var row = tbody.insertRow(); row.className = 'co-comparison-group';
        var label = document.createElement('th'); label.colSpan = 4; label.scope = 'rowgroup'; label.textContent = group.innerText.trim(); row.appendChild(label);
      }
      if (name !== 'Group Body') return;
      Array.prototype.forEach.call(group.querySelectorAll('[data-framer-name="Row"]'), function (oldRow) {
        if (oldRow.children.length !== 4) return;
        var row = tbody.insertRow();
        Array.prototype.forEach.call(oldRow.children, function (cell, i) {
          var text = cell.innerText.trim().replace(/^(Free look|Diagnosis|Implementation):\s*/i, '');
          var newCell = document.createElement(i ? 'td' : 'th');
          if (!i) newCell.scope = 'row';
          newCell.textContent = text; row.appendChild(newCell);
        });
        rows++;
      });
    });
    if (!rows) return;
    scroll.appendChild(table); region.appendChild(hint); region.appendChild(scroll);
    source.parentElement.insertBefore(region, source);
    source.classList.add('co-comparison-source');
  }
  function typography() {
    document.querySelectorAll('p,label,small,time,a,button,h4,[data-framer-component-type="RichTextContainer"] span').forEach(function (el) {
      if (!visible(el) || el.closest('svg,.co-skip-link') || !el.textContent.trim()) return;
      var s = getComputedStyle(el), size = parseFloat(s.fontSize);
      if (size < 12) el.classList.add('co-microcopy');
      else if (el.tagName === 'P' && size < 16 && el.textContent.trim().length > 80) el.classList.add('co-bodycopy');
    });
    document.querySelectorAll('a,button,input,select,textarea').forEach(function (el) {
      if (!visible(el) || el.closest('svg') || el.type === 'hidden' || el.closest('.newsletter-honeypot')) return;
      if (el.tagName === 'A' && el.closest('p,li') && !el.closest('footer,.pv-nav')) return;
      el.classList.add('co-tap');
    });
  }
  function luminance(rgb) {
    var values = rgb.map(function (n) { n /= 255; return n <= .04045 ? n / 12.92 : Math.pow((n + .055) / 1.055, 2.4); });
    return values[0] * .2126 + values[1] * .7152 + values[2] * .0722;
  }
  function color(text) { var n = text.match(/[\d.]+/g); return n && n.length >= 3 ? n.map(Number) : null; }
  function contrast() {
    document.querySelectorAll('p,label,small,time,a,button,h1,h2,h3,h4,span').forEach(function (el) {
      if (!visible(el) || el.closest('svg,.co-skip-link,.co-banner,.availability-announcement') || el.disabled || el.getAttribute('aria-disabled') === 'true') return;
      if (!Array.prototype.some.call(el.childNodes, function (n) { return n.nodeType === 3 && n.textContent.trim(); })) return;
      var s = getComputedStyle(el), fg = color(s.color), bg = null, n = el, imageSurface = false;
      if (!fg || parseFloat(s.opacity) < .9) return;
      while (n && !bg) {
        var surface = getComputedStyle(n);
        if (surface.backgroundImage !== 'none') { imageSurface = true; break; }
        var c = color(surface.backgroundColor);
        if (c && (c.length === 3 || c[3] >= .95)) bg = c;
        n = n.parentElement;
      }
      if (imageSurface) return;
      bg = bg || [255, 255, 255];
      var f = luminance(fg), b = luminance(bg), ratio = (Math.max(f, b) + .05) / (Math.min(f, b) + .05);
      var large = parseFloat(s.fontSize) >= 24 || (parseFloat(s.fontSize) >= 18.66 && parseInt(s.fontWeight, 10) >= 700);
      if (ratio < (large ? 3 : 4.5)) el.classList.add(b > .35 ? 'co-contrast-light' : 'co-contrast-dark');
    });
  }
  function quietLayout() {
    if (!servicePage) return;
    document.querySelectorAll('[data-framer-name="Buttons"]').forEach(function (el) { el.classList.add('co-mobile-actions'); });
    document.querySelectorAll('footer [data-framer-name="Wordmark"]').forEach(function (el) { el.classList.add('co-decorative-stage'); });
    document.querySelectorAll('footer [data-framer-name="Footer Base"] > *').forEach(function (el) {
      if (!el.textContent.trim() && !el.querySelector('img,input,button,a')) el.classList.add('co-empty-footer-cell');
    });
    document.querySelectorAll('.tsl-marquee_track').forEach(function (track) {
      var towns = [];
      Array.prototype.forEach.call(track.children, function (el) {
        var town = el.textContent.trim().toLowerCase();
        if (towns.indexOf(town) !== -1) el.classList.add('co-redundant-glyph');
        else towns.push(town);
      });
    });
    if (path === '/') {
      var heading = Array.prototype.find.call(document.querySelectorAll('h2'), function (el) { return /Know what improved/.test(el.textContent); });
      if (heading) {
        var panel = heading.closest('[data-framer-name="Measurement"]');
        if (!panel) { panel = heading.closest('[data-framer-name="Container"]'); panel = panel && panel.parentElement; }
        if (panel) panel.classList.add('co-measure-panel');
      }
    }
    if (path === '/contact' && document.querySelector('.co-tally iframe')) {
      document.querySelectorAll('form,[data-framer-name="Contact Form"]').forEach(function (el) {
        if (!el.closest('footer,header') && !el.querySelector('.co-tally') && el.querySelector('input,textarea,select')) el.classList.add('co-native-contact-form');
      });
      document.querySelectorAll('p').forEach(function (el) {
        if (/about two minutes to fill in\./i.test(el.textContent) && !el.closest('iframe')) el.classList.add('co-duplicate-instruction');
      });
    }
  }
  function run() {
    path = location.pathname.replace(/\/$/, '') || '/';
    servicePage = ['/', '/services', '/how-it-works', '/about', '/contact'].indexOf(path) !== -1;
    document.body.classList.toggle('co-service-site', servicePage);
    document.body.classList.toggle('co-page-services', path === '/services');
    skipLink(); pageNav(); tally(); comparison(); quietLayout(); typography(); contrast();
  }
  function start() {
    run(); [900,2200,4500,7000].forEach(function (ms) { setTimeout(run, ms); });
    // React may mount a section after the initial load or a breakpoint change.
    // Observe element insertions only; clock/counter text and style changes are ignored.
    var pending;
    var observer = new MutationObserver(function (records) {
      var inserted = records.some(function (record) {
        return Array.prototype.some.call(record.addedNodes, function (node) { return node.nodeType === 1; });
      });
      if (!inserted) return;
      clearTimeout(pending); pending = setTimeout(run, 250);
    });
    observer.observe(document.querySelector('#main') || document.querySelector('main') || document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
  var resize;
  addEventListener('resize', function () { clearTimeout(resize); resize = setTimeout(run, 300); }, { passive: true });
})();
