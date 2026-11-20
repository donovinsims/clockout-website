/* Purposeful enhancement only: content is readable before this runs. */
(function () {
  'use strict';
  var reduced = matchMedia('(prefers-reduced-motion: reduce)');
  var steps = Array.from(document.querySelectorAll('.tsl-stack_item'));
  var layers = Array.from(document.querySelectorAll('.tsl-stack_visual [data-k]'));
  var progressFill = null;
  if (steps.length) {
    var list = document.querySelector('.tsl-stack_list');
    if (list) {
      var bar = document.createElement('div');
      bar.className = 'tsl-stack_progress';
      bar.setAttribute('aria-hidden', 'true');
      bar.innerHTML = '<i></i>';
      list.insertBefore(bar, list.firstChild);
      progressFill = bar.querySelector('i');
    }
  }
  function updateMethod() {
    if (!steps.length) return;
    var active = 0;
    var closest = Infinity;
    steps.forEach(function (step, i) {
      var distance = Math.abs(step.getBoundingClientRect().top - innerHeight * 0.35);
      if (distance < closest) { closest = distance; active = i; }
    });
    steps.forEach(function (step, i) { step.classList.toggle('is-active', i === active); });
    layers.forEach(function (layer, i) { layer.classList.toggle('is-current', i === active); });
    if (progressFill) progressFill.style.transform = 'scaleX(' + ((active + 1) / steps.length) + ')';
  }
  var scheduled = false;
  addEventListener('scroll', function () {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(function () { scheduled = false; updateMethod(); });
  }, { passive: true });
  updateMethod();
  // Cards remain visible. A brief border cue sequences their reading order.
  if (!reduced.matches && 'IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('reading-order');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.2 });
    document.querySelectorAll('[data-framer-name*="[cards]"], .tsl-fl').forEach(function (group) { observer.observe(group); });
  }
})();

/* Footer wordmark: the cubes assemble in the framework's three stages —
   Audit (CLO), Optimize (CKO), Automate (UT) — and the stage words land
   with their letters. Static by default; plays once when scrolled into
   view; the button replays it. It demonstrates the method, not decoration. */
(function () {
  'use strict';
  var wrap = document.querySelector('.co-wordmark-wrap');
  if (!wrap || !wrap.querySelector('.co-wordmark')) return;
  var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  var row = document.createElement('div');
  row.className = 'co-animate-row';
  var words = document.createElement('p');
  words.className = 'co-fw';
  words.setAttribute('aria-hidden', 'true');
  words.innerHTML = '<span>Audit</span><i>·</i><span>Optimize</span><i>·</i><span>Automate</span>';
  var btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'co-animate-btn';
  btn.textContent = 'Animate the Clockout cubes';
  row.appendChild(words);
  row.appendChild(btn);
  wrap.appendChild(row);

  function play() {
    if (reduced) return;
    wrap.classList.remove('co-enter');
    void wrap.offsetWidth;
    wrap.classList.add('co-enter');
  }
  btn.addEventListener('click', play);
  if (!reduced && 'IntersectionObserver' in window) {
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        play();
        seen.disconnect();
      });
    }, { threshold: 0.35 });
    seen.observe(wrap);
  }
})();

/* Counters: the site's hard facts, counted up once when they arrive.
   The final values are the HTML itself; reduced motion leaves them be. */
(function () {
  'use strict';
  var counters = Array.from(document.querySelectorAll('[data-counter]'));
  if (!counters.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      io.unobserve(entry.target);
      var target = parseInt(entry.target.getAttribute('data-counter'), 10);
      if (!isFinite(target)) return;
      var start = null;
      function tick(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / 800, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        entry.target.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.4 });
  counters.forEach(function (c) { io.observe(c); });
})();

/* The Math: one missed job x your average job, from the visitor's own
   numbers. Nothing is pre-filled; empty boxes show the formula instead. */
