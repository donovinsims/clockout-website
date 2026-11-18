/* Clockout — interactions (no framework runtime) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- reveal on view ---------- */
  var revealSelector = '[data-framer-appear-id], [data-framer-name*="[reveal]"], [style*="translate: 0px 20px"], [style*="translate:0px 20px"], [style*="translate: 0px 36px"], [style*="translate:0px 36px"]';
  var hiddenSelector = revealSelector + ', [style*="opacity: 0.001"], [style*="opacity:0.001"], [style*="translateY(115%)"]';

  function reveal(el, delay) {
    el.style.transition = 'transform .9s cubic-bezier(.19,1,.22,1) ' + delay + 's, opacity .7s ease ' + delay + 's';
    el.style.transform = 'translateY(0)';
    el.style.translate = 'none';
    el.style.opacity = '1';
  }

  function showReveal(el) {
    el.style.transition = 'none';
    el.style.transform = 'none';
    el.style.translate = 'none';
    el.style.opacity = '1';
  }

  function setupReveals() {
    if (!('IntersectionObserver' in window) || reduceMotion) {
      document.querySelectorAll(hiddenSelector).forEach(showReveal);
      return;
    }

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var host = entry.target;
        io.unobserve(host);

        if (host.matches('h1, h2, h3')) {
          var words = host.querySelectorAll('[style*="translateY(115%)"]');
          Array.prototype.forEach.call(words, function (word, i) {
            reveal(word, Math.min(i * 0.045, 0.42));
          });
        } else {
          reveal(host, 0);
        }

        var fade = host.querySelectorAll('[data-framer-appear-id], [data-framer-name*="[reveal]"], [style*="translate: 0px 20px"], [style*="translate:0px 20px"], [style*="translate: 0px 36px"], [style*="translate:0px 36px"]');
        Array.prototype.forEach.call(fade, function (el) {
          if (el !== host) reveal(el, 0);
        });
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

    document.querySelectorAll('h1, h2, h3').forEach(function (el) {
      io.observe(el);
    });
    document.querySelectorAll(revealSelector).forEach(function (el) {
      io.observe(el);
    });

    /* safety net: never leave content hidden if an observer misses or a hash jump skips it */
    setTimeout(function () {
      document.querySelectorAll(hiddenSelector).forEach(function (el) {
        el.style.setProperty('opacity', '1', 'important');
        el.style.setProperty('translate', 'none', 'important');
        el.style.setProperty('transform', 'none', 'important');
      });
    }, 1600);
  }

  /* ---------- nav dropdowns ---------- */
  function setupNav() {
    document.querySelectorAll('.tsl-nav').forEach(function (nav) {
      var items = Array.prototype.slice.call(nav.querySelectorAll('.tsl-dd_item'));
      var drop = nav.querySelector('.tsl-dd_drop');
      var panels = Array.prototype.slice.call(nav.querySelectorAll('.tsl-dd_panel'));
      var hl = nav.querySelector('.tsl-dd_hl');
      var toggle = nav.querySelector('.tsl-nav_toggle');
      var openKey = null;
      var closeTimer = null;

      function highlight(item) {
        if (!hl || !item) return;
        hl.style.transform = 'translateX(' + item.offsetLeft + 'px)';
        hl.style.width = item.offsetWidth + 'px';
        hl.classList.add('is-on');
      }

      function clearHighlight() {
        if (hl) hl.classList.remove('is-on');
      }

      function open(key) {
        if (!drop) return;
        openKey = key;
        clearTimeout(closeTimer);
        items.forEach(function (it) {
          var on = it.getAttribute('data-item') === key;
          it.setAttribute('aria-expanded', on ? 'true' : 'false');
          if (on) highlight(it);
        });
        panels.forEach(function (panel) {
          var on = panel.getAttribute('data-panel') === key;
          panel.classList.toggle('is-on', on);
          panel.setAttribute('aria-hidden', on ? 'false' : 'true');
          panel.querySelectorAll('.tsl-dd_link').forEach(function (link) {
            link.tabIndex = on ? 0 : -1;
          });
          if (on) {
            drop.style.width = panel.offsetWidth + 'px';
            drop.style.height = panel.offsetHeight + 'px';
          }
        });
        drop.classList.add('is-open');
      }

      function close() {
        openKey = null;
        if (drop) drop.classList.remove('is-open');
        clearHighlight();
        items.forEach(function (it) { it.setAttribute('aria-expanded', 'false'); });
        panels.forEach(function (panel) {
          panel.classList.remove('is-on');
          panel.setAttribute('aria-hidden', 'true');
          panel.querySelectorAll('.tsl-dd_link').forEach(function (link) { link.tabIndex = -1; });
        });
      }

      items.forEach(function (item) {
        var key = item.getAttribute('data-item');
        item.addEventListener('click', function () {
          if (openKey === key) close(); else open(key);
        });
        item.addEventListener('mouseleave', function () {
          closeTimer = setTimeout(function () {
            if (openKey === key) close();
          }, 180);
        });
      });

      if (drop) {
        drop.addEventListener('mouseenter', function () { clearTimeout(closeTimer); });
        drop.addEventListener('mouseleave', function () {
          closeTimer = setTimeout(close, 160);
        });
      }

      nav.addEventListener('mouseleave', function () {
        closeTimer = setTimeout(function () {
          if (!nav.contains(document.activeElement)) close();
        }, 180);
      });
      nav.addEventListener('focusout', function () {
        setTimeout(function () { if (!nav.contains(document.activeElement)) close(); }, 0);
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          if (toggle && nav.classList.contains('is-open')) {
            setMobileOpen(false);
            toggle.focus();
          } else if (openKey) {
            var active = items.find(function (item) { return item.getAttribute('data-item') === openKey; });
            close();
            if (active) active.focus();
          }
          return;
        }

        if (e.key === 'Tab' && nav.classList.contains('is-open')) {
          var focusables = Array.prototype.slice.call(
            nav.querySelectorAll('a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])')
          ).filter(function (el) {
            return el.offsetParent !== null || el.offsetWidth > 0 || el.offsetHeight > 0;
          });
          if (focusables.length > 0) {
            var first = focusables[0];
            var last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }
        }
      });
      document.addEventListener('click', function (e) {
        if (!nav.contains(e.target)) close();
      });

      /* mobile panel */
      var panel = nav.querySelector('.tsl-nav_panel');
      var mobile = window.matchMedia('(max-width: 809.98px)');
      function syncMobilePanel() {
        if (!mobile.matches && nav.classList.contains('is-open')) {
          setMobileOpen(false);
        }
        if (panel) {
          var isInert = mobile.matches && !nav.classList.contains('is-open');
          panel.inert = isInert;
          panel.setAttribute('aria-hidden', isInert ? 'true' : 'false');
        }
      }
      function setMobileOpen(isOpen) {
        nav.classList.toggle('is-open', isOpen);
        if (toggle) {
          toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          toggle.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        }
        document.body.style.overflow = (isOpen && mobile.matches) ? 'hidden' : '';
        syncMobilePanel();
        if (!isOpen) nav.querySelectorAll('.tsl-dd_mrow').forEach(function (row) {
          row.setAttribute('aria-expanded', 'false');
          var list = row.nextElementSibling;
          if (list) {
            list.classList.remove('is-open');
            list.setAttribute('aria-hidden', 'true');
            list.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
          }
        });
      }
      if (toggle) {
        toggle.addEventListener('click', function () { setMobileOpen(!nav.classList.contains('is-open')); });
        setMobileOpen(false);
        mobile.addEventListener('change', syncMobilePanel);
      }
      close();

      nav.querySelectorAll('.tsl-dd_mrow').forEach(function (row) {
        row.addEventListener('click', function () {
          var list = row.nextElementSibling;
          var open = row.getAttribute('aria-expanded') !== 'true';
          row.setAttribute('aria-expanded', open ? 'true' : 'false');
          if (list) {
            list.classList.toggle('is-open', open);
            list.setAttribute('aria-hidden', open ? 'false' : 'true');
            list.querySelectorAll('a').forEach(function (a) {
              a.tabIndex = open ? 0 : -1;
            });
          }
        });
      });

      if (panel) {
        panel.addEventListener('click', function (e) {
          if (e.target.closest('a') && window.innerWidth < 810) {
            if (toggle) setMobileOpen(false);
          }
        });
      }
    });
  }

  /* ---------- FAQ ---------- */
  function setupFaq() {
    document.querySelectorAll('.tsl-faq_item').forEach(function (item) {
      var button = item.querySelector('.tsl-faq_q');
      var answer = item.querySelector('.tsl-faq_a');
      if (!button || !answer) return;
      button.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        item.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        answer.setAttribute('aria-hidden', open ? 'false' : 'true');
      });
    });
  }

  /* ---------- counters ---------- */
  function setupCounters() {
    var nodes = document.querySelectorAll('[data-count-to]');
    if (!nodes.length) return;

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count-to')) || 0;
      var suffix = el.getAttribute('data-count-suffix') || '';
      if (reduceMotion) {
        el.textContent = target + suffix;
        return;
      }
      var start = null;
      var duration = 1100;
      function step(ts) {
        if (start === null) start = ts;
        var p = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = Math.round(target * eased) + suffix;
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(run);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.4 });
    nodes.forEach(function (el) { io.observe(el); });
  }

  /* ---------- hero monolith canvas ---------- */
  var THEME = {
    ink: '#0B0B0D',
    paper: '#FFFFFF',
    line2: 'rgba(11,11,13,.22)',
    accent: '#2337FF',
    accentTop: '#5767FF',
    accentSide: '#1322C4',
    faceTop: '#FFFFFF',
    faceL: '#F0F0EE',
    faceR: '#DFDFDB'
  };
  var ISO = 0.866;
  var clamp = function (v, min, max) { return Math.min(max, Math.max(min, v)); };
  var easeOut = function (t) { return 1 - Math.pow(1 - t, 3); };

  function drawMonolith(root) {
    var el = root.querySelector('canvas');
    if (!el) return;
    var ctx = el.getContext('2d');
    var tags = Array.prototype.slice.call(root.querySelectorAll('.tsl-hm_tag'));
    var accent = -1;
    tags.forEach(function (tag, i) { if (tag.classList.contains('is-accent')) accent = i; });
    if (accent < 0) accent = 2;

    var blocks = [];
    for (var k = 0; k < 4; k++) {
      for (var i = 0; i < 4; i++) {
        for (var j = 0; j < 4; j++) {
          blocks.push({ i: i, j: j, k: k, delay: 0 });
        }
      }
    }
    blocks.sort(function (a, b) { return a.k * 100 + a.i + a.j - (b.k * 100 + b.i + b.j); });
    blocks.forEach(function (b, i) { b.delay = 0.2 + i * 0.028; });
    var order = blocks.slice().sort(function (a, b) { return (a.i + a.j + a.k) - (b.i + b.j + b.k); });

    var w = 0, h = 0, scale = 1, mx = 0, my = 0;
    var pointer = null, visible = false, raf = 0, t0 = 0, pulse = 0;
    var centered = window.innerWidth < 1280;

    function project(a, b, c) {
      return [mx + (a - b) * scale * ISO, my + (a + b) * scale * 0.5 - c * scale];
    }

    function face(points, fill) {
      ctx.beginPath();
      points.forEach(function (p, i) { i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]); });
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = el.clientWidth;
      h = el.clientHeight;
      if (!w || !h) return;
      el.width = w * dpr;
      el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      centered = window.innerWidth < 1280;
      scale = Math.min(w * (centered ? 0.8 : 0.34) / 9.4, h * 0.8 / 12.8);
      var pad = centered ? 0 : 56;
      mx = w * (centered ? 0.5 : 0.72);
      my = (h - pad) * 0.5 + 2.7 * scale;
    }

    function frame(ts) {
      if (!t0) t0 = ts;
      var time = (ts - t0) / 1000;
      var target = reduceMotion ? 0.35 : 0.1 + 0.07 * Math.sin(time * 0.9);
      if (pointer && !reduceMotion) {
        var anchor = project(0, 0, 2.6);
        var dist = Math.hypot(pointer[0] - anchor[0], pointer[1] - anchor[1]) / (scale * 7);
        target = Math.max(target, 1 - Math.pow(clamp(dist, 0, 1), 1.4));
      }
      pulse += (target - pulse) * (reduceMotion ? 1 : 0.07);

      var growX = 1 + 0.42 * pulse;
      var growY = 1 + 1.15 * pulse;
      var half = 1.5;
      var t = time;

      ctx.clearRect(0, 0, w, h);
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = THEME.ink;
      ctx.lineJoin = 'round';

      var outline = half * growX + 0.85;
      ctx.save();
      ctx.globalAlpha = 0.55;
      ctx.setLineDash([3, 4]);
      face([
        project(-outline, -outline, 0),
        project(outline, -outline, 0),
        project(outline, outline, 0),
        project(-outline, outline, 0)
      ], 'rgba(0,0,0,0)');
      ctx.restore();
      ctx.lineWidth = 0.9;
      ctx.strokeStyle = THEME.ink;

      order.forEach(function (block) {
        var p = reduceMotion ? 1 : easeOut(clamp((t - block.delay) / 0.55, 0, 1));
        if (p <= 0) return;
        var bi = (block.i - half) * growX - 0.5;
        var bj = (block.j - half) * growX - 0.5;
        var bk = block.k * growY + (1 - p) * 7;
        var isAccent = block.k === accent;
        var top = [
          project(bi, bj, bk + 1),
          project(bi + 1, bj, bk + 1),
          project(bi + 1, bj + 1, bk + 1),
          project(bi, bj + 1, bk + 1)
        ];
        var left = [
          project(bi, bj + 1, bk + 1),
          project(bi + 1, bj + 1, bk + 1),
          project(bi + 1, bj + 1, bk),
          project(bi, bj + 1, bk)
        ];
        var right = [
          project(bi + 1, bj, bk + 1),
          project(bi + 1, bj + 1, bk + 1),
          project(bi + 1, bj + 1, bk),
          project(bi + 1, bj, bk)
        ];
        face(left, isAccent ? THEME.accent : THEME.faceL);
        face(right, isAccent ? THEME.accentSide : THEME.faceR);
        face(top, isAccent ? THEME.accentTop : THEME.faceTop);
      });

      var tagX = half * growX + 0.5;
      var tagY = -half * growX - 0.5;
      var opacity = reduceMotion ? 1 : clamp((pulse - 0.3) / 0.3, 0, 1);
      tags.forEach(function (tag, idx) {
        var pos = project(tagX, tagY, idx * growY + 0.5);
        tag.style.opacity = opacity.toFixed(3);
        tag.style.transform = 'translate(' + (pos[0] + 28).toFixed(1) + 'px, ' + (pos[1] - tag.offsetHeight / 2).toFixed(1) + 'px)';
      });

      if (visible && !reduceMotion) raf = requestAnimationFrame(frame);
    }

    var io = new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) {
        resize();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(el);

    var ro = new ResizeObserver(function () {
      resize();
      if (!visible || reduceMotion) frame(performance.now());
    });
    ro.observe(el);

    var host = root.parentElement ? root.parentElement.parentElement : null;
    if (host) {
      host.addEventListener('pointermove', function (e) {
        var rect = el.getBoundingClientRect();
        pointer = [e.clientX - rect.left, e.clientY - rect.top];
      });
      host.addEventListener('pointerleave', function () { pointer = null; });
    }

    resize();
    if (reduceMotion) frame(performance.now());
  }

  function setupMonoliths() {
    document.querySelectorAll('.tsl-hm').forEach(drawMonolith);
  }

  /* ---------- article table of contents + share ---------- */
  function setupArticleTools() {
    var article = document.querySelector('[data-framer-name="Article"]');
    if (!article) return;
    var headings = Array.prototype.slice.call(article.querySelectorAll('h2'));
    headings.forEach(function (h, i) {
      if (!h.id) h.id = 'section-' + (i + 1);
    });

    document.querySelectorAll('.tsl-toc_list').forEach(function (list) {
      list.innerHTML = headings.map(function (h, i) {
        return '<li><a class="tsl-toc_link" href="#' + h.id + '"><span class="tsl-toc_n">' +
          String(i + 1).padStart(2, '0') + '</span>' + h.textContent.trim() + '</a></li>';
      }).join('');
    });

    var links = Array.prototype.slice.call(document.querySelectorAll('.tsl-toc_link'));
    if (links.length && 'IntersectionObserver' in window) {
      var spy = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          links.forEach(function (link) {
            link.classList.toggle('is-active', link.getAttribute('href') === '#' + entry.target.id);
          });
        });
      }, { rootMargin: '-20% 0px -70% 0px' });
      headings.forEach(function (h) { spy.observe(h); });
    }

    var url = window.location.href;
    var title = document.title.replace(' — Clockout', '');
    document.querySelectorAll('.tsl-share').forEach(function (list) {
      var anchors = list.querySelectorAll('a');
      if (anchors[0]) anchors[0].href = 'https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title);
      if (anchors[1]) anchors[1].href = 'https://www.linkedin.com/sharing/share-offsite/?url=' + encodeURIComponent(url);
      if (anchors[2]) anchors[2].href = 'mailto:?subject=' + encodeURIComponent(title) + '&body=' + encodeURIComponent(url);
    });
  }

  /* ---------- comparison table semantics ---------- */
  function setupComparisonTable() {
    document.querySelectorAll('[data-framer-name="Table [reveal]"]').forEach(function (table) {
      if (table.getAttribute('role') === 'table') return;
      table.setAttribute('role', 'table');
      table.setAttribute('aria-label', 'What each step includes in the free look, diagnosis, and implementation');

      var head = table.querySelector('[data-framer-name="Head Row"]');
      if (head) {
        head.setAttribute('role', 'row');
        Array.prototype.forEach.call(head.querySelectorAll(':scope > [data-framer-name]'), function (cell, i) {
          cell.setAttribute('role', 'columnheader');
          cell.setAttribute('aria-colindex', String(i + 1));
        });
      }

      table.querySelectorAll('[data-framer-name="Group Row"]').forEach(function (row) {
        row.setAttribute('role', 'row');
        var label = row.querySelector('[data-framer-name="Group Label"]');
        if (label) {
          label.setAttribute('role', 'rowheader');
          label.setAttribute('aria-colspan', '4');
        }
      });

      table.querySelectorAll('[data-framer-name="Group Body"]').forEach(function (group) {
        group.setAttribute('role', 'rowgroup');
        group.querySelectorAll('[data-framer-name="Column Lines"]').forEach(function (decoration) {
          decoration.setAttribute('aria-hidden', 'true');
        });
        Array.prototype.forEach.call(group.querySelectorAll(':scope > [data-framer-name="Row"]'), function (row) {
          row.setAttribute('role', 'row');
          Array.prototype.forEach.call(row.querySelectorAll(':scope > [data-framer-name^="Cell"]'), function (cell, i) {
            cell.setAttribute('role', i === 0 ? 'rowheader' : 'cell');
            cell.setAttribute('aria-colindex', String(i + 1));
            var value = cell.textContent.trim();
            if (value === '✓') cell.setAttribute('aria-label', 'Included');
            if (value === '—') cell.setAttribute('aria-label', 'Not included');
          });
        });
      });

      // Build mobile summaries from the same cells used by the desktop table.
      var headings = head ? Array.prototype.slice.call(head.children).slice(1).map(function (cell) { return cell.textContent.trim(); }) : [];
      var summaries = document.createElement('div');
      summaries.className = 'tsl-comparison-mobile';
      headings.forEach(function (heading, index) {
        var section = document.createElement('section');
        var title = document.createElement('h3');
        var list = document.createElement('dl');
        title.textContent = heading;
        section.appendChild(title);
        table.querySelectorAll('[data-framer-name="Group Body"] > [data-framer-name="Row"]').forEach(function (row) {
          var cells = row.querySelectorAll(':scope > [data-framer-name^="Cell"]');
          if (!cells[index + 1]) return;
          var term = document.createElement('dt');
          var value = document.createElement('dd');
          term.textContent = cells[0].textContent.trim();
          var text = cells[index + 1].textContent.trim();
          value.textContent = text === '✓' ? 'Included' : text === '—' ? 'Not included' : text;
          list.appendChild(term);
          list.appendChild(value);
        });
        section.appendChild(list);
        summaries.appendChild(section);
      });
      if (headings.length) {
        table.classList.add('tsl-comparison-desktop');
        table.parentNode.insertBefore(summaries, table.nextSibling);
      }
    });
  }

  /* ---------- blog topic filters ---------- */
  function setupBlogFilters() {
    var holder = document.querySelector('[data-framer-name="Filters"]');
    if (!holder) return;

    var chips = Array.prototype.slice.call(holder.querySelectorAll(':scope > div > [data-framer-name]'));
    var featured = document.querySelector('[data-framer-name="Featured Post"]');
    var grid = document.querySelector('[data-framer-name="Posts Grid [cards]"]');
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-framer-name="Featured Post"] > a, [data-framer-name="Posts Grid [cards]"] > a'));
    if (!chips.length || !cards.length) return;

    function topicFor(card) {
      var href = card.getAttribute('href') || '';
      if (href.indexOf('ai-with-a-person-in-charge') !== -1) return 'Practical AI';
      if (href.indexOf('missed-calls-are-a-process-problem') !== -1) return 'Operations';
      if (href.indexOf('the-free-look') !== -1) return 'Process';
      return '';
    }

    cards.forEach(function (card) {
      card.setAttribute('data-tsl-card', '');
      card.setAttribute('data-tsl-topic', topicFor(card));
    });

    var status = document.createElement('p');
    status.className = 'tsl-filter-status';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    holder.parentNode.insertBefore(status, holder.nextSibling);

    function apply(label) {
      var showAll = label === 'All';
      var shown = 0;
      cards.forEach(function (card) {
        var match = showAll || card.getAttribute('data-tsl-topic') === label;
        card.hidden = !match;
        if (match) shown++;
      });
      if (featured) {
        var featuredCard = featured.querySelector(':scope > a');
        featured.hidden = !featuredCard || featuredCard.hidden;
      }
      if (grid) grid.hidden = shown === 0;

      chips.forEach(function (chip) {
        var active = chip.textContent.trim() === label;
        chip.classList.toggle('is-active', active);
        chip.setAttribute('aria-pressed', active ? 'true' : 'false');
        chip.style.setProperty('background-color', active ? '#0B0B0D' : '#FFFFFF', 'important');
        chip.style.setProperty('border-color', active ? '#0B0B0D' : 'rgba(11,11,13,.22)', 'important');
        var text = chip.querySelector('p');
        if (text) text.style.setProperty('color', active ? '#FFFFFF' : '#0B0B0D', 'important');
      });

      status.textContent = showAll ? 'Showing all ' + shown + ' notes.' :
        (shown ? 'Showing ' + shown + ' note' + (shown === 1 ? '' : 's') + ' on ' + label + '.' :
          'No notes on that topic yet. Choose All to see every note.');
    }

    chips.forEach(function (chip) {
      var label = chip.textContent.trim();
      chip.classList.add('tsl-filter');
      chip.setAttribute('role', 'button');
      chip.setAttribute('tabindex', '0');
      chip.setAttribute('aria-pressed', chip.getAttribute('data-framer-name') === 'Active' ? 'true' : 'false');
      chip.addEventListener('click', function () { apply(label); });
      chip.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          apply(label);
        }
      });
    });

    apply('All');
  }

  /* ---------- forms ---------- */
  function setupForms() {
    var inbox = 'clockout815@gmail.com';
    var errorUid = 0;

    function wrapOf(control) {
      return control.closest('.framer-form-input-wrapper') || control.closest('label') || control;
    }

    function errorFor(control, message) {
      var wrap = wrapOf(control);
      var id = control.dataset.errorId;
      control.setAttribute('aria-invalid', 'true');
      control.setAttribute('aria-describedby', id);
      var existing = document.getElementById(id);
      if (!existing) {
        existing = document.createElement('p');
        existing.id = id;
        existing.className = 'tsl-field-error';
        existing.setAttribute('role', 'alert');
        (wrap.parentElement || wrap).insertBefore(existing, wrap.nextSibling);
      }
      existing.textContent = message;
      wrap.classList.add('is-invalid');
    }

    function clearError(control) {
      var wrap = wrapOf(control);
      var existing = document.getElementById(control.dataset.errorId);
      if (existing) existing.remove();
      control.removeAttribute('aria-invalid');
      control.removeAttribute('aria-describedby');
      wrap.classList.remove('is-invalid');
    }

    function validate(control) {
      var value = (control.value || '').trim();
      if (control.type === 'checkbox') {
        if (control.required && !control.checked) { errorFor(control, 'Please confirm before sending.'); return false; }
      } else if (control.required && !value) {
        errorFor(control, 'This field is needed.');
        return false;
      } else if (control.type === 'email' && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        errorFor(control, 'Enter an email like name@business.com.');
        return false;
      }
      clearError(control);
      return true;
    }

    document.querySelectorAll('form').forEach(function (form) {
      // Tally embeds own their own submit flow; never fall back to mailto for them.
      if (form.querySelector('[data-tally-src]')) return;

      var controls = Array.prototype.slice.call(form.elements).filter(function (el) {
        return el.name && el.type !== 'hidden' && el.type !== 'submit' && el.type !== 'button' && el.type !== 'reset';
      });

      controls.forEach(function (control) {
        control.dataset.errorId = 'field-error-' + (++errorUid);
        control.addEventListener('input', function () {
          if (control.getAttribute('aria-invalid') === 'true') validate(control);
        });
        control.addEventListener('change', function () {
          if (control.getAttribute('aria-invalid') === 'true') validate(control);
        });
      });

      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var firstBad = null;
        controls.forEach(function (control) {
          if (!validate(control) && !firstBad) firstBad = control;
        });
        if (firstBad) { firstBad.focus(); return; }

        var data = new FormData(form);
        var lines = [];
        data.forEach(function (value, key) {
          if (!value || key === 'website') return;
          lines.push(key.replace(/-/g, ' ').replace(/\b\w/g, function (c) { return c.toUpperCase(); }) + ': ' + value);
        });
        var isNewsletter = !!form.querySelector('input[type="email"]') && !form.querySelector('textarea');
        var status = form.querySelector('.tsl-form-status');
        if (!status) {
          status = document.createElement('p');
          status.className = 'tsl-form-status';
          status.setAttribute('role', 'status');
          form.appendChild(status);
        }

        if (isNewsletter) {
          // Newsletter signups go to Sequenzy via the Clockout bridge
          // Worker (the Worker holds the API key; the browser never sees
          // it). Sequenzy adds the address to the Newsletter Subscribers
          // list with double opt-in and applies the newsletter tag.
          var emailInput = form.querySelector('input[type="email"]');
          var email = ((emailInput && emailInput.value) || '').trim();
          var submitBtn = form.querySelector('button');
          if (submitBtn) submitBtn.disabled = true;
          status.textContent = 'Signing you up…';
          fetch('https://whop-kit-bridge.emaildonovin.workers.dev/subscribe', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email: email })
          }).then(function (res) {
            if (!res.ok) throw new Error('subscribe failed: ' + res.status);
            form.reset();
            status.textContent = 'You\'re in — check your inbox to confirm.';
          }).catch(function () {
            status.textContent = 'Something went wrong — write to ' + inbox + ' and I\'ll add you.';
          }).finally(function () {
            if (submitBtn) submitBtn.disabled = false;
          });
          return;
        }

        var subject = 'Free look request — clockout.us';
        status.textContent = 'Opening your email app — if nothing happens, write to ' + inbox + '.';
        window.location.href = 'mailto:' + inbox + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(lines.join('\n'));
      });
    });
  }

  /* ---------- tally embeds ---------- */
  function setupTallyEmbeds() {
    if (!document.querySelectorAll('iframe[data-tally-src]').length) return;

    // Tally's loader only assigns the frame's src from an IntersectionObserver
    // callback. That never fires in a background tab or while printing, which
    // leaves the form as a blank panel, so load any still-empty frame directly.
    function loadPending() {
      if (!document.querySelectorAll('iframe[data-tally-src]:not([src])').length) return;
      var createObserver = window.IntersectionObserver;
      window.IntersectionObserver = undefined;
      try {
        window.Tally.loadEmbeds();
      } finally {
        window.IntersectionObserver = createObserver;
      }
    }

    // An adblocker can stop Tally's script entirely. That leaves the frame as a
    // blank 600px panel, so replace it with a route to a real person instead.
    function showRecovery(frame) {
      var embed = frame.closest('.tsl-tally-embed');
      if (!embed || embed.getAttribute('data-tally-recovered') === '1') return;
      embed.setAttribute('data-tally-recovered', '1');
      frame.style.display = 'none';
      var note = document.createElement('div');
      note.className = 'tsl-tally-recovery';
      note.setAttribute('role', 'status');
      note.appendChild(document.createTextNode("The interactive form couldn't load. Reach Donovin directly at "));
      var phone = document.createElement('a');
      phone.href = 'tel:6087131651';
      phone.textContent = '(608) 713-1651';
      note.appendChild(phone);
      note.appendChild(document.createTextNode(' or '));
      var mail = document.createElement('a');
      mail.href = 'mailto:donovin@clockout.us?subject=Bottle%20Neck%20Inquiry';
      mail.textContent = 'donovin@clockout.us';
      note.appendChild(mail);
      note.appendChild(document.createTextNode('.'));
      embed.parentNode.insertBefore(note, embed.nextSibling);
    }

    function recoverBlocked() {
      document.querySelectorAll('iframe[data-tally-src]').forEach(function (frame) {
        if (frame.getAttribute('src')) return;
        showRecovery(frame);
      });
    }

    var tries = 0;
    function load() {
      if (window.Tally && typeof window.Tally.loadEmbeds === 'function') {
        window.Tally.loadEmbeds();
        window.setTimeout(loadPending, 400);
        return;
      }
      if (++tries > 40) {
        recoverBlocked();
        return;
      }
      window.setTimeout(load, 150);
    }
    load();
  }

  /* ---------- misc ---------- */
  function setupAnchors() {
    function scrollToAnchor(id, smooth) {
      if (!id || id === '#') return false;
      var target = null;
      try { target = document.querySelector(id); } catch (err) { target = null; }
      if (!target) return false;

      var previous = document.documentElement.style.scrollBehavior;
      if (!smooth) document.documentElement.style.scrollBehavior = 'auto';
      target.scrollIntoView({
        behavior: smooth && !reduceMotion ? 'smooth' : 'auto',
        block: 'start'
      });
      if (!smooth) document.documentElement.style.scrollBehavior = previous;
      return true;
    }

    document.documentElement.style.scrollBehavior = 'smooth';
    document.querySelectorAll('a[href^="#"]').forEach(function (a) {
      if (a.classList.contains('tsl-skip')) {
        a.addEventListener('keydown', function (ke) {
          if (ke.key === ' ') {
            ke.preventDefault();
            a.click();
          }
        });
      }
      a.addEventListener('click', function (e) {
        var id = a.getAttribute('href');
        if (!id || id === '#') return;
        var target = null;
        try { target = document.querySelector(id); } catch (err) { target = null; }
        if (!target) return;
        e.preventDefault();
        if (a.classList.contains('tsl-skip')) {
          var content = document.querySelector('h1') || document.querySelector('main:not(#main)') || target;
          if (content) {
            content.setAttribute('tabindex', '-1');
            content.focus({ preventScroll: true });
            content.scrollIntoView({
              behavior: !reduceMotion ? 'smooth' : 'auto',
              block: 'start'
            });
            return;
          }
        }
        if (a.classList.contains('tsl-toc_link')) {
          if (history.pushState) {
            history.pushState(null, '', id);
          } else {
            window.location.hash = id;
          }
          target.setAttribute('tabindex', '-1');
          target.focus({ preventScroll: true });
        }
        scrollToAnchor(id, true);
      });
    });

    /* Re-apply an initial deep link after layout, so late font/reveal sizing cannot leave it mid-page. */
    function jumpToInitialHash() {
      if (location.hash) scrollToAnchor(location.hash, false);
    }
    function scheduleHashCorrection() {
      setTimeout(jumpToInitialHash, 80);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () {
          setTimeout(jumpToInitialHash, 80);
        });
      }
    }
    if (document.readyState === 'complete') {
      scheduleHashCorrection();
    } else {
      window.addEventListener('load', scheduleHashCorrection);
    }
  }

  /* ---------- accessibility enhancements ---------- */
  function setupA11y() {
    // Newsletter & email inputs: add autocomplete="email"
    document.querySelectorAll('input[type="email"], input[name="email"]').forEach(function (input) {
      if (!input.getAttribute('autocomplete')) {
        input.setAttribute('autocomplete', 'email');
      }
    });

    // Communities-served section: correct aria-label
    document.querySelectorAll('[aria-label="Customer logos"]').forEach(function (el) {
      el.setAttribute('aria-label', 'Communities served');
    });
  }

  function boot() {
    setupReveals();
    setupNav();
    setupFaq();
    setupCounters();
    setupMonoliths();
    setupArticleTools();
    setupComparisonTable();
    setupBlogFilters();
    setupForms();
    setupTallyEmbeds();
    setupAnchors();
    setupA11y();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
