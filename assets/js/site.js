/* Clockout — static runtime. Replaces the exported site runtime with plain JS
   against the markup that is already in the HTML:
   nav dropdowns + mobile menu, FAQ accordions, the tile grid canvas,
   the hero lattice canvas and the footer clock. */
(function () {
  "use strict";

  var d = document;
  function on(el, ev, fn, opts) { if (el) el.addEventListener(ev, fn, opts || false); }
  function each(list, fn) { Array.prototype.forEach.call(list || [], fn); }
  function ready(fn) {
    if (d.readyState === "loading") d.addEventListener("DOMContentLoaded", fn);
    else fn();
  }

  /* ------------------------------------------------------------------ nav */
  function nav() {
    var el = d.querySelector(".tsl-nav");
    if (!el) return;
    var dd = el.querySelector(".tsl-dd");
    var drop = el.querySelector(".tsl-dd_drop");
    var panels = el.querySelectorAll(".tsl-dd_panel");
    var items = el.querySelectorAll(".tsl-dd_item");
    var open = null;

    function panelFor(k) {
      var found = null;
      each(panels, function (p) { if (p.getAttribute("data-panel") === k) found = p; });
      return found;
    }
    function size(p) {
      if (!drop || !p) return;
      drop.style.height = p.scrollHeight + "px";
      drop.style.width = p.scrollWidth + "px";
    }
    function show(k) {
      var p = panelFor(k);
      if (!p || !drop) return;
      open = k;
      drop.classList.add("is-open");
      each(panels, function (x) {
        var mine = x === p;
        x.classList.toggle("is-on", mine);
        x.setAttribute("aria-hidden", mine ? "false" : "true");
      });
      each(items, function (b) {
        b.setAttribute("aria-expanded", b.getAttribute("data-item") === k ? "true" : "false");
      });
      p.style.transform = "none";
      requestAnimationFrame(function () { size(p); });
    }
    function hide() {
      open = null;
      if (drop) drop.classList.remove("is-open");
      each(panels, function (x) { x.classList.remove("is-on"); x.setAttribute("aria-hidden", "true"); });
      each(items, function (b) { b.setAttribute("aria-expanded", "false"); });
    }

    each(items, function (btn) {
      var k = btn.getAttribute("data-item");
      on(btn, "mouseenter", function () { show(k); });
      on(btn, "focus", function () { show(k); });
      on(btn, "click", function (e) {
        e.preventDefault();
        if (open === k) hide(); else show(k);
      });
    });
    on(dd, "mouseleave", function () {
      if (!dd.contains(d.activeElement)) hide();
    });
    on(d, "keydown", function (e) { if (e.key === "Escape" && open) hide(); });
    on(d, "click", function (e) { if (open && !el.contains(e.target)) hide(); });

    /* mobile panel */
    var toggle = el.querySelector(".tsl-nav_toggle");
    var panel = el.querySelector("#tslNavPanel");
    function setMenuOpen(isOpen) {
      el.classList.toggle("is-open", isOpen);
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
      if (panel) panel.setAttribute("aria-hidden", isOpen ? "false" : "true");
    }
    on(toggle, "click", function () { setMenuOpen(!el.classList.contains("is-open")); });
    on(el, "keydown", function (e) {
      if (e.key !== "Escape" || !el.classList.contains("is-open")) return;
      setMenuOpen(false);
      toggle.focus();
    });
    each(el.querySelectorAll(".tsl-dd_mrow"), function (row) {
      var list = row.nextElementSibling;
      on(row, "click", function () {
        var isOpen = row.getAttribute("aria-expanded") !== "true";
        row.setAttribute("aria-expanded", isOpen ? "true" : "false");
        if (list && list.classList.contains("tsl-dd_mlist")) {
          list.classList.toggle("is-open", isOpen);
          list.setAttribute("aria-hidden", isOpen ? "false" : "true");
        }
      });
    });
    each(el.querySelectorAll(".tsl-nav_panel a, .tsl-nav_actions a"), function (a) {
      on(a, "click", function () {
        if (toggle) setMenuOpen(false);
      });
    });
  }

  /* ------------------------------------------------------------------ faq */
  function faq() {
    each(d.querySelectorAll(".tsl-faq_item"), function (item) {
      var q = item.querySelector(".tsl-faq_q");
      if (!q) return;
      on(q, "click", function () {
        var willOpen = !item.classList.contains("is-open");
        each(item.parentElement.children, function (sib) {
          sib.classList.remove("is-open");
          var b = sib.querySelector(".tsl-faq_q");
          if (b) b.setAttribute("aria-expanded", "false");
        });
        item.classList.toggle("is-open", willOpen);
        q.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });
    });
  }

  /* ----------------------------------------------------------- tile grid */
  function tiles() {
    var box = d.querySelector(".tsl-bb");
    if (!box) return;
    var cv = box.querySelector("canvas");
    var out = box.querySelector(".tsl-bb_bar b");
    var clear = box.querySelector(".tsl-bb_bar button");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var COLS = 7, ROWS = 7, BLOCK = 26;
    var stacks = {};
    var hits = [];
    var key = function (x, y) { return x + "," + y; };
    var height = function (x, y) { return stacks[key(x, y)] || 0; };
    var initial = [[3, 3, 1], [4, 3, 1], [3, 4, 1], [4, 4, 1]];

    function reset() {
      stacks = {};
      initial.forEach(function (s) { stacks[key(s[0], s[1])] = s[2]; });
    }
    function count() {
      var n = 0;
      for (var k in stacks) if (Object.prototype.hasOwnProperty.call(stacks, k)) n += stacks[k];
      return n;
    }
    function label() {
      if (out) out.textContent = ("0" + count()).slice(-2);
      cv.setAttribute("aria-label",
        "Interactive isometric grid. " + count() + " tiles stacked. Click a tile to stack a tile.");
    }

    function fit() {
      var rect = cv.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.max(1, Math.round(rect.width * dpr));
      cv.height = Math.max(1, Math.round(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      return { w: rect.width, h: rect.height };
    }

    function draw() {
      var size = fit();
      var w = size.w, h = size.h;
      ctx.clearRect(0, 0, w, h);
      var tw = Math.max(46, Math.min((w - 48) / COLS, (h - 80) / (ROWS / 2)));
      var th = tw / 2;
      var cx = w / 2, cy = h / 2 + BLOCK;
      hits = [];

      function pt(x, y, z) {
        return [cx + (x - y) * (tw / 2), cy + (x + y) * (th / 2) - z * BLOCK];
      }
      function poly(pts, fill) {
        ctx.beginPath();
        ctx.moveTo(pts[0][0], pts[0][1]);
        for (var i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = "#0B0B0D";
        ctx.lineWidth = 1;
        ctx.lineJoin = "round";
        ctx.stroke();
      }

      // plates first, back to front so a raised stack covers the plate behind it
      var cells = [];
      for (var s = 0; s <= COLS + ROWS - 2; s++) {
        for (var x = 0; x < COLS; x++) {
          var y = s - x;
          if (y < 0 || y >= ROWS) continue;
          cells.push([x, y]);
        }
      }
      cells.forEach(function (c) {
        var x = c[0], y = c[1];
        var top = pt(x, y, 0), right = pt(x + 1, y, 0);
        var bottom = pt(x + 1, y + 1, 0), left = pt(x, y + 1, 0);
        ctx.beginPath();
        ctx.moveTo(top[0], top[1]); ctx.lineTo(right[0], right[1]);
        ctx.lineTo(bottom[0], bottom[1]); ctx.lineTo(left[0], left[1]);
        ctx.closePath();
        ctx.fillStyle = "#FFFFFF";
        ctx.fill();
        ctx.strokeStyle = "rgba(11,11,13,.35)";
        ctx.lineWidth = 1;
        ctx.stroke();
        hits.push({ x: x, y: y, poly: [top, right, bottom, left] });
      });
      // cubes
      cells.forEach(function (c) {
        var x = c[0], y = c[1], n = height(x, y);
        for (var z = 0; z < n; z++) {
          var l0 = pt(x, y + 1, z + 1), b0 = pt(x + 1, y + 1, z + 1);
          var r0 = pt(x + 1, y, z + 1), t0 = pt(x, y, z + 1);
          var l1 = pt(x, y + 1, z), b1 = pt(x + 1, y + 1, z), r1 = pt(x + 1, y, z);
          poly([l0, b0, b1, l1], "#1E33D4");
          poly([r0, b0, b1, r1], "#16259F");
          poly([t0, r0, b0, l0], "#2B45FF");
        }
      });
      label();
    }

    function inside(poly, px, py) {
      var hit = false;
      for (var i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        var xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
        if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / (yj - yi) + xi)) hit = !hit;
      }
      return hit;
    }

    on(cv, "click", function (e) {
      var r = cv.getBoundingClientRect();
      var px = e.clientX - r.left, py = e.clientY - r.top;
      for (var i = hits.length - 1; i >= 0; i--) {
        if (inside(hits[i].poly, px, py)) {
          var k = key(hits[i].x, hits[i].y);
          stacks[k] = (stacks[k] || 0) + 1;
          draw();
          return;
        }
      }
    });
    on(clear, "click", function () { stacks = {}; draw(); });
    on(window, "resize", function () { clearTimeout(draw._t); draw._t = setTimeout(draw, 120); });

    reset();
    draw();
  }

  /* ---------------------------------------------------------- hero lattice */
  function lattice() {
    var cv = d.querySelector(".tsl-hm canvas");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    function draw() {
      var rect = cv.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(rect.width * dpr);
      cv.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var w = rect.width, h = rect.height;
      ctx.clearRect(0, 0, w, h);
      var cx = w * 0.68, cy = h * 0.5, r = Math.min(w * 0.34, h * 0.46);
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.8, cy);
      ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.8, cy);
      ctx.closePath();
      ctx.clip();
      var step = 26;
      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(11,11,13,.07)";
      for (var i = -h; i < w + h; i += step) {
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h / Math.sqrt(3), h); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i - h / Math.sqrt(3), h); ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = "rgba(11,11,13,.16)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(cx, cy - r); ctx.lineTo(cx + r * 0.8, cy);
      ctx.lineTo(cx, cy + r); ctx.lineTo(cx - r * 0.8, cy);
      ctx.closePath();
      ctx.stroke();
      ctx.strokeStyle = "rgba(11,11,13,.10)";
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.62); ctx.lineTo(cx + r * 0.496, cy);
      ctx.lineTo(cx, cy + r * 0.62); ctx.lineTo(cx - r * 0.496, cy);
      ctx.closePath();
      ctx.stroke();
    }
    on(window, "resize", function () { clearTimeout(draw._t); draw._t = setTimeout(draw, 150); });
    draw();
    setTimeout(draw, 400);
  }

  /* ----------------------------------------------------------------- clock */
  function clock() {
    /* The footer's "Local Time" component: <span>Roscoe <span tabular-nums>04:17:55</span></span>.
       The "Based in Roscoe" line has no timestamp in the original page. */
    var box = d.querySelector('[data-cx-name="Local Time"]');
    var el = box && box.querySelector('span[style*="tabular-nums"]');
    if (!el) return;
    function p(n) { return ("0" + n).slice(-2); }
    function tick() {
      var now = new Date();
      var hh, mm, ss;
      try {
        var parts = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Chicago", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false
        }).formatToParts(now);
        var get = function (t) { var v = ""; parts.forEach(function (x) { if (x.type === t) v = x.value; }); return v; };
        hh = get("hour"); mm = get("minute"); ss = get("second");
      } catch (e) {
        hh = p(now.getHours()); mm = p(now.getMinutes()); ss = p(now.getSeconds());
      }
      el.textContent = hh + ":" + mm + ":" + ss;
    }
    tick();
    setInterval(tick, 1000);
  }

  ready(function () {
    nav(); faq(); tiles(); lattice(); clock();
  });
})();