(function () {
  'use strict';
  var job = document.getElementById('math-job');
  var missed = document.getElementById('math-missed');
  var out = document.getElementById('math-out');
  if (!job || !missed || !out) return;
  var fallback = out.textContent;
  function fmt(n) { return '$' + Math.round(n).toLocaleString('en-US'); }
  function num(el) { return parseFloat(String(el.value).replace(/[^0-9.]/g, '')); }
  function run() {
    var j = num(job), m = num(missed);
    if (!isFinite(j) || !isFinite(m) || j <= 0 || m <= 0) { out.textContent = fallback; return; }
    var month = j * m;
    out.textContent = '≈ ' + fmt(month) + ' a month · ≈ ' + fmt(month * 12) + ' a year in work that never got booked. Your estimate, not a promise.';
  }
  [job, missed].forEach(function (el) { el.addEventListener('input', run); });
})();

/* Card scenes: every drawing depicts the problem or mechanism its card
   names, and on hover it performs that point once. No decorative blocks. */
(function () {
  'use strict';
  var B = 'stroke="#2337FF"', F = 'fill="#2337FF" stroke="none"';
  function svg(cls, inner) {
    return '<svg class="card-scene ' + cls + '" viewBox="0 0 96 96" fill="none" stroke="#0B0B0D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  var scenes = {
    /* Problems: the failure, drawn. */
    'Card / Versioned': svg('scene-missed',
      '<rect x="32" y="12" width="34" height="72" rx="7"/><path d="M44 74h8"/>' +
      '<g class="co-accent" ' + B + '><path d="M73 19a17 17 0 0 1 11 11"/><path d="M73 29a9 9 0 0 1 6 6"/></g>'),
    'Card / Traced': svg('scene-quote',
      '<path d="M26 10h26l14 14v62H26z"/><path d="M52 10v14h14"/><path d="M36 40h22M36 51h22"/>' +
      '<circle cx="67" cy="69" r="13" ' + B + '/><g class="co-accent" ' + B + '><path d="M67 61v8l6 4"/></g>'),
    'Card / Limits': svg('scene-limits',
      '<path d="M18 18h60l-21 24v20l-18 9V42z"/>' +
      '<g class="co-accent" ' + F + '><circle cx="34" cy="9" r="3.5"/><circle cx="48" cy="9" r="3.5"/><circle cx="62" cy="9" r="3.5"/></g>'),
    'Card / Approvals': svg('scene-retype',
      '<path d="M18 20h34v54H18z" stroke="#b0b0b0"/><path d="M40 34h34v54H40z" fill="#fff"/><path d="M49 52h16M49 63h16"/>' +
      '<g class="co-accent" ' + B + '><path d="M28 42h15M37 35l7 7-7 7"/></g>'),
    'Card / Replay': svg('scene-lost',
      '<rect x="12" y="14" width="25" height="18"/><rect x="59" y="10" width="25" height="18"/><rect x="16" y="56" width="25" height="18"/>' +
      '<g class="co-accent" ' + B + '><circle cx="63" cy="61" r="13"/><path d="M73 71l10 10"/></g>'),
    'Card / Regions': svg('scene-tag',
      '<rect x="9" y="30" width="21" height="37" rx="5"/><rect x="66" y="30" width="21" height="37" rx="5"/>' +
      '<g class="co-accent" ' + B + '><path d="M35 41h26M54 34l7 7-7 7"/><path d="M61 58H35M42 51l-7 7 7 7"/></g>'),
    /* Services: the mechanism, drawn. */
    'Blueprint / Invoices': svg('scene-web',
      '<rect x="12" y="18" width="72" height="58" rx="4"/><path d="M12 32h72"/><circle cx="21" cy="25" r="1.8" fill="#0B0B0D" stroke="none"/><circle cx="30" cy="25" r="1.8" fill="#0B0B0D" stroke="none"/><path d="M22 46h32"/>' +
      '<rect class="co-accent" x="22" y="58" width="22" height="10" ' + F + '/>'),
    'Blueprint / Tickets': svg('scene-inq',
      '<g class="co-accent"><rect x="28" y="8" width="40" height="27"/><path d="M29 10l19 14 19-14"/></g>' +
      '<path d="M14 60h68l-9 24H23z"/><path d="M38 71h20"/>'),
    'Blueprint / Vendors': svg('scene-cal',
      '<rect x="16" y="20" width="64" height="60" rx="4"/><path d="M16 36h64M30 12v14M66 12v14"/><path d="M26 50h10M26 64h10"/>' +
      '<g class="co-accent"><rect x="52" y="50" width="17" height="15" ' + F + '/><path d="M56.5 57.5l3.5 3.5 6-6.5" stroke="#fff"/></g>'),
    'Blueprint / Churn': svg('scene-flow',
      '<rect x="8" y="26" width="30" height="44"/><path d="M15 40h16M15 50h16M15 60h10"/>' +
      '<g class="co-accent" ' + B + '><path d="M44 48h12M51 41l7 7-7 7"/></g>' +
      '<rect x="64" y="26" width="30" height="44"/><path d="M71 40h16M71 50h10"/><path d="M72 61l4 4 7-8" ' + B + '/>')
  };
  function dress(card, scene) {
    card.setAttribute('data-tsl-card', '');
    return scene;
  }
  var features = document.querySelector('[data-framer-name="Features [cards]"]');
  if (features) {
    features.querySelectorAll('[data-framer-name^="Card /"]').forEach(function (card) {
      var s = scenes[card.getAttribute('data-framer-name')];
      if (!s) return;
      dress(card, s);
      var wrap = document.createElement('div');
      wrap.className = 'card-scene-wrap';
      wrap.innerHTML = s;
      var body = card.querySelector('[data-framer-name="Card Body"]');
      if (body) card.insertBefore(wrap, body);
      else card.insertBefore(wrap, card.firstChild);
    });
  }
  var blueprints = document.querySelector('[data-framer-name="Blueprints [cards]"]');
  if (blueprints) {
    blueprints.querySelectorAll('[data-framer-name^="Blueprint /"]').forEach(function (card) {
      var s = scenes[card.getAttribute('data-framer-name')];
      if (!s) return;
      dress(card, s);
      if (card.querySelector('.card-scene-wrap')) return;
      var wrap = document.createElement('div');
      wrap.className = 'card-scene-wrap';
      wrap.innerHTML = s;
      var body = card.querySelector('[data-framer-name="Card Body"]');
      if (body && body.parentNode) body.parentNode.insertBefore(wrap, body);
      else card.insertBefore(wrap, card.firstChild);
    });
  }
})();

