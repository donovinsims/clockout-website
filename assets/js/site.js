/* Clockout — interactions (no framework runtime) */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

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
    var firstItem = null;
    document.querySelectorAll('.tsl-faq_item').forEach(function (item) {
      var button = item.querySelector('.tsl-faq_q');
      var answer = item.querySelector('.tsl-faq_a');
      if (!button || !answer) return;
      item.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      answer.setAttribute('aria-hidden', 'true');
      if (!firstItem) firstItem = item;
      button.addEventListener('click', function () {
        var open = !item.classList.contains('is-open');
        item.classList.toggle('is-open', open);
        button.setAttribute('aria-expanded', open ? 'true' : 'false');
        answer.setAttribute('aria-hidden', open ? 'false' : 'true');
      });
    });
    /* The first answer starts open: it answers the page's top objection. */
    if (firstItem) {
      var firstButton = firstItem.querySelector('.tsl-faq_q');
      var firstAnswer = firstItem.querySelector('.tsl-faq_a');
      firstItem.classList.add('is-open');
      if (firstButton) firstButton.setAttribute('aria-expanded', 'true');
      if (firstAnswer) firstAnswer.setAttribute('aria-hidden', 'false');
    }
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

  /* ---------- blog topic filters ---------- */
  function setupBlogFilters() {
    var holder = document.querySelector('[data-framer-name="Filters"]');
    if (!holder) return;

    var chips = Array.prototype.slice.call(holder.querySelectorAll(':scope > div > [data-framer-name]'));
    var featured = document.querySelector('[data-framer-name="Featured Post"]');
    var grid = document.querySelector('[data-framer-name="Posts Grid [cards]"]');
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-framer-name="Posts Grid [cards]"] > a'));
    if (!chips.length || !cards.length) return;

    function topicFor(card) {
      var href = card.getAttribute('href') || '';
      if (href.indexOf('ai-with-a-person-in-charge') !== -1) return 'Practical AI';
      if (href.indexOf('missed-calls-are-a-process-problem') !== -1) return 'Operations';
      if (href.indexOf('the-free-look') !== -1) return 'Process';
      if (href.indexOf('ai-automation-for-small-business') !== -1) return 'Practical AI';
      if (href.indexOf('ai-chatbot-small-business') !== -1) return 'Practical AI';
      if (href.indexOf('ai-automation-roi-small-business') !== -1) return 'Practical AI';
      if (href.indexOf('ai-estimate-automation-service-business') !== -1) return 'Practical AI';
      if (href.indexOf('ai-for-property-management') !== -1) return 'Practical AI';
      if (href.indexOf('ai-crm-automation-small-business') !== -1) return 'Practical AI';
      if (href.indexOf('ai-agents-for-small-business') !== -1) return 'Practical AI';
      if (href.indexOf('small-business-workflow-audit') !== -1) return 'Process';
      if (href.indexOf('small-business-sop-template') !== -1) return 'Process';
      if (href.indexOf('lead-follow-up-automation-service-business') !== -1) return 'Operations';
      if (href.indexOf('local-service-business-website-conversion') !== -1) return 'Operations';
      if (href.indexOf('property-management-maintenance-workflow') !== -1) return 'Operations';
      if (href.indexOf('google-business-profile-service-area-business') !== -1) return 'Operations';
      if (href.indexOf('service-business-scheduling-workflow') !== -1) return 'Operations';
      if (href.indexOf('property-management-vendor-management-workflow') !== -1) return 'Operations';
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
        featured.hidden = !featuredCard || (!showAll && topicFor(featuredCard) !== label);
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

      var featuredShown = featured && !featured.hidden ? 1 : 0;
      var total = shown + featuredShown;
      status.textContent = showAll ? 'Showing all ' + total + ' notes.' :
        (total ? 'Showing ' + total + ' note' + (total === 1 ? '' : 's') + ' on ' + label + '.' + (featuredShown ? ' The featured note is one of them.' : '') :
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

  /* Explicit newsletter route; no subscriber is active before confirmation. */
  function setupForms() {
    var emailMessage = "That email doesn't look right — check it and try again";
    document.querySelectorAll('form').forEach(function (form, index) {
      if (form.querySelector('[data-tally-src]')) return;
      var email = form.querySelector('input[type="email"]');
      var status = form.querySelector('.tsl-form-status');
      if (!status) {
        status = document.createElement('p');
        status.className = 'tsl-form-status';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');
        form.appendChild(status);
      }
      status.id = 'form-status-' + index;
      if (email) email.setAttribute('aria-describedby', status.id);
      var pending = false;
      var complete = false;
      function report(message, state) {
        status.textContent = message;
        form.dataset.state = state;
      }
      function invalidEmail() {
        report(emailMessage, 'invalid');
        email.setAttribute('aria-invalid', 'true');
        email.focus();
      }
      if (email) email.addEventListener('input', function () {
        email.removeAttribute('aria-invalid');
        if (complete) { complete = false; report('', 'idle'); }
      });
      form.addEventListener('submit', async function (event) {
        event.preventDefault();
        if (pending || complete) return;
        if (!form.hasAttribute('data-newsletter')) {
          if (form.hasAttribute('data-mailto-fallback')) {
            var values = new FormData(form);
            var lines = [];
            values.forEach(function (value, key) { if (value) lines.push(key + ': ' + value); });
            report('Opening your email app. Send your message there to finish.', 'fallback');
            window.location.href = 'mailto:donovin@clockout.us?subject=Free%20look%20request&body=' + encodeURIComponent(lines.join('\n'));
          } else report('This form cannot send right now. Please email donovin@clockout.us.', 'error');
          return;
        }
        if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()) || email.value.trim().length > 254) {
          if (email) invalidEmail();
          return;
        }
        email.removeAttribute('aria-invalid');
        var payload = { email: email.value.trim() };
        ['website', 'company', 'title'].forEach(function (name) {
          var field = form.querySelector('[name="' + name + '"]');
          payload[name] = field ? field.value : '';
        });
        var button = form.querySelector('button[type="submit"], button:not([type]), input[type="submit"]');
        pending = true;
        form.setAttribute('aria-busy', 'true');
        if (button) button.disabled = true;
        report('Sending your confirmation request…', 'pending');
        var abort = new AbortController();
        var timeout = setTimeout(function () { abort.abort(); }, 15000);
        try {
          var response = await fetch('https://whop-kit-bridge.emaildonovin.workers.dev/subscribe', {
            method: 'POST', headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload), signal: abort.signal
          });
          if (response.status === 400) { invalidEmail(); return; }
          if (response.status === 429) {
            report('Too many attempts. Wait a minute, then try again.', 'limited');
            return;
          }
          if (!response.ok) throw new Error('service');
          var result = await response.json();
          if (result.ok !== true) throw new Error('service');
          complete = true;
          report('Check your inbox and confirm your email to join. You are not subscribed until you confirm.', 'success');
        } catch (error) {
          report('The signup service is unavailable. Please email donovin@clockout.us and I’ll help.', 'error');
        } finally {
          clearTimeout(timeout);
          pending = false;
          form.removeAttribute('aria-busy');
          if (button) button.disabled = false;
        }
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
      frame.style.setProperty('display', 'none', 'important');
      var note = document.createElement('div');
      note.className = 'tsl-tally-recovery';
      note.setAttribute('role', 'status');
      note.appendChild(document.createTextNode("The interactive form couldn't load. Reach Donovin directly at "));
      var phone = document.createElement('a');
      phone.href = 'tel:+16087131651';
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
    setupNav();
    setupFaq();
    setupArticleTools();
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
