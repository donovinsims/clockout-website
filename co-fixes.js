/* Clockout — prompt-v2 implementation layer for the Framer export. v3.
   DOM patches anchored on rendered text (case-insensitive: Framer renders
   many labels in CSS uppercase while the DOM text is title case).
   Insert patches run once; hide patches re-run on hydration via observer. */
(function () {
  "use strict";
  function $(fn) { try { fn(); } catch (e) { /* never break the page */ } }
  function text(el) { return (el && el.textContent ? el.textContent : "").replace(/\s+/g, " ").trim(); }
  function all() { return Array.prototype.slice.call(document.querySelectorAll("body *")); }
  function find(s, maxLen) {
    var needle = s.toLowerCase(), best = null, bestLen = 1e12;
    all().forEach(function (el) {
      var t = text(el);
      if (t.toLowerCase().indexOf(needle) !== -1 && t.length < bestLen && t.length <= (maxLen || 4000)) { best = el; bestLen = t.length; }
    });
    return best;
  }
  function climb(el, pred, max) {
    var n = el, i = 0;
    while (n && i < (max || 8)) { if (pred(n)) return n; n = n.parentElement; i++; }
    return el;
  }
  function hide(el) {
    if (!el || el === document.body || el === document.documentElement) return;
    if (el.querySelector && el.querySelector('[class*="co-"]')) return; /* never hide a container holding my inserts */
    if (el.querySelectorAll && el.querySelectorAll("*").length > 400) return; /* never hide a page-scale container */
    el.classList.add("co-hidden");
  }
  function money(n) { return "$" + Math.round(n).toLocaleString("en-US"); }
  function statsHTML() {
    return '<div class="co-stats">' +
      '<div class="co-stat"><div class="co-stat-num">1</div><div class="co-stat-label">Person doing the work</div></div>' +
      '<div class="co-stat"><div class="co-stat-num">815</div><div class="co-stat-label">Area code &middot; Roscoe, Illinois</div></div>' +
      '<div class="co-stat"><div class="co-stat-num">$0</div><div class="co-stat-label">Markup on tools &middot; you pay providers directly</div></div></div>';
  }

  /* ---------------- global: availability banner ---------------- */
  function banner() {
    if (document.querySelector(".co-banner")) return;
    if (localStorage.getItem("co-banner-2026") === "x") return;
    var b = document.createElement("div");
    b.className = "co-banner";
    b.innerHTML = '<span class="co-banner-dot"></span><span>Taking on two more projects through the end of 2026 &middot; Next availability: January 2027</span>';
    var x = document.createElement("button");
    x.setAttribute("aria-label", "Dismiss"); x.textContent = "×";
    x.onclick = function () { b.remove(); localStorage.setItem("co-banner-2026", "x"); };
    b.appendChild(x);
    document.body.insertBefore(b, document.body.firstChild);
  }

  /* ---------------- global: footer privacy link ---------------- */
  function footerLink() {
    var foot = document.querySelector("footer");
    if (!foot) { var cap = find("move across the wordmark", 60000); if (cap) foot = climb(cap, function (n) { return text(n).toLowerCase().indexOf("send me the notes") !== -1; }, 6); }
    if (!foot || foot.hasAttribute("data-co-link")) return;
    var links = Array.prototype.slice.call(foot.querySelectorAll("a"));
    var about = links.filter(function (a) { return text(a).toLowerCase() === "about"; })[0];
    if (!about) return;
    if (links.some(function (a) { return text(a).toLowerCase() === "privacy"; })) { foot.setAttribute("data-co-link", "1"); return; }
    var p = about.cloneNode(true);
    p.textContent = "Privacy"; p.setAttribute("href", "/privacy");
    about.parentElement.appendChild(p);
    foot.setAttribute("data-co-link", "1");
  }

  /* ---------------- global: footer wordmark words + replay ---------------- */
  function footerWm() {
    if (document.querySelector(".co-wm-words")) return;
    var cap = find("move across the wordmark", 600);
    if (!cap) return;
    var wm = climb(cap, function (n) { return n.querySelector && n.querySelector("svg, canvas"); }, 7);
    var row = document.createElement("div");
    row.className = "co-wm-words";
    row.innerHTML = '<span class="co-fw"><b>AUDIT</b> &middot; <b>OPTIMIZE</b> &middot; <b>AUTOMATE</b></span>';
    var btn = document.createElement("button");
    btn.textContent = "Animate the Clockout cubes";
    btn.onclick = function () { playWm(wm); };
    row.appendChild(btn);
    var host = wm || cap;
    host.parentElement.insertBefore(row, host.nextSibling);
    if ("IntersectionObserver" in window && wm) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) { if (e.isIntersecting) { playWm(wm); io.disconnect(); } });
      }, { threshold: 0.25 });
      io.observe(wm);
    }
  }
  function playWm(wm) {
    if (!wm) return;
    wm.classList.remove("co-wm-play"); void wm.offsetWidth; wm.classList.add("co-wm-play");
  }

  /* ---------------- global: first FAQ open ---------------- */
  var faqTried = false;
  function faqFirst() {
    if (faqTried) return;
    var qs = all().filter(function (el) {
      var t = text(el);
      return t.length > 12 && t.length < 95 && /\?$/.test(t) && el.children.length <= 3;
    });
    if (!qs.length) return;
    faqTried = true;
    var q = qs[0];
    var head = climb(q, function (n) { return n.getAttribute && (n.getAttribute("role") === "button" || n.tagName === "BUTTON"); }, 3) || q;
    var item = head.closest ? head.closest(".tsl-faq_item") : null;
    if (item && item.classList.contains("is-open")) return;
    head.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  }

  /* ---------------- home: ticker (hide repeatedly + static towns once) ---------------- */
  function hideTicker() { /* hotfix: climb-hide disabled — it hid page-scale containers on re-runs */ }
  function townsRow() {
    if (document.querySelector(".co-towns")) return;
    var el = find("serving owner-led businesses across the stateline", 60000) || find("south beloit", 60000);
    if (!el) return;
    var strip = climb(el, function (n) { return n.offsetHeight > 16 && n.offsetHeight < 220 && n.offsetWidth > window.innerWidth * 0.5; }, 7);
    if (!strip || !strip.parentElement) return;
    var towns = document.createElement("div");
    towns.className = "co-block co-towns";
    towns.style.cssText = "padding:18px 24px;border-top:1px solid var(--co-line);border-bottom:1px solid var(--co-line)";
    towns.innerHTML = '<div class="co-eyebrow" style="margin-bottom:12px">Serving owner-led businesses across the Stateline</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:10px 30px;align-items:baseline">' +
      '<span style="font-family:Fraunces,serif;font-size:22px">Roscoe</span>' +
      '<span style="font-family:\'Inter Tight\',sans-serif;font-weight:700;font-size:19px">Rockford</span>' +
      '<span style="font-family:\'Martian Mono\',monospace;font-size:15px;letter-spacing:.14em">ROCKTON</span>' +
      '<span style="font-family:Fraunces,serif;font-style:italic;font-size:21px">Loves Park</span>' +
      '<span style="font-family:\'Inter Tight\',sans-serif;font-size:19px">Machesney Park</span>' +
      '<span style="font-family:Fraunces,serif;font-size:22px">Belvidere</span>' +
      '<span style="font-family:\'Martian Mono\',monospace;font-size:15px;letter-spacing:.14em">SOUTH BELOIT</span>' +
      '<span style="font-family:\'Inter Tight\',sans-serif;font-weight:700;font-size:19px">Janesville</span></div>';
    strip.parentElement.insertBefore(towns, strip);
  }
  function hideToy() { /* hotfix: climb-hide disabled — see hideTicker note */ }
  function homeCalc() {
    var card = find("the monthly leak", 300);
    if (!card || document.querySelector(".co-calc")) return;
    var row = climb(card, function (n) {
      var t = text(n).toLowerCase();
      return t.indexOf("one missed job a week") !== -1 && t.indexOf("times your average job") !== -1;
    }, 7);
    var calc = document.createElement("div");
    calc.className = "co-calc";
    calc.innerHTML =
      '<div class="co-calc-grid">' +
      '<div><label for="co-avg">Your average job, in dollars</label><input id="co-avg" type="number" min="0" step="10" value="850" inputmode="numeric"></div>' +
      '<div><label for="co-jobs">Jobs that slip past in a slow month</label><input id="co-jobs" type="number" min="0" step="1" value="2" inputmode="numeric"></div>' +
      '<div class="co-calc-result"><span id="co-res">&asymp; $1,700 / month</span><small id="co-res-y">&asymp; $20,400 / year &middot; Your numbers, your estimate</small></div>' +
      '</div>' +
      '<p class="co-calc-note">The numbers above are examples &mdash; change them. Use your own records: what a typical job is worth, and how many inquiries went unanswered last month. That is an estimate of the leak, not a promise of recovered revenue.</p>' +
      '<p class="co-calc-wait">That number doesn&rsquo;t pause while you think it over. It leaves again next month, and the month after &mdash; until the handoff is fixed.</p>';
    row.parentElement.insertBefore(calc, row);
    hide(row);
    function upd() {
      var a = parseFloat(document.getElementById("co-avg").value) || 0;
      var j = parseFloat(document.getElementById("co-jobs").value) || 0;
      document.getElementById("co-res").innerHTML = "&asymp; " + money(a * j) + " / month";
      document.getElementById("co-res-y").innerHTML = "&asymp; " + money(a * j * 12) + " / year &middot; Your numbers, your estimate";
    }
    calc.querySelectorAll("input").forEach(function (i) {
      i.addEventListener("input", upd);
      i.addEventListener("wheel", function (e) { e.preventDefault(); i.blur(); }, { passive: false });
    });
    upd();
  }
  function homeMeasure() {
    var anchor = find("documentation and training included", 200);
    if (!anchor || document.querySelector(".co-stats")) return;
    var rowEl = climb(anchor, function (n) {
      var t = text(n).toLowerCase();
      return t.indexOf("start with one bottleneck") !== -1 && t.indexOf("documentation and training") !== -1 && n.querySelectorAll("*").length < 400;
    }, 8);
    var wrap = document.createElement("div");
    wrap.className = "co-block"; wrap.style.cssText = "padding:8px 24px 28px";
    wrap.innerHTML = statsHTML() +
      '<div class="co-baselines">' +
      '<div class="co-baseline"><h4>Inquiry response</h4><p>The time from a customer message to the first reply.</p></div>' +
      '<div class="co-baseline"><h4>Follow-up</h4><p>Inquiries with an owner and a scheduled next step.</p></div>' +
      '<div class="co-baseline"><h4>Repeat admin</h4><p>Time spent copying the same job details between tools.</p></div></div>' +
      '<div class="co-measure-tag">Measurement examples, not customer results &middot; Record the starting point, test the fix, then compare the same measures.</div>';
    rowEl.parentElement.insertBefore(wrap, rowEl);
    hide(rowEl);
  }

  /* ---------------- services ---------------- */
  function svcPill() {
    var row = find("owner approval", 200);
    if (row && !document.querySelector(".co-pill")) {
      var host = climb(row, function (n) { return n.offsetHeight > 24 && n.offsetHeight < 140; }, 4);
      var pill = document.createElement("span");
      pill.className = "co-pill"; pill.textContent = "Nothing sends without you";
      pill.style.marginLeft = "12px";
      host.appendChild(pill);
    }
    var intro = find("this is an example workflow", 500);
    if (intro && !document.querySelector(".co-tag")) {
      var tag = document.createElement("div");
      tag.innerHTML = '<span class="co-tag">Example workflow &middot; Illustrative sequence</span>';
      tag.style.marginBottom = "10px";
      var p = climb(intro, function (n) { return n.tagName === "P" || n.tagName === "DIV"; }, 2);
      p.parentElement.insertBefore(tag, p);
    }
  }
  function svcStepper() {
    if (document.querySelector(".co-stepper-nav")) return;
    var titles = ["Website form submitted", "Details captured in one place", "Checked against your calendar", "Reply drafted for approval", "Owner approval", "Reply sent, job booked", "Record updated"];
    var rows = [];
    titles.forEach(function (t) {
      var el = find(t, 260);
      if (el) rows.push(climb(el, function (n) { return n.offsetHeight > 20 && n.offsetHeight < 160; }, 4));
    });
    rows = rows.filter(function (r, i) { return r && rows.indexOf(r) === i; });
    if (rows.length < 4) return;
    var nav = document.createElement("div");
    nav.className = "co-stepper-nav";
    nav.innerHTML = '<button type="button" class="co-prev">&larr; Back</button><span class="co-dots">' +
      rows.map(function () { return "<i></i>"; }).join("") + '</span><span class="co-count"></span><button type="button" class="co-nextb">Next &rarr;</button>';
    // place the nav above the whole records panel, not inside the first row
    var panel = climb(rows[0], function (n) {
      var t = text(n).toLowerCase();
      return t.indexOf("selected block") !== -1 || t.indexOf("website inquiry") !== -1;
    }, 8);
    if (panel && panel.parentElement) panel.parentElement.insertBefore(nav, panel);
    else rows[0].parentElement.insertBefore(nav, rows[0]);
    var i = 0;
    function show(n, clickRow) {
      i = Math.max(0, Math.min(rows.length - 1, n));
      rows.forEach(function (r, k) { r.classList.toggle("co-step-active", k === i); });
      nav.querySelectorAll(".co-dots i").forEach(function (d, k) { d.classList.toggle("on", k <= i); });
      nav.querySelector(".co-count").textContent = "Step " + (i + 1) + " of " + rows.length;
      nav.querySelector(".co-prev").disabled = i === 0;
      nav.querySelector(".co-nextb").disabled = i === rows.length - 1;
      if (clickRow && rows[i]) rows[i].dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
    }
    nav.querySelector(".co-prev").onclick = function () { show(i - 1, true); };
    nav.querySelector(".co-nextb").onclick = function () { show(i + 1, true); };
    rows.forEach(function (r, k) { r.addEventListener("click", function () { show(k, false); }); });
    show(0, false);
  }

  /* ---------------- contact ---------------- */
  function hideTaking() { /* hotfix: climb-hide disabled — see hideTicker note */ }
  function contactFixes() {
    var a1 = find("get a clear starting point", 200);
    if (a1 && !document.querySelector(".co-next")) {
      var col = climb(a1, function (n) { return text(n).toLowerCase().indexOf("existing work") !== -1; }, 6);
      var block = document.createElement("div");
      block.className = "co-next";
      block.innerHTML = "<h3>What happens when you send this</h3><ol>" +
        "<li><b>1</b><span>I read it myself.</span></li>" +
        "<li><b>2</b><span>I reply personally, usually the same business day.</span></li>" +
        "<li><b>3</b><span>We walk through where your work gets stuck.</span></li></ol>" +
        "<p>I take a small number of projects at a time, so the free look is the way in. If I can&rsquo;t help, I&rsquo;ll tell you on the call &mdash; and the list is still yours.</p>";
      col.appendChild(block);
    }
    var form = document.querySelector("form");
    if (form && !document.querySelector(".co-prefline")) {
      var line = document.createElement("p");
      line.className = "co-prefline";
      line.innerHTML = 'Prefer email? Write to <a href="mailto:donovin@clockout.us">donovin@clockout.us</a> instead &mdash; same reply, same free look.';
      var fw = climb(form, function (n) { return n.offsetWidth > 300; }, 4);
      if (fw && fw.parentElement) fw.parentElement.insertBefore(line, fw.nextSibling);
    }
    all().forEach(function (el) {
      if (el.tagName === "A" && (el.getAttribute("href") || "").indexOf("clockout.example") !== -1) {
        el.setAttribute("href", "mailto:donovin@clockout.us");
        if (text(el).indexOf("clockout.example") !== -1) el.textContent = "donovin@clockout.us";
      } else if (el.children.length === 0 && text(el).indexOf("hello@clockout.example") !== -1) {
        el.textContent = text(el).replace("hello@clockout.example", "donovin@clockout.us");
      }
    });
    var q = all().filter(function (el) { return text(el).toLowerCase() === "what happens when i send this?"; })[0];
    if (q) q.textContent = "How fast will I hear back?";
    var a = find("i read your message and reply personally", 400);
    if (a) {
      var p = climb(a, function (n) { return n.tagName === "P" || text(n).length < 400; }, 2);
      p.textContent = "I read every message myself and reply personally, usually the same business day. If we're a fit, I'll offer times for the free look. If we're not, I'll tell you that too.";
    }
  }
  function isContactForm(f) {
    if (f.closest("footer") || f.closest("header")) return false;
    var t = text(f).toLowerCase();
    return !!f.querySelector("textarea") || t.indexOf("where does work get stuck") !== -1 || t.indexOf("slowing you down") !== -1;
  }
  function hideContactForms() {
    Array.prototype.slice.call(document.querySelectorAll("form")).forEach(function (f) {
      if (!isContactForm(f)) return;
      hide(f); /* the form node only — never a climbed ancestor */
    });
  }
  function contactTally() {
    if (document.querySelector(".co-tally")) { hideContactForms(); return; }
    var form = Array.prototype.slice.call(document.querySelectorAll("form")).filter(isContactForm)[0];
    if (!form) return;
    var wrap = climb(form, function (n) { return n.offsetHeight > 200; }, 3);
    var holder = document.createElement("div");
    holder.className = "co-tally";
    holder.innerHTML = '<iframe src="https://tally.so/embed/e5QDAO?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1" width="100%" height="760" frameborder="0" marginheight="0" marginwidth="0" title="Clockout — Free look request" style="border:0;background:transparent"></iframe>';
    wrap.parentElement.insertBefore(holder, wrap);
    hideContactForms();
  }

  /* ---------------- about ---------------- */
  function aboutStats() {
    var anchor = find("person doing the work", 200);
    if (!anchor || document.querySelector(".co-stats")) return;
    /* Hide only the card that holds the anchor. Climbing to "an ancestor containing 815"
       overshoots to the whole Nums grid in the frozen DOM (815 is its own sibling card),
       which removes the 815 and "3 steps" cards from the page. */
    var rowEl = climb(anchor, function (n) {
      var p = n.parentElement;
      return !!p && (p.getAttribute("data-cx-name") === "Nums [cards]" || p.getAttribute("data-framer-name") === "Nums [cards]");
    }, 7);
    if (rowEl === anchor) rowEl = climb(anchor, function (n) { return text(n).indexOf("815") !== -1 && n.querySelectorAll("*").length < 300; }, 7);
    var wrap = document.createElement("div");
    wrap.className = "co-block"; wrap.style.cssText = "padding:8px 24px";
    wrap.innerHTML = statsHTML().replace("co-stats", "co-stats co-stats-light");
    /* The pre-strip page keeps each number card visible and hides only the
       "person doing the work" label wrapper, with the stats block inserted
       where that label sat (after the card's "1"). Reproduce that placement:
       inserting before the whole card changes the text order and the height. */
    var labelEl = anchor;
    while (labelEl.parentElement && text(labelEl.parentElement).toLowerCase() === "person doing the work") labelEl = labelEl.parentElement;
    labelEl.parentElement.insertBefore(wrap, labelEl);
    hide(labelEl);
  }
  function hideAboutGrid() { /* hotfix: climb-hide disabled — see hideTicker note */ }
  function aboutBackground() {
    if (document.querySelector(".co-about")) return;
    var anchor = find("meet your builder", 300) || find("strength over struggle", 400);
    if (!anchor) return;
    var host = climb(anchor, function (n) { return n.offsetHeight > 150; }, 5);
    var block = document.createElement("div");
    block.className = "co-about"; block.style.cssText = "padding:8px 24px";
    block.innerHTML =
      '<img src="/assets/images/k05uGKr9rayIRXZ3VTG02Uzxs-ea3768.png" alt="Donovin Sims, founder of Clockout">' +
      '<div class="co-about-body"><h3>Background</h3>' +
      "<p>Donovin Sims played college baseball at Northern Illinois University, then worked in product operations at Uber and digital product at Walgreens &mdash; the kind of jobs where a broken process costs real money by the hour. He's been building with AI since 2022, sits on the board of Strength Over Struggle in Beloit, Wisconsin, and now does the same process work for owner-led businesses around Roscoe and the Stateline.</p>" +
      "<p>Clockout is new, and I won't pretend otherwise. That's the trade in your favor: product experience from Uber and Walgreens, no agency layers, and a founder whose reputation rides on every job. While I'm building the client list, each project gets my full attention &mdash; there is no junior team to hand you to.</p>" +
      '<div class="co-direct">EMAIL &nbsp;<a href="mailto:donovin@clockout.us">donovin@clockout.us</a><br>CALL OR TEXT &nbsp;<a href="tel:+16087131651">(608) 713-1651</a></div></div>';
    host.parentElement.classList.add("co-about-host");
    host.classList.add("co-about-next");
    host.parentElement.insertBefore(block, host);
  }

  /* ---------------- how it works ---------------- */
  function hiwLedger() {
    if (document.querySelector(".co-ledger")) return;
    var table = document.querySelector("table:not(.co-comparison-table)");
    if (table) {
      Array.prototype.slice.call(table.querySelectorAll("tr")).forEach(function (tr) {
        var cells = Array.prototype.slice.call(tr.querySelectorAll("td"));
        if (cells.length > 1 && cells.slice(1).every(function (td) { return text(td) === "✓"; })) tr.remove();
      });
      insertLedger(climb(table, function (n) { return n.offsetHeight > 200; }, 5));
      return;
    }
    var rowEl = find("bottleneck list", 300);
    if (rowEl) insertLedger(climb(rowEl, function (n) { return n.offsetHeight > 200; }, 6));
  }
  function insertLedger(host) {
    if (!host || document.querySelector(".co-ledger")) return;
    var led = document.createElement("div");
    led.className = "co-ledger";
    led.innerHTML = '<div class="co-ledger-head"><h3>The written bottleneck list</h3><span class="co-tag">Sample &mdash; from a free look, details changed</span></div>' +
      '<table><tr><th>Fix first</th><th>Bottleneck</th><th>Where it leaks time</th></tr>' +
      '<tr><td class="co-order">1</td><td>Missed after-hours inquiries</td><td>Calls and forms after 5 pm wait until the next workday &mdash; most people book whoever replies first.</td></tr>' +
      '<tr><td class="co-order">2</td><td>Quotes chased by text</td><td>Follow-ups live in one person&rsquo;s memory and message history; quiet quotes never get a second touch.</td></tr>' +
      '<tr><td class="co-order">3</td><td>Job details retyped into invoices</td><td>The same names, addresses, and line items get typed two or three times on every job.</td></tr></table>';
    host.parentElement.insertBefore(led, host.nextSibling);
    if ("IntersectionObserver" in window) {
      var rows = led.querySelectorAll("tr");
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (e) {
          if (!e.isIntersecting) return;
          rows.forEach(function (r, i) { setTimeout(function () { r.classList.add("co-lit"); }, i * 450); });
          io.disconnect();
        });
      }, { threshold: 0.3 });
      io.observe(led);
    }
  }

  /* ---------------- blog ---------------- */
  function blogDedupe() {
    var forms = Array.prototype.slice.call(document.querySelectorAll("form")).filter(function (f) {
      return f.querySelector('input[type="email"], input[name*="mail" i]');
    });
    forms.forEach(function (f) {
      if (f.closest("footer")) return;
      hide(f); /* the form node only */
    });
  }

  /* ---------------- global: footer newsletter -> bridge ---------------- */
  function wireNewsletter() {
    var foot = document.querySelector("footer");
    if (!foot) return;
    var form = foot.querySelector("form");
    if (!form || form.hasAttribute("data-co-wired")) return;
    var email = form.querySelector('input[type="email"], input[name*="mail" i]');
    if (!email) return;
    form.setAttribute("data-co-wired", "1");
    form.setAttribute("novalidate", "");
    var hpWrap = document.createElement("div");
    hpWrap.setAttribute("aria-hidden", "true");
    hpWrap.style.cssText = "position:absolute;left:-9999px;top:-9999px;height:0;overflow:hidden";
    ["website", "company", "title"].forEach(function (n) {
      var i = document.createElement("input");
      i.type = "text"; i.name = n; i.tabIndex = -1; i.autocomplete = "off";
      hpWrap.appendChild(i);
    });
    form.appendChild(hpWrap);
    var msg = document.createElement("p");
    msg.className = "co-nl-msg"; msg.setAttribute("role", "status");
    form.appendChild(msg);
    function hp(n) { var i = form.querySelector('input[name="' + n + '"]'); return i ? i.value : ""; }
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var em = (email.value || "").trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em)) { msg.textContent = "That email doesn't look right — check it and try again."; return; }
      var btn = form.querySelector('button[type="submit"], input[type="submit"], button');
      if (btn) btn.disabled = true;
      msg.textContent = "One moment…";
      fetch("https://whop-kit-bridge.emaildonovin.workers.dev/subscribe", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em, website: hp("website"), company: hp("company"), title: hp("title") })
      }).then(function (r) { return r.json().catch(function () { return {}; }); })
        .then(function (d) {
          if (btn) btn.disabled = false;
          if (d && d.ok) { msg.textContent = "Almost done — check your inbox and click the confirmation link to finish subscribing."; form.reset(); }
          else if (d && d.error === "already_subscribed") { msg.textContent = "You're already on the list."; }
          else if (d && d.error === "invalid_email") { msg.textContent = "That email doesn't look right — check it and try again."; }
          else { msg.textContent = "Something hiccuped. Try again in a moment — or just email donovin@clockout.us."; }
        })
        .catch(function () { if (btn) btn.disabled = false; msg.textContent = "Something hiccuped. Try again in a moment — or just email donovin@clockout.us."; });
    });
  }

  function founderAvatar() {
    /* Home founder quote: swap the "DS" monogram in the exact Avatar node for
       the founder photo. Content swap only — no climbing, no hiding. */
    var av = document.getElementById("co-avatar");
    if (!av || av.querySelector("img.co-founder-photo")) return;
    if (text(av) !== "DS") return;
    av.style.overflow = "hidden";
    av.innerHTML = '<img class="co-founder-photo" src="/assets/images/founder-photo.jpg" alt="Donovin Sims" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block">';
  }

  /* ---------------- runner ---------------- */
  function hides() {
    var path = location.pathname.replace(/^\/m(?=\/|$)/, "") || "/";
    if (path === "/" || /index/.test(path)) { $(hideTicker); $(hideToy); }
    if (/about/.test(path)) { $(hideAboutGrid); $(aboutBackground); }
    if (/contact/.test(path)) { $(hideTaking); $(contactTally); }
    if (/blog/.test(path)) $(blogDedupe);
    $(footerWm);
  }
  function run() {
    var path = location.pathname.replace(/^\/m(?=\/|$)/, "") || "/";
    $(banner);
    $(footerLink);
    $(wireNewsletter);
    if (/contact/.test(path)) { $(contactFixes); $(contactTally); }
    if (/services/.test(path)) { $(svcPill); $(svcStepper); }
    if (/about/.test(path)) { $(aboutStats); $(aboutBackground); }
    if (/how-it-works/.test(path)) { $(hiwLedger); }
    if (path === "/" || /index/.test(path)) { $(townsRow); $(homeCalc); $(homeMeasure); $(founderAvatar); }
    hides();
    $(faqFirst);
  }
  document.addEventListener("DOMContentLoaded", function () {
    run();
    setTimeout(run, 900);
    setTimeout(run, 2200);
    setTimeout(run, 4500);
    /* no MutationObserver: it amplified hide mistakes against the live runtime.
       Timed re-runs above cover late hydration for the additive inserts. */
  });
})();