/* Traces stepper: walk the illustrative sequence one timed step at a time.
   The approval gate is a step of its own — nothing sends before it. */
(function () {
  'use strict';
  var box = document.querySelector('.trace-stepper');
  if (!box) return;
  var steps = Array.from(box.querySelectorAll('.trace-step'));
  if (steps.length < 2) return;
  box.classList.add('stepper-on');
  var dots = box.querySelector('.trace-dots');
  steps.forEach(function (_, i) {
    var d = document.createElement('i');
    if (i === 0) d.className = 'on';
    dots.appendChild(d);
  });
  var prev = box.querySelector('[data-trace="prev"]');
  var next = box.querySelector('[data-trace="next"]');
  var cur = 0;
  function show(i) {
    cur = Math.max(0, Math.min(steps.length - 1, i));
    steps.forEach(function (s, j) { s.classList.toggle('is-current', j === cur); });
    Array.from(dots.children).forEach(function (d, j) { d.classList.toggle('on', j === cur); });
    prev.disabled = cur === 0;
    next.disabled = cur === steps.length - 1;
  }
  prev.addEventListener('click', function () { show(cur - 1); });
  next.addEventListener('click', function () { show(cur + 1); });
  show(0);
})();

/* Services: a mechanism drawing in every service row's glyph slot, a
   distinct icon on every guardrail card, and the approval gate named. */
(function () {
  'use strict';
  var B = 'stroke="#2337FF"', F = 'fill="#2337FF" stroke="none"';
  function svg(cls, inner) {
    return '<svg class="' + cls + '" viewBox="0 0 96 96" fill="none" stroke="#0B0B0D" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>';
  }
  var rowScenes = {
    'A website that makes calling easy': svg('glyph-scene scene-call',
      '<rect x="33" y="10" width="32" height="76" rx="7"/><path d="M45 76h6"/>' +
      '<g class="co-accent" ' + B + '><path d="M21 28a22 22 0 0 0 0 26"/><path d="M75 28a22 22 0 0 1 0 26"/></g>'),
    'A next step for every inquiry': svg('glyph-scene scene-next',
      '<rect x="8" y="28" width="34" height="24"/><path d="M9 30l16 12 16-12"/>' +
      '<g class="co-accent" ' + B + '><path d="M48 40h13M55 33l7 7-7 7"/></g>' +
      '<rect x="68" y="24" width="20" height="32"/><path d="M73 36h10M73 45h10"/>'),
    'Booking without the phone tag': svg('glyph-scene scene-book',
      '<rect x="14" y="18" width="68" height="62" rx="4"/><path d="M14 34h68"/><path d="M28 46h12M28 58h12M28 70h12"/>' +
      '<g class="co-accent" ' + B + '><path d="M52 64l7 7 13-14"/></g>'),
    'Job details that move with the work': svg('glyph-scene scene-move',
      '<rect x="10" y="28" width="30" height="40"/><path d="M17 41h16M17 52h16"/>' +
      '<g class="co-accent"><path d="M46 48h18" ' + B + ' stroke-dasharray="0.5 7"/><path d="M78 38c5.5 0 9 3.4 9 8 0 5.5-9 13-9 13s-9-7.5-9-13c0-4.6 3.5-8 9-8z" ' + B + '/><circle cx="78" cy="46" r="2.6" ' + F + '/></g>')
  };
  document.querySelectorAll('#layers [data-framer-name="Row"]').forEach(function (row) {
    var title = row.querySelector('[data-framer-name="Title"]');
    var glyph = row.querySelector('[data-framer-name="Glyph"]');
    if (!title || !glyph) return;
    var s = rowScenes[title.textContent.trim()];
    if (!s) return;
    glyph.classList.remove('hidden-1eocv7h', 'hidden-1hx9lp2', 'hidden-1bqzjc6');
    glyph.innerHTML = s;
  });
  var guardIcons = {
    '1': svg('guard-icon', '<rect x="30" y="13" width="36" height="62"/><path d="M30 75l6 6 6-6 6 6 6-6 6 6 6-6"/><path d="M39 32h18M39 44h18"/><g class="co-accent" ' + B + '><path d="M40 57l5 5 9-10"/></g>'),
    '2': svg('guard-icon', '<circle cx="30" cy="48" r="16"/><path d="M44 48h36"/><g class="co-accent" ' + B + '><path d="M66 48v13M78 48v17"/></g>'),
    '3': svg('guard-icon', '<circle cx="41" cy="33" r="11"/><path d="M20 79c2-13 10-20 21-20 6 0 11 2 14 6"/><g class="co-accent"><circle cx="68" cy="68" r="12" ' + F + '/><path d="M62 68l4.5 4.5L75 64" stroke="#fff"/></g>'),
    '4': svg('guard-icon', '<rect x="27" y="13" width="42" height="70" rx="3"/><path d="M39 29h20M39 42h20M39 55h20"/><g class="co-accent" ' + F + '><circle cx="34" cy="29" r="1.8"/><circle cx="34" cy="42" r="1.8"/><circle cx="34" cy="55" r="1.8"/></g>')
  };
  document.querySelectorAll('#agents [data-framer-name="Card"]').forEach(function (card) {
    var m = card.textContent.match(/Guardrail 0(\d)/);
    if (!m || !guardIcons[m[1]]) return;
    var wrap = document.createElement('div');
    wrap.innerHTML = guardIcons[m[1]];
    card.insertBefore(wrap, card.firstChild);
  });
  var gate = document.querySelector('.tsl-fl_node.approval-step');
  if (gate && !gate.querySelector('.gate-tag')) {
    var tag = document.createElement('span');
    tag.className = 'gate-tag';
    tag.textContent = 'Nothing sends without you';
    gate.appendChild(tag);
  }
})();

/* Blog index: seat each card's topic glyph inside its slab panel (the
   card's illustration, not a floating icon), restore the LOCAL BUSINESS
   chip, and label the sort order the grid actually uses. */
(function () {
  'use strict';
  var grid = document.querySelector('[data-framer-name="Posts Grid [cards]"]');
  if (!grid) return;
  document.querySelectorAll('[data-framer-name="Featured Post"] > a, [data-framer-name="Posts Grid [cards]"] > a').forEach(function (card) {
    var glyph = card.querySelector('svg.card-topic-glyph');
    if (!glyph) return;
    var wrap = document.createElement('div');
    wrap.className = 'card-scene-wrap blog';
    wrap.appendChild(glyph);
    var body = card.querySelector('[data-framer-name="Card Body"]');
    if (body && body.parentNode) body.parentNode.insertBefore(wrap, body);
    else card.insertBefore(wrap, card.firstChild);
  });
  var h1 = document.querySelector('h1');
  if (h1 && !document.querySelector('.blog-chip')) {
    var chip = document.createElement('p');
    chip.className = 'blog-chip';
    chip.textContent = 'Local business';
    var host = h1.closest('div');
    if (host && host.parentNode) host.parentNode.insertBefore(chip, host);
  }
  var filters = document.querySelector('[data-framer-name="Filters"]');
  if (filters && !filters.querySelector('.sort-cue')) {
    var cue = document.createElement('p');
    cue.className = 'sort-cue';
    cue.textContent = 'Newest first';
    filters.appendChild(cue);
  }
})();

/* About: one real sentence under each How step, and the direct line
   stated in the section that promises it. */
(function () {
  'use strict';
  var notes = {
    'Audit first': 'We walk one real job and write down where it gets stuck. You keep the list either way.',
    'Fix the process': 'We cut the steps that do not need to exist, in the tools you already use.',
    'Automate last': 'Only the repeat work that is left gets automated — with your approval rules on it.',
    'Hand it over': 'You get the logins, the instructions, and the training. It runs without me.'
  };
  var bn = document.querySelector('[data-framer-name="Backer Names"]');
  if (bn && bn.parentNode && !document.querySelector('.step-notes-grid')) {
    var order = ['Audit first', 'Fix the process', 'Automate last', 'Hand it over'];
    var gridEl = document.createElement('div');
    gridEl.className = 'step-notes-grid';
    gridEl.innerHTML = order.map(function (label, i) {
      return '<div class="step-note-item"><p class="step-note-label">Step 0' + (i + 1) + '</p><h3>' + label + '</h3><p>' + notes[label] + '</p></div>';
    }).join('');
    bn.parentNode.insertBefore(gridEl, bn.nextSibling);
    bn.classList.add('co-replaced');
  }
  document.querySelectorAll('h2').forEach(function (h2) {
    if (h2.textContent.trim() !== 'A direct line to your builder.') return;
    var host = h2.closest('[data-framer-component-type="RichTextContainer"]') || h2.parentNode;
    if (!host || host.parentNode.querySelector('.direct-line')) return;
    var line = document.createElement('p');
    line.className = 'direct-line';
    line.innerHTML = 'Email <a href="mailto:donovin@clockout.us">donovin@clockout.us</a> · Call or text <a href="tel:+16087131651">(608) 713-1651</a>';
    host.parentNode.insertBefore(line, host.nextSibling);
  });
})();

/* Contact: the what-happens sequence spans the full width under the
   form split, and the loading line clears once the form is in. */
(function () {
  'use strict';
  if ((location.pathname || '').replace(/\/$/, '') !== '/contact') return;
  var split = document.querySelector('[data-framer-name="Split"]');
  var next = document.querySelector('.contact-next');
  if (split && next && split.parentNode) split.parentNode.insertBefore(next, split.nextSibling);
  var loading = document.querySelector('.embed-loading');
  if (!loading) return;
  var hidden = false;
  function hide() { if (!hidden) { hidden = true; loading.classList.add('is-loaded'); } }
  var tries = 0;
  var timer = setInterval(function () {
    var frame = document.querySelector('#request-form iframe');
    if (frame) { clearInterval(timer); frame.addEventListener('load', hide); setTimeout(hide, 4000); }
    else if (++tries > 24) { clearInterval(timer); setTimeout(hide, 4000); }
  }, 500);
})();

/* How it works: the cost cells get icons that match their answers. */
(function () {
  'use strict';
  if ((location.pathname || '').replace(/\/$/, '') !== '/how-it-works') return;
  function svg(inner) { return '<svg class="cost-icon" viewBox="0 0 96 96" fill="none" stroke="#0B0B0D" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + inner + '</svg>'; }
  var icons = [
    ['markup', svg('<path d="M28 12h40v72l-7-6-6 6-7-6-7 6-6-6-7 6z"/><path d="M40 36h16M40 50h16"/>')],
    ['owns', svg('<circle cx="30" cy="48" r="16"/><path d="M44 48h36"/><path d="M66 48v13M78 48v17"/>')],
    ['AI', svg('<path d="M18 66a30 30 0 1 1 60 0"/><path d="M48 66l14-18"/><circle cx="48" cy="66" r="4"/>')],
    ['invoice', svg('<path d="M48 10l30 10v26c0 20-13 32-30 40C31 78 18 66 18 46V20z"/><path d="M34 48l10 10 18-20"/>')]
  ];
  document.querySelectorAll('[data-framer-name^="Cell "]').forEach(function (cell) {
    var holder = cell.querySelector('[data-framer-name="Icon"]');
    if (!holder || holder.querySelector('.cost-icon')) return;
    var text = cell.textContent || '';
    for (var i = 0; i < icons.length; i++) {
      if (text.indexOf(icons[i][0]) !== -1) { holder.innerHTML = icons[i][1]; break; }
    }
  });
})();

/* Services: the Framer ownership grid and closing CTA are placed by
   Framer's own layout pass, which collapses them no matter what the
   stylesheet says. Replace both with plain blocks in the site's own
   style — the pattern every working custom block on this site uses —
   with the copy carried over verbatim. */
(function () {
  'use strict';
  var sec = document.getElementById('security');
  var grid = sec && sec.querySelector('.framer-106keq1');
  if (grid && grid.parentNode && !document.querySelector('.own-grid')) {
    var items = [
      ['Accounts', 'Your accounts', 'Your website, tools, and data stay in accounts you own. I build inside your business, not a separate account you need me to unlock.'],
      ['Access', 'Only what is needed', 'You choose which systems I can access. See that access and remove it whenever you need to.'],
      ['Handoff', 'Documented and trained', 'You get the instructions and training to run what\u2019s built, make changes, or turn it off. The handoff is part of the job.'],
      ['Support', 'A person to call', 'Questions go to the person who built your setup. No retelling the story to an account manager.']
    ];
    var block = document.createElement('div');
    block.className = 'own-grid';
    block.innerHTML = items.map(function (it) {
      return '<div class="own-cell"><p class="eyebrow">' + it[0] + '</p><h3>' + it[1] + '</h3><p>' + it[2] + '</p></div>';
    }).join('');
    grid.parentNode.insertBefore(block, grid);
    grid.classList.add('co-replaced');
  }
  if ((location.pathname || '').replace(/\/$/, '') === '/services') {
    var cta = document.getElementById('cta');
    if (cta && cta.parentNode && !document.querySelector('.co-cta')) {
      var mine = document.createElement('section');
      mine.className = 'co-cta';
      mine.innerHTML = '<h2>Know what to fix first. Start free.</h2>'
        + '<p class="cta-lead">Walk through your work with me. Get a written bottleneck list and a clear starting point. No obligation to take the next step.</p>'
        + '<div class="cta-btns"><a class="tsl-btn" href="/contact">Find my bottleneck<svg aria-hidden="true" class="tsl-btn_arrow" fill="none" viewBox="0 0 11 11"><path d="M1 10 10 1M3.5 1H10v6.5" stroke="currentColor" stroke-width="1.2"></path></svg></a>'
        + '<a class="tsl-btn is-secondary" href="/about">Meet the founder</a></div>'
        + '<p class="cta-reassurance">Free look \u00B7 Written fix-first list \u00B7 You approve any paid work</p>';
      cta.parentNode.insertBefore(mine, cta.nextSibling);
      cta.classList.add('co-replaced');
    }
  }
})();

/* Shared audit refinements, also used by the editorial pages. */
(function () {
  if (document.getElementById('co-quality-script')) return;
  var script = document.createElement('script');
  script.id = 'co-quality-script';
  script.src = '/assets/js/quality.js';
  script.defer = true;
  document.head.appendChild(script);
})();
