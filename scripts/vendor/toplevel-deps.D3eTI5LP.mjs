import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  E as r,
  I as i,
  P as a,
  R as o,
  _ as s,
  b as c,
  c as l,
  j as u,
  l as d,
  o as f,
  p,
  s as m,
  w as h,
  y as g,
} from "./react.Dxe_2v0O.mjs";
import { S as _, a as v, r as y, t as b } from "./motion.CD3k2nee.mjs";
import {
  $ as x,
  A as S,
  C,
  D as w,
  E as T,
  L as E,
  R as D,
  T as O,
  Tt as k,
  U as A,
  _t as ee,
  a as j,
  dt as M,
  f as N,
  g as P,
  i as F,
  j as I,
  k as L,
  l as te,
  lt as ne,
  o as R,
  pt as re,
  st as ie,
  u as ae,
  ut as oe,
  vt as se,
  w as z,
  x as ce,
  yt as le,
} from "./framer.DYtsuU-a.mjs";
function ue(e) {
  let t = null;
  for (let n = e?.parentElement || null; n; n = n.parentElement)
    if (n.dataset?.framerComponentType === `Frame`) {
      if (/^(Desktop|Tablet|Phone)$/.test(n.dataset.framerName || ``)) return n;
      t = n;
    }
  return t;
}
function de(e) {
  r(() => {
    if (!Se()) return;
    let t = ue(e.current);
    t && getComputedStyle(t).containerType === `normal` && (t.style.containerType = `inline-size`);
  }, []);
}
function fe() {
  let [e, t] = s(!1);
  return (
    g(() => {
      if (o === void 0 || !o.matchMedia) return;
      let e = o.matchMedia(`(prefers-reduced-motion: reduce)`);
      t(e.matches);
      let n = () => t(e.matches);
      return (e.addEventListener?.(`change`, n), () => e.removeEventListener?.(`change`, n));
    }, []),
    e
  );
}
function pe(e, t = 0.88, n = !0) {
  let [r, i] = s(!1);
  return (
    g(() => {
      if (!n || !e.current || r) return;
      let a = new IntersectionObserver(
        (e) => {
          e[0].isIntersecting && (i(!0), a.disconnect());
        },
        { rootMargin: `0px 0px -${Math.round((1 - t) * 100)}% 0px` }
      );
      return (a.observe(e.current), () => a.disconnect());
    }, [n, r]),
    r
  );
}
function me(e, t, n, r = !0) {
  g(() => {
    if (!r) return;
    let i = e(),
      a = 0,
      o = performance.now();
    n(i);
    let s = (r) => {
      let c = Math.min(0.1, (r - o) / 1e3);
      o = r;
      let l = e();
      ((i += (l - i) * (1 - Math.exp(-c / (t / 4)))),
        Math.abs(l - i) < 5e-4 && (i = l),
        n(i),
        (a = requestAnimationFrame(s)));
    };
    return ((a = requestAnimationFrame(s)), () => cancelAnimationFrame(a));
  }, [r]);
}
function he(e, t, n, r, i) {
  if (!e) return 0;
  let a = e.getBoundingClientRect(),
    s = o.innerHeight,
    c = (t === `top` ? a.top : a.bottom) - n * s,
    l = (r === `top` ? a.top : a.bottom) - i * s;
  return c === l ? +(c <= 0) : Ce(c / (c - l), 0, 1);
}
function ge(e) {
  let t = e >>> 0;
  return () => (t = (t * 1664525 + 1013904223) >>> 0) / 4294967296;
}
function _e(e, t, n, r, i) {
  let { x: a, y: o, z: s = 0, w: c = 1, d: l = 1, h: u = 1, cls: d = `` } = e,
    f = (e, i, a) =>
      Ee(e, i, a, t, n, r)
        .map((e) => +e.toFixed(2))
        .join(`,`),
    p = [f(a, o, s + u), f(a + c, o, s + u), f(a + c, o + l, s + u), f(a, o + l, s + u)].join(` `),
    m = [f(a, o + l, s + u), f(a + c, o + l, s + u), f(a + c, o + l, s), f(a, o + l, s)].join(` `),
    h = [f(a + c, o, s + u), f(a + c, o + l, s + u), f(a + c, o + l, s), f(a + c, o, s)].join(` `),
    [g, _, v, y] = Te(d),
    b = `stroke="${i || y}" stroke-width="1" stroke-linejoin="round" vector-effect="non-scaling-stroke"${d.includes(`is-wire`) ? ` stroke-dasharray="3 3"` : ``}`;
  return `<g class="box ${d}"><polygon class="l" points="${m}" fill="${_}" ${b}/><polygon class="r" points="${h}" fill="${v}" ${b}/><polygon class="t" points="${p}" fill="${g}" ${b}/></g>`;
}
var B, V, ve, ye, be, H, xe, U, Se, W, Ce, we, Te, Ee, De, Oe, ke, Ae, je, Me;
function Ne() {
  return (Ne = e(() => {
    (i(),
      m(),
      h(),
      A(),
      (B = {
        paper: `#FFFFFF`,
        paper2: `#F5F5F3`,
        ink: `#0B0B0D`,
        ink2: `#47474E`,
        muted: `#8D8D95`,
        line: `rgba(11,11,13,.085)`,
        line2: `rgba(11,11,13,.22)`,
        accent: `#2337FF`,
        accentTop: `#5767FF`,
        accentSide: `#1322C4`,
        faceTop: `#FFFFFF`,
        faceL: `#F0F0EE`,
        faceR: `#DFDFDB`,
        night: `#0B0B0D`,
        night2: `#151518`,
        nightLine: `rgba(255,255,255,.1)`,
        nightText: `#F3F3F1`,
        nightMuted: `#8E8E96`,
        nightTop: `#2A2A2F`,
        nightL: `#18181C`,
        nightR: `#101013`,
      }),
      (V = {
        display: `"Fraunces", "Iowan Old Style", "Times New Roman", serif`,
        body: `"Inter Tight", system-ui, -apple-system, "Segoe UI", sans-serif`,
        mono: `"Martian Mono", ui-monospace, "SF Mono", Menlo, monospace`,
      }),
      (ve = `"opsz" 72, "SOFT" 0, "WONK" 0`),
      (ye = `"wdth" 87.5`),
      (be = `../../styles/css2-d8f40b.css`),
      (H = () => /*#__PURE__*/ f(`link`, { rel: `stylesheet`, href: be })),
      (xe = {
        expoOut: (e) => (e >= 1 ? 1 : 1 - 2 ** (-10 * e)),
        power2Out: (e) => 1 - (1 - e) ** 3,
        power3Out: (e) => 1 - (1 - e) ** 4,
        power2InOut: (e) => (e < 0.5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2),
        sineInOut: (e) => -(Math.cos(Math.PI * e) - 1) / 2,
      }),
      (U = `cubic-bezier(.2,.7,.1,1)`),
      (Se = () => k.current() === k.canvas),
      (W = Math.cos(Math.PI / 6)),
      (Ce = (e, t, n) => Math.max(t, Math.min(n, e))),
      (we = (e) => 1 - (1 - e) ** 3),
      (Te = (e = ``) =>
        e.includes(`is-accent`)
          ? [B.accentTop, B.accent, B.accentSide, B.ink]
          : e.includes(`is-wire`)
            ? [`none`, `none`, `none`, B.ink2]
            : e.includes(`is-ghost`)
              ? [B.paper, B.paper, B.paper, B.line2]
              : e.includes(`is-night`)
                ? [B.nightTop, B.nightL, B.nightR, `rgba(255,255,255,.5)`]
                : [B.faceTop, B.faceL, B.faceR, B.ink]),
      (Ee = (e, t, n, r, i, a) => [i + (e - t) * r * W, a + (e + t) * r * 0.5 - n * r]),
      (De = (e, t, n, r) => e.map((e) => _e(e, t, n, r)).join(``)),
      (Oe = (e, t, n, r = `start`, i = 7, a = B.ink2) =>
        `<text font-family="Martian Mono, monospace" font-size="${i}" letter-spacing="${(i * 0.04).toFixed(2)}" fill="${a}" style="text-transform:uppercase;font-variation-settings:'wdth' 87.5" x="${e.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="${r}">${n}</text>`),
      (ke = `
@property --d{syntax:"<length>";inherits:true;initial-value:0px}
.tsl-mono{font-family:${V.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${ye};font-weight:400}
.tsl-display{font-family:${V.display};font-weight:360;font-variation-settings:${ve};letter-spacing:-.02em;font-style:normal}
.tsl-btn{--d:6px;--face:${B.ink};--fg:${B.paper};--side:${B.accent};--side-2:${B.accentSide};--edge:${B.ink};
  position:relative;display:inline-flex;align-items:center;justify-content:center;gap:.5rem;height:2.75rem;padding-inline:1.125rem;margin:0 6px 6px 0;box-sizing:border-box;
  font-family:${V.body};font-size:.9375rem;line-height:100%;font-weight:500;letter-spacing:-.01em;white-space:nowrap;text-decoration:none;
  background:var(--face);color:var(--fg);border:1px solid var(--edge);border-radius:0;cursor:pointer;
  transform:translate(calc(6px - var(--d)),calc(6px - var(--d)));transition:--d .3s ${U},background-color .25s,color .25s}
.tsl-btn::before,.tsl-btn::after{content:"";position:absolute;border:1px solid var(--edge);pointer-events:none;box-sizing:border-box}
.tsl-btn::before{top:-1px;left:calc(100% + 1px);width:calc(var(--d) + 1px);height:calc(100% + 2px);background:var(--side-2);border-left:0;transform-origin:0 0;transform:skewY(45deg)}
.tsl-btn::after{left:-1px;top:calc(100% + 1px);width:calc(100% + 2px);height:calc(var(--d) + 1px);background:var(--side);border-top:0;transform-origin:0 0;transform:skewX(45deg)}
.tsl-btn:hover{--d:2px}
.tsl-btn:active{--d:0px}
.tsl-btn:focus-visible{outline:2px solid ${B.accent};outline-offset:3px}
.tsl-btn_arrow{width:.6875rem;height:.6875rem;transition:transform .35s ${U};flex:none}
.tsl-btn:hover .tsl-btn_arrow{transform:translate(2px,-2px)}
.tsl-btn.is-secondary{--face:${B.paper};--fg:${B.ink};--side:${B.faceL};--side-2:${B.faceR}}
.tsl-btn.is-secondary:hover{--side:${B.accent};--side-2:${B.accentSide}}
.tsl-btn.is-night{--edge:${B.nightText}}
.tsl-btn.is-night.is-secondary{--face:${B.night};--fg:${B.nightText};--edge:${B.nightText};--side:${B.nightTop};--side-2:${B.nightL}}
.tsl-btn.is-full{width:calc(100% - 6px)}
@media (prefers-reduced-motion:reduce){.tsl-btn,.tsl-btn_arrow{transition-duration:.01ms!important}}
`),
      (Ae = (e) => /*#__PURE__*/ f(`style`, { dangerouslySetInnerHTML: { __html: e } })),
      (je = (e = `tsl-btn_arrow`, t) =>
        /*#__PURE__*/ f(`svg`, {
          className: e,
          viewBox: `0 0 11 11`,
          fill: `none`,
          "aria-hidden": `true`,
          style: t ? { width: t, height: t } : void 0,
          children: /*#__PURE__*/ f(`path`, {
            d: `M1 10 10 1M3.5 1H10v6.5`,
            stroke: `currentColor`,
            strokeWidth: `1.2`,
          }),
        })),
      (Me = (e = !1) =>
        /*#__PURE__*/ d(`svg`, {
          viewBox: `0 0 12 12`,
          "aria-hidden": `true`,
          style: { width: 12, height: 12, flex: `none`, display: `block` },
          children: [
            /*#__PURE__*/ f(`path`, { d: `M6 .8 10.6 3.4 6 6 1.4 3.4Z`, fill: B.accent }),
            /*#__PURE__*/ f(`path`, {
              d: `M1.4 3.4V8.6L6 11.2V6M10.6 3.4V8.6L6 11.2`,
              fill: `none`,
              stroke: e ? B.nightText : B.ink,
              strokeWidth: `1`,
            }),
          ],
        })));
  }))();
}
function G() {
  return (G = e(() => {
    Ne();
  }))();
}
function Pe({ hint: e, style: t }) {
  let n = c(null),
    r = c(null);
  de(r);
  let i = fe() || Be(),
    [a, l] = s(168);
  return (
    g(() => {
      let e = n.current;
      if (!e) return;
      let t = [],
        r = 0;
      for (let e of `clockout`) {
        let n = He[e];
        (n.forEach((e, n) =>
          [...e].forEach((e, i) => e === `#` && t.push({ c: r + i, z: (4 - n) * 2, L: 0, drop: 0 }))
        ),
          (r += n[0].length + 1));
      }
      l(t.length);
      let a = r - 1,
        s = e.getContext(`2d`),
        c = 0,
        u = 0,
        d = 1,
        f = 0,
        p = 0,
        m = null,
        h = !1,
        g = 0,
        _ = 0,
        v = () => {
          let t = Math.min(o.devicePixelRatio || 1, 2);
          ((c = e.clientWidth),
            (u = e.clientHeight),
            (e.width = c * t),
            (e.height = u * t),
            s.setTransform(t, 0, 0, t, 0, 0),
            (d = Math.min(c / (a * 2 * W + 0.1), u / 12.6)),
            (f = (c - a * 2 * d * W) / 2 + d * W),
            (p = u - 1.25 * d));
        },
        y = (e, t, n) => [f + (e - t) * d * W, p + (e + t) * d * 0.5 - n * d],
        b = (e, t) => {
          (s.beginPath(),
            e.forEach((e, t) => (t ? s.lineTo(e[0], e[1]) : s.moveTo(e[0], e[1]))),
            s.closePath(),
            (s.fillStyle = t),
            s.fill(),
            s.stroke());
        },
        x = (e) => {
          let n = (e - g) / 1e3;
          (s.clearRect(0, 0, c, u),
            (s.lineWidth = 0.9),
            (s.strokeStyle = B.ink),
            (s.lineJoin = `round`));
          let r = ((n * 6) % (a + 16)) - 8;
          for (let e of t) {
            let [t, a] = y(e.c + 0.5, -e.c + 0.5, e.z + 1),
              o = i ? 0 : 0.5 * Math.exp(-((e.c - r) ** 2) / 3);
            if (m) {
              let e = Math.hypot(m[0] - t, m[1] - a) / (d * 2.4);
              o = Math.max(o, 1.6 * Math.exp(-e * e));
            }
            ((e.L += (o - e.L) * (i ? 1 : 0.14)),
              (e.drop = i ? 0 : 12 * (1 - we(Ce((n - e.c * 0.035 - e.z * 0.025) / 0.9, 0, 1)))));
          }
          let o = [...t].sort((e, t) => e.z + e.L - (t.z + t.L));
          for (let e of o) {
            let t = e.c,
              n = -e.c,
              r = e.z + e.L + e.drop,
              i = e.L > 0.7,
              a = [y(t, n, r + 2), y(t + 1, n, r + 2), y(t + 1, n + 1, r + 2), y(t, n + 1, r + 2)],
              o = [y(t, n + 1, r + 2), y(t + 1, n + 1, r + 2), y(t + 1, n + 1, r), y(t, n + 1, r)],
              s = [y(t + 1, n, r + 2), y(t + 1, n + 1, r + 2), y(t + 1, n + 1, r), y(t + 1, n, r)];
            (b(o, i ? B.accent : B.faceL),
              b(s, i ? B.accentSide : B.faceR),
              b(a, i ? B.accentTop : B.faceTop));
          }
        },
        S = (e) => {
          h && (x(e), i || (_ = requestAnimationFrame(S)));
        },
        C = new IntersectionObserver((e) => {
          ((h = e[0].isIntersecting),
            cancelAnimationFrame(_),
            h && ((g ||= performance.now()), (_ = requestAnimationFrame(S))));
        });
      C.observe(e);
      let w = new ResizeObserver(() => {
        (v(), i && x(performance.now()));
      });
      w.observe(e);
      let T = (t) => {
          let n = e.getBoundingClientRect();
          ((m = [t.clientX - n.left, t.clientY - n.top]), i && x(performance.now()));
        },
        E = () => {
          ((m = null), i && x(performance.now()));
        };
      return (
        e.addEventListener(`pointermove`, T),
        e.addEventListener(`pointerleave`, E),
        v(),
        i && ((g = performance.now()), requestAnimationFrame((e) => x(e))),
        () => {
          (C.disconnect(),
            w.disconnect(),
            cancelAnimationFrame(_),
            e.removeEventListener(`pointermove`, T),
            e.removeEventListener(`pointerleave`, E));
        }
      );
    }, [i]),
    /*#__PURE__*/ d(`div`, {
      ref: r,
      style: {
        position: `relative`,
        width: `100%`,
        padding: `clamp(2.5rem,5cqw,4.5rem) clamp(1rem,3cqw,3rem)`,
        boxSizing: `border-box`,
        ...t,
      },
      children: [
        H(),
        /*#__PURE__*/ f(`style`, {
          dangerouslySetInnerHTML: {
            __html: `@media (max-width:767px){.tsl-vox_coord{display:none}} @container (max-width:767px){.tsl-vox_coord{display:none}}`,
          },
        }),
        /*#__PURE__*/ f(`span`, {
          style: { ...q, position: `absolute`, left: `1.5rem`, top: `1rem`, color: B.muted },
          children: e,
        }),
        /*#__PURE__*/ d(`span`, {
          className: `tsl-vox_coord`,
          style: { ...q, position: `absolute`, right: `1rem`, top: `1rem`, color: B.muted },
          children: [a, ` blocks · iso 30°`],
        }),
        /*#__PURE__*/ f(`canvas`, {
          ref: n,
          "aria-hidden": `true`,
          style: {
            display: `block`,
            width: `100%`,
            height: `clamp(7rem,24cqw,22rem)`,
            touchAction: `pan-y`,
          },
        }),
      ],
    })
  );
}
function Fe({ city: e, timeZone: t, style: n }) {
  let [r, i] = s(`--:--:--`);
  return (
    g(() => {
      let e;
      try {
        e = new Intl.DateTimeFormat(`en-GB`, {
          timeZone: t,
          hour: `2-digit`,
          minute: `2-digit`,
          second: `2-digit`,
        });
      } catch {
        e = new Intl.DateTimeFormat(`en-GB`, {
          hour: `2-digit`,
          minute: `2-digit`,
          second: `2-digit`,
        });
      }
      let n = () => i(e.format(/* @__PURE__ */ new Date()));
      n();
      let r = setInterval(n, 1e3);
      return () => clearInterval(r);
    }, [t]),
    /*#__PURE__*/ d(`span`, {
      style: { ...q, color: B.muted, whiteSpace: `nowrap`, ...n },
      children: [
        H(),
        e,
        ` `,
        /*#__PURE__*/ f(`span`, { style: { fontVariantNumeric: `tabular-nums` }, children: r }),
      ],
    })
  );
}
function Ie({ regions: e, style: t }) {
  let [n, r] = s(e.map((e) => e.ms)),
    i = fe();
  return (
    g(() => {
      if ((r(e.map((e) => e.ms)), i || Be())) return;
      let t = setInterval(
        () => r(e.map((e) => e.ms + Math.round((Math.random() - 0.5) * 8))),
        1800
      );
      return () => clearInterval(t);
    }, [e, i]),
    /*#__PURE__*/ d(`div`, {
      style: { display: `grid`, gap: `.375rem`, width: `100%`, ...t },
      children: [
        H(),
        e.map((e, t) =>
          /*#__PURE__*/ d(
            `div`,
            {
              style: {
                ...q,
                display: `grid`,
                gridTemplateColumns: `3rem minmax(0,1fr) 3rem`,
                alignItems: `center`,
                gap: `.75rem`,
                color: B.ink2,
                fontVariantNumeric: `tabular-nums`,
              },
              children: [
                /*#__PURE__*/ f(`span`, { children: e.code }),
                /*#__PURE__*/ f(`span`, {
                  style: { height: 5, background: B.line, position: `relative` },
                  children: /*#__PURE__*/ f(`span`, {
                    style: {
                      position: `absolute`,
                      top: 0,
                      bottom: 0,
                      left: 0,
                      width: `${n[t] ?? e.ms}%`,
                      background: B.ink,
                    },
                  }),
                }),
                /*#__PURE__*/ d(`span`, {
                  style: { textAlign: `right` },
                  children: [n[t] ?? e.ms, ` ms`],
                }),
              ],
            },
            t
          )
        ),
      ],
    })
  );
}
function Le({ links: e, style: t }) {
  return /*#__PURE__*/ d(`div`, {
    className: `tsl-soc`,
    style: t,
    children: [
      H(),
      /*#__PURE__*/ f(`style`, { dangerouslySetInnerHTML: { __html: We } }),
      e.map((e, t) =>
        /*#__PURE__*/ d(
          `a`,
          { href: Ve(e, Ue), target: `_blank`, rel: `noopener`, children: [e.label, je(``, 9)] },
          t
        )
      ),
    ],
  });
}
function Re({ link: e, style: t }) {
  return /*#__PURE__*/ d(`a`, {
    href: e,
    "aria-label": `Clockout home`,
    className: `tsl-logo`,
    style: {
      display: `inline-flex`,
      alignItems: `center`,
      gap: `.5rem`,
      fontFamily: V.display,
      fontSize: `1.5rem`,
      lineHeight: `100%`,
      fontWeight: 380,
      fontVariationSettings: `"opsz" 72, "SOFT" 0, "WONK" 0`,
      letterSpacing: `-.03em`,
      color: B.ink,
      textDecoration: `none`,
      ...t,
    },
    children: [
      H(),
      /*#__PURE__*/ f(`style`, {
        dangerouslySetInnerHTML: {
          __html: `.tsl-logo .lt{transition:transform .5s cubic-bezier(.2,.7,.1,1);transform-box:fill-box;transform-origin:center}.tsl-logo:hover .lt{transform:translateY(-2px)}`,
        },
      }),
      /*#__PURE__*/ d(`svg`, {
        viewBox: `0 0 22 22`,
        fill: `none`,
        "aria-hidden": `true`,
        style: { width: `1.375rem`, height: `1.375rem`, flex: `none`, display: `block` },
        children: [
          /*#__PURE__*/ f(`path`, {
            className: `lt`,
            d: `M11 1.5 19.2 6.25 11 11 2.8 6.25Z`,
            fill: B.accent,
            stroke: B.ink,
            strokeWidth: `1.2`,
            strokeLinejoin: `round`,
          }),
          /*#__PURE__*/ f(`path`, {
            d: `M2.8 6.25V15.75L11 20.5V11M19.2 6.25V15.75L11 20.5`,
            stroke: B.ink,
            strokeWidth: `1.2`,
            strokeLinejoin: `round`,
          }),
        ],
      }),
      `clockout`,
    ],
  });
}
function K({ links: e, style: t }) {
  return /*#__PURE__*/ d(`nav`, {
    className: `tsl-flinks`,
    style: t,
    children: [
      H(),
      /*#__PURE__*/ f(`style`, { dangerouslySetInnerHTML: { __html: Ke } }),
      e.map((e, t) =>
        /*#__PURE__*/ f(
          P,
          { href: Ve(e, Ge), children: /*#__PURE__*/ f(`a`, { children: e.label }) },
          t
        )
      ),
    ],
  });
}
function ze({ label: e, link: t, newTab: n, style: r }) {
  let i = fe(),
    a = !t;
  return /*#__PURE__*/ d(`a`, {
    href: a ? `#top` : t,
    target: !a && n ? `_blank` : void 0,
    rel: !a && n ? `noopener` : void 0,
    className: `tsl-top`,
    style: { ...q, ...r },
    onClick: (e) => {
      a && (e.preventDefault(), o.scrollTo({ top: 0, behavior: i ? `auto` : `smooth` }));
    },
    children: [H(), /*#__PURE__*/ f(`style`, { dangerouslySetInnerHTML: { __html: qe } }), e],
  });
}
var q, Be, Ve, He, Ue, We, Ge, Ke, qe;
function Je() {
  return (Je = e(() => {
    (i(),
      m(),
      h(),
      A(),
      G(),
      (q = {
        fontFamily: V.mono,
        fontSize: `.6875rem`,
        lineHeight: `140%`,
        letterSpacing: `.04em`,
        textTransform: `uppercase`,
        fontVariationSettings: ye,
      }),
      (Be = () => k.current() === k.canvas),
      (Ve = (e, t) => e.link || t.find((t) => t.label === e.label)?.link),
      (He = {
        t: [`.#.`, `###`, `.#.`, `.#.`, `.##`],
        c: [`.##.`, `#...`, `#...`, `#...`, `.##.`],
        o: [`.##.`, `#..#`, `#..#`, `#..#`, `.##.`],
        k: [`#..#`, `#.#.`, `##..`, `#.#.`, `#..#`],
        u: [`#..#`, `#..#`, `#..#`, `#..#`, `.##.`],
        e: [`.##.`, `#..#`, `####`, `#...`, `.###`],
        s: [`.###`, `#...`, `.##.`, `...#`, `###.`],
        l: [`##.`, `.#.`, `.#.`, `.#.`, `.##`],
      }),
      (Pe.displayName = `Voxel Wordmark`),
      w(Pe, { hint: { type: R.String, title: `Hint`, defaultValue: `Move across the wordmark` } }),
      (Fe.displayName = `Clock`),
      w(Fe, {
        city: { type: R.String, title: `City`, defaultValue: `Roscoe` },
        timeZone: {
          type: R.String,
          title: `Time zone`,
          defaultValue: `America/Chicago`,
          description: `An IANA time zone, e.g. America/New_York.`,
        },
      }),
      (Ie.displayName = `Regions`),
      w(Ie, {
        regions: {
          type: R.Array,
          title: `Regions`,
          control: {
            type: R.Object,
            controls: {
              code: { type: R.String, title: `Code`, defaultValue: `fra` },
              ms: { type: R.Number, title: `ms`, defaultValue: 41, min: 1, max: 100 },
            },
          },
          defaultValue: [
            { code: `fra`, ms: 41 },
            { code: `iad`, ms: 38 },
            { code: `sin`, ms: 52 },
          ],
        },
      }),
      (Ue = [
        { label: `X`, link: `https://x.com` },
        { label: `LinkedIn`, link: `https://www.linkedin.com` },
        { label: `GitHub`, link: `https://github.com` },
        { label: `YouTube`, link: `https://www.youtube.com` },
      ]),
      (We = `
.tsl-soc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.5rem 1rem;align-content:end;width:100%}
.tsl-soc a{display:flex;justify-content:space-between;align-items:center;font-family:${V.body};font-size:.9375rem;line-height:130%;color:${B.ink2};border-bottom:1px solid ${B.line};padding-block:.375rem;text-decoration:none;transition:color .2s,border-color .2s}
.tsl-soc a:hover{color:${B.accent};border-color:${B.accent}}
`),
      (Le.displayName = `Social Links`),
      w(Le, {
        links: {
          type: R.Array,
          title: `Links`,
          control: {
            type: R.Object,
            controls: {
              label: { type: R.String, title: `Label`, defaultValue: `X` },
              link: { type: R.Link, title: `Link` },
            },
          },
          defaultValue: Ue,
        },
      }),
      (Re.displayName = `Logo`),
      w(Re, { link: { type: R.Link, title: `Link`, defaultValue: `/` } }),
      (Ge = [
        { label: `Home`, link: `/` },
        { label: `Services`, link: `/services` },
        { label: `Working together`, link: `/how-it-works` },
      ]),
      (Ke = `
.tsl-flinks{display:grid;gap:.5rem;align-content:start}
.tsl-flinks a{font-family:${V.body};font-size:.9375rem;line-height:130%;color:${B.ink2};text-decoration:none;transition:color .2s;width:fit-content}
.tsl-flinks a:hover{color:${B.accent}}
`),
      (K.displayName = `Footer Links`),
      w(K, {
        links: {
          type: R.Array,
          title: `Links`,
          control: {
            type: R.Object,
            controls: {
              label: { type: R.String, title: `Label`, defaultValue: `Product` },
              link: { type: R.Link, title: `Link` },
            },
          },
          defaultValue: Ge,
        },
      }),
      (qe = `.tsl-top{display:block;box-sizing:border-box;width:100%;padding:1.125rem 1.5rem;color:${B.muted};text-decoration:none;transition:color .2s}.tsl-top:hover{color:${B.ink}}`),
      (ze.displayName = `Footer Base Link`),
      w(ze, {
        label: { type: R.String, title: `Label`, defaultValue: `Back to top ↑` },
        link: {
          type: R.Link,
          title: `Link`,
          description: `Leave empty to scroll back to the top of the page.`,
        },
        newTab: { type: R.Boolean, title: `New tab`, defaultValue: !1, hidden: (e) => !e.link },
      }));
  }))();
}
function Ye({ start: e, label: t, count: n, surface: r, tone: i, style: a }) {
  let [o, c] = s(e),
    l = fe(),
    u = k.current() === k.canvas;
  return (
    g(() => {
      if ((c(e), !n || l || u)) return;
      let t = e,
        r = setInterval(() => {
          ((t += 3 + Math.floor(Math.random() * 14)), c(t));
        }, 140);
      return () => clearInterval(r);
    }, [e, n, l, u]),
    /*#__PURE__*/ d(`span`, {
      className: `tsl-live`,
      style: { color: r === `night` ? B.nightMuted : i === `muted` ? B.muted : B.ink2, ...a },
      children: [
        H(),
        /*#__PURE__*/ f(`style`, { dangerouslySetInnerHTML: { __html: Xe } }),
        /*#__PURE__*/ f(`span`, { className: `tsl-live_dot` }),
        n &&
          /*#__PURE__*/ f(`span`, {
            style: { fontVariantNumeric: `tabular-nums` },
            children: o.toLocaleString(`en-US`),
          }),
        n ? `\xA0` : null,
        t,
      ],
    })
  );
}
var Xe;
function Ze() {
  return (Ze = e(() => {
    (m(),
      h(),
      A(),
      G(),
      (Xe = `
@keyframes tsl-blink{50%{opacity:.25}}
.tsl-live{display:inline-flex;align-items:center;gap:.5rem;white-space:nowrap;font-family:${V.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${ye}}
.tsl-live_dot{width:6px;height:6px;background:${B.accent};flex:none;animation:tsl-blink 1.6s steps(2,jump-none) infinite}
@media (prefers-reduced-motion:reduce){.tsl-live_dot{animation:none}}
`),
      (Ye.displayName = `Live Stat`),
      w(Ye, {
        count: { type: R.Boolean, title: `Count up`, defaultValue: !0 },
        start: {
          type: R.Number,
          title: `Start`,
          defaultValue: 1284092,
          min: 0,
          step: 1,
          hidden: (e) => !e.count,
        },
        label: { type: R.String, title: `Label`, defaultValue: `runs today` },
        tone: {
          type: R.Enum,
          title: `Tone`,
          options: [`ink`, `muted`],
          optionTitles: [`Ink`, `Grey`],
          displaySegmentedControl: !0,
          defaultValue: `ink`,
        },
        surface: {
          type: R.Enum,
          title: `On`,
          options: [`light`, `night`],
          optionTitles: [`Light`, `Night`],
          displaySegmentedControl: !0,
          defaultValue: `light`,
        },
      }));
  }))();
}
function Qe({ number: e, label: t, surface: n, tab: r, style: i }) {
  let a = n === `night`,
    o = a ? B.nightLine : B.line;
  return /*#__PURE__*/ d(`div`, {
    style: { position: `relative`, width: `100%`, height: r ? 26 : 1, pointerEvents: `none`, ...i },
    "aria-hidden": `true`,
    children: [
      H(),
      /*#__PURE__*/ f(`div`, {
        style: { position: `absolute`, left: -8, top: -5, zIndex: 3 },
        children: $e(a),
      }),
      /*#__PURE__*/ f(`div`, {
        style: { position: `absolute`, right: -8, top: -5, zIndex: 3 },
        children: $e(a),
      }),
      r &&
        /*#__PURE__*/ d(`div`, {
          style: {
            position: `absolute`,
            top: 0,
            right: 0,
            zIndex: 2,
            padding: `.5rem .75rem .5rem 1.375rem`,
            borderLeft: `1px solid ${o}`,
            borderBottom: `1px solid ${o}`,
            fontFamily: V.mono,
            fontSize: 9,
            lineHeight: `100%`,
            letterSpacing: `.08em`,
            textTransform: `uppercase`,
            fontVariationSettings: `"wdth" 87.5`,
            color: a ? B.nightMuted : B.ink2,
            background: `linear-gradient(${a ? B.accentTop : B.accent},${a ? B.accentTop : B.accent}) .75rem 50%/5px 5px no-repeat, ${a ? B.night : B.paper}`,
            whiteSpace: `nowrap`,
          },
          children: [String(e).padStart(2, `0`), ` `, t],
        }),
    ],
  });
}
var $e;
function et() {
  return (et = e(() => {
    (m(),
      A(),
      G(),
      ($e = (e) =>
        /*#__PURE__*/ f(`svg`, {
          viewBox: `0 0 16 9`,
          width: `16`,
          height: `9`,
          "aria-hidden": `true`,
          style: { display: `block` },
          children: /*#__PURE__*/ f(`path`, {
            d: `M8 .5 15.5 4.5 8 8.5 .5 4.5Z`,
            fill: e ? B.night : B.paper,
            stroke: e ? B.nightText : B.ink,
          }),
        })),
      (Qe.displayName = `Section Tab`),
      w(Qe, {
        number: {
          type: R.Number,
          title: `Number`,
          defaultValue: 1,
          min: 0,
          max: 99,
          step: 1,
          displayStepper: !0,
        },
        label: { type: R.String, title: `Label`, defaultValue: `Clients` },
        tab: {
          type: R.Boolean,
          title: `Show tab`,
          defaultValue: !0,
          description: `Off shows only the two nodes on the rails.`,
        },
        surface: {
          type: R.Enum,
          title: `On`,
          options: [`light`, `night`],
          optionTitles: [`Light`, `Night`],
          displaySegmentedControl: !0,
          defaultValue: `light`,
        },
      }));
  }))();
}
var tt, nt, rt, it;
function at() {
  return (at = e(() => {
    (A(),
      S.loadFonts([
        `GF;Fraunces-variable-regular`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
      ]),
      (tt = [
        { defaultValue: 9, maxValue: 144, minValue: 9, name: `Optical Size`, tag: `opsz` },
        { defaultValue: 900, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 0, maxValue: 100, minValue: 0, name: `Softness`, tag: `SOFT` },
        { defaultValue: 1, maxValue: 1, minValue: 0, name: `Wonky`, tag: `WONK` },
      ]),
      (nt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Fraunces Variable`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Fraunces`,
              url: `../../assets/fonts/6NUV8FyLNQOQZAnv9awKnugMyM1A.woff2`,
              variationAxes: tt,
              weight: `400`,
            },
          ],
        },
      ]),
      (rt = [
        `.framer-N5Naz .framer-styles-preset-wbw1g8:not(.rich-text-wrapper), .framer-N5Naz .framer-styles-preset-wbw1g8.rich-text-wrapper h3 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`,
      ]),
      (it = `framer-N5Naz`));
  }))();
}
var ot, st, ct, lt;
function ut() {
  return (ut = e(() => {
    (A(),
      S.loadFonts([
        `GF;Martian Mono-variable-regular`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
      ]),
      (ot = [
        { defaultValue: 400, maxValue: 800, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 112.5, maxValue: 112.5, minValue: 75, name: `Width`, tag: `wdth` },
      ]),
      (st = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Martian Mono Variable`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Martian Mono`,
              url: `../../assets/fonts/2V0aKIcADoYhV6w87xrTKjsiB6PJZ2Xx8w.woff2`,
              variationAxes: ot,
              weight: `400`,
            },
          ],
        },
      ]),
      (ct = [
        `.framer-rzL5v .framer-styles-preset-ws4ig9:not(.rich-text-wrapper), .framer-rzL5v .framer-styles-preset-ws4ig9.rich-text-wrapper p { --framer-font-family: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 9px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold-italic: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-italic: "wght" 400, "wdth" 87.5; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: 0.05em; --framer-line-height: 100%; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-0749bdf3-01c4-4e8d-98f9-d517d7a449e6, #8d8d95); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
      ]),
      (lt = `framer-rzL5v`));
  }))();
}
var dt, ft, pt, mt;
function ht() {
  return (ht = e(() => {
    (A(),
      S.loadFonts([
        `GF;Martian Mono-variable-regular`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
      ]),
      (dt = [
        { defaultValue: 400, maxValue: 800, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 112.5, maxValue: 112.5, minValue: 75, name: `Width`, tag: `wdth` },
      ]),
      (ft = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Martian Mono Variable`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Martian Mono`,
              url: `../../assets/fonts/2V0aKIcADoYhV6w87xrTKjsiB6PJZ2Xx8w.woff2`,
              variationAxes: dt,
              weight: `400`,
            },
          ],
        },
      ]),
      (pt = [
        `.framer-uBuLr .framer-styles-preset-191z4x6:not(.rich-text-wrapper), .framer-uBuLr .framer-styles-preset-191z4x6.rich-text-wrapper p { --framer-font-family: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold-italic: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-italic: "wght" 400, "wdth" 87.5; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: 0.05em; --framer-line-height: 140%; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-0749bdf3-01c4-4e8d-98f9-d517d7a449e6, #8d8d95); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
      ]),
      (mt = `framer-uBuLr`));
  }))();
}
function gt(e) {
  let {
      label: t,
      link: n,
      newTab: r,
      variant: i,
      surface: a,
      arrow: o,
      fill: s,
      submit: c,
      visual: u,
      style: p,
    } = e,
    m = [
      `tsl-btn`,
      i === `secondary` ? `is-secondary` : ``,
      a === `night` ? `is-night` : ``,
      s ? `is-full` : ``,
    ].join(` `),
    h = /*#__PURE__*/ d(l, { children: [t, o && je()] }),
    g = { ...p, display: s ? `block` : `inline-block`, width: s ? `100%` : void 0 };
  return /*#__PURE__*/ d(`div`, {
    style: g,
    children: [
      H(),
      Ae(ke),
      c && u
        ? /*#__PURE__*/ d(l, {
            children: [
              /*#__PURE__*/ f(`style`, {
                children: `button:focus-visible .tsl-btn{outline:2px solid ${B.accent};outline-offset:3px}button:hover .tsl-btn{--d:2px}button:hover .tsl-btn_arrow{transform:translate(2px,-2px)}button:active .tsl-btn{--d:0px}`,
              }),
              /*#__PURE__*/ f(`span`, { className: m, children: h }),
            ],
          })
        : c
          ? /*#__PURE__*/ f(`button`, { type: `submit`, className: m, children: h })
          : /*#__PURE__*/ f(P, {
              href: n,
              openInNewTab: r,
              children: /*#__PURE__*/ f(`a`, { className: m, children: h }),
            }),
    ],
  });
}
function _t() {
  return (_t = e(() => {
    (m(),
      A(),
      G(),
      (gt.displayName = `Button`),
      w(gt, {
        label: { type: R.String, title: `Label`, defaultValue: `Start building` },
        link: { type: R.Link, title: `Link` },
        newTab: { type: R.Boolean, title: `New tab`, defaultValue: !1 },
        variant: {
          type: R.Enum,
          title: `Style`,
          options: [`primary`, `secondary`],
          optionTitles: [`Primary`, `Secondary`],
          displaySegmentedControl: !0,
          defaultValue: `primary`,
        },
        surface: {
          type: R.Enum,
          title: `On`,
          options: [`light`, `night`],
          optionTitles: [`Light`, `Night`],
          displaySegmentedControl: !0,
          defaultValue: `light`,
          description: `Night gives the button a light edge for dark sections.`,
        },
        arrow: { type: R.Boolean, title: `Arrow`, defaultValue: !1 },
        fill: { type: R.Boolean, title: `Full width`, defaultValue: !1 },
        submit: {
          type: R.Boolean,
          title: `Form submit`,
          defaultValue: !1,
          description: `Turn on when the button sits inside a form.`,
        },
        visual: {
          type: R.Boolean,
          title: `Visual only`,
          defaultValue: !1,
          hidden: (e) => !e.submit,
          description: `Turn on inside the Form Submit component: that component is already the button.`,
        },
      }));
  }))();
}
var vt, yt, bt;
function xt() {
  return (xt = e(() => {
    (A(),
      S.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (vt = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mjDw-qWSRToK8EPg.woff2`,
              weight: `400`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mj6AiqWSRToK8EPg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0ylGC5SgqoUPvi5.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0xCHy5SgqoUPvi5.woff2`,
              weight: `400`,
            },
          ],
        },
      ]),
      (yt = [
        `.framer-xX2CL .framer-styles-preset-9v28uj:not(.rich-text-wrapper), .framer-xX2CL .framer-styles-preset-9v28uj.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (bt = `framer-xX2CL`));
  }))();
}
var St, Ct, wt;
function Tt() {
  return (Tt = e(() => {
    (A(),
      S.loadFonts([
        `GF;Inter Tight-500`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-500italic`,
      ]),
      (St = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mjPQ-qWSRToK8EPg.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mj6AiqWSRToK8EPg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0ylGC5SgqoUPvi5.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0xwHy5SgqoUPvi5.woff2`,
              weight: `500`,
            },
          ],
        },
      ]),
      (Ct = [
        `.framer-DILbO .framer-styles-preset-sacote:not(.rich-text-wrapper), .framer-DILbO .framer-styles-preset-sacote.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 16px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-8f801016-5282-4f81-bf29-e1074c931887, #2337ff); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (wt = `framer-DILbO`));
  }))();
}
function Et(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Dt, Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, Lt, Rt, zt, J;
function Bt() {
  return (Bt = e(() => {
    (m(),
      A(),
      b(),
      h(),
      _t(),
      xt(),
      Tt(),
      (Dt = E(gt)),
      (Ot = [`OAeGgQMx2`, `OLNPAcn2B`, `VKN56e7jR`, `hspU4LX80`, `Ph0kNfsVh`]),
      (kt = `framer-lo7Jm`),
      (At = {
        hspU4LX80: `framer-v-jd29fw`,
        OAeGgQMx2: `framer-v-1kfnvo0`,
        OLNPAcn2B: `framer-v-1t0ehu9`,
        Ph0kNfsVh: `framer-v-1f4a4pr`,
        VKN56e7jR: `framer-v-190wqy1`,
      }),
      (jt = { delay: 0, duration: 0.2, ease: [0.44, 0, 0.56, 1], type: `tween` }),
      (Mt = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Nt = ({ value: e, children: n }) => {
        let r = t(v),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ f(v.Provider, { value: a, children: n });
      }),
      (Pt = {
        "Full Width": `Ph0kNfsVh`,
        Default: `OAeGgQMx2`,
        Error: `hspU4LX80`,
        Loading: `OLNPAcn2B`,
        Success: `VKN56e7jR`,
      }),
      (Ft = _.create(a)),
      (It = ({
        arrow: e,
        fullWidth: t,
        height: n,
        id: r,
        label: i,
        successText: a,
        successTitle: o,
        width: s,
        ...c
      }) => ({
        ...c,
        co7q_5_Rb: o ?? c.co7q_5_Rb ?? `Message received.`,
        FrZgqalyU: i ?? c.FrZgqalyU ?? `Send message`,
        OSVkVBBaq: t ?? c.OSVkVBBaq ?? !1,
        OvNTNz99o: e ?? c.OvNTNz99o ?? !0,
        SCakkarQz:
          a ??
          c.SCakkarQz ??
          `A person from the right team will reply to your work email, usually the same business day.`,
        variant: Pt[c.variant] ?? c.variant ?? `OAeGgQMx2`,
      })),
      (Lt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Rt = /*#__PURE__*/ p(function (e, t) {
        let r = c(null),
          i = t ?? r,
          o = n(),
          { activeLocale: s, contentLocale: l, setLocale: u } = re();
        ie();
        let {
            style: p,
            className: m,
            layoutId: h,
            variant: g,
            FrZgqalyU: v,
            co7q_5_Rb: b,
            SCakkarQz: x,
            OvNTNz99o: S,
            OSVkVBBaq: C,
            ...w
          } = It(e),
          {
            baseVariant: T,
            classNames: E,
            clearLoadingGesture: D,
            gestureHandlers: k,
            gestureVariant: A,
            isLoading: ee,
            setGestureState: j,
            setVariant: M,
            variants: N,
          } = se({
            cycleOrder: Ot,
            defaultVariant: `OAeGgQMx2`,
            ref: i,
            variant: g,
            variantClassNames: At,
          }),
          P = Lt(e, N),
          I = L(kt, wt, bt),
          te = () => ![`VKN56e7jR`, `hspU4LX80`].includes(T),
          ne = () => T === `VKN56e7jR`,
          R = () => T === `hspU4LX80`;
        return /*#__PURE__*/ f(y, {
          id: h ?? o,
          children: /*#__PURE__*/ f(Ft, {
            animate: N,
            initial: !1,
            children: /*#__PURE__*/ f(Nt, {
              value: jt,
              children: /*#__PURE__*/ d(_.button, {
                ...w,
                ...k,
                className: L(I, `framer-1kfnvo0`, m, E),
                "data-framer-name": `Default`,
                "data-reset": `button`,
                layoutDependency: P,
                layoutId: `OAeGgQMx2`,
                ref: i,
                style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...p },
                ...Et(
                  {
                    hspU4LX80: { "data-framer-name": `Error` },
                    OLNPAcn2B: { "data-framer-name": `Loading` },
                    Ph0kNfsVh: { "data-framer-name": `Full Width` },
                    VKN56e7jR: { "data-framer-name": `Success` },
                  },
                  T,
                  A
                ),
                children: [
                  te() &&
                    /*#__PURE__*/ f(F, {
                      children: /*#__PURE__*/ f(O, {
                        className: `framer-yj3t7d-container`,
                        "data-code-component-plugin-id": `mcp001`,
                        isAuthoredByUser: !0,
                        layoutDependency: P,
                        layoutId: `FmioBi1ha-container`,
                        nodeId: `FmioBi1ha`,
                        rendersWithMotion: !0,
                        scopeId: `Gtp1OMAau`,
                        children: /*#__PURE__*/ f(gt, {
                          arrow: S,
                          fill: C,
                          height: `100%`,
                          id: `FmioBi1ha`,
                          label: v,
                          layoutId: `FmioBi1ha`,
                          newTab: !1,
                          submit: !0,
                          surface: `light`,
                          variant: Mt(`primary`),
                          visual: !0,
                          width: `100%`,
                          ...Et(
                            {
                              OLNPAcn2B: { label: `Sending…` },
                              Ph0kNfsVh: { fill: !0, style: { width: `100%` } },
                            },
                            T,
                            A
                          ),
                        }),
                      }),
                    }),
                  ne() &&
                    /*#__PURE__*/ d(_.div, {
                      className: `framer-2woyl4`,
                      "data-border": !0,
                      "data-framer-name": `Success Box`,
                      layoutDependency: P,
                      layoutId: `nZtE2e2mQ`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-8f801016-5282-4f81-bf29-e1074c931887, rgb(35, 55, 255))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-17ad59ad-5b89-4a6e-9c78-3634bd2418f8, rgba(35, 55, 255, 0.08))`,
                      },
                      children: [
                        /*#__PURE__*/ f(z, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ f(a, {
                            children: /*#__PURE__*/ f(_.p, {
                              className: `framer-styles-preset-sacote`,
                              "data-styles-preset": `wKWqt5PLi`,
                              dir: `auto`,
                              children: `Message received.`,
                            }),
                          }),
                          className: `framer-1boatbq`,
                          fonts: [`Inter`],
                          layoutDependency: P,
                          layoutId: `PqfgO2d7N`,
                          text: b,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                        /*#__PURE__*/ f(z, {
                          __fromCanvasComponent: !0,
                          children: /*#__PURE__*/ f(a, {
                            children: /*#__PURE__*/ f(_.p, {
                              className: `framer-styles-preset-9v28uj`,
                              "data-styles-preset": `H1HiVN5ya`,
                              dir: `auto`,
                              children: `A person from the right team will reply to your work email, usually the same business day.`,
                            }),
                          }),
                          className: `framer-kl63r7`,
                          fonts: [`Inter`],
                          layoutDependency: P,
                          layoutId: `viLJDupqq`,
                          text: x,
                          verticalAlignment: `top`,
                          withExternalLayout: !0,
                        }),
                      ],
                    }),
                  R() &&
                    /*#__PURE__*/ f(_.div, {
                      className: `framer-1o23na8`,
                      "data-border": !0,
                      "data-framer-name": `Error Box`,
                      layoutDependency: P,
                      layoutId: `TbGwTV_3o`,
                      style: {
                        "--border-bottom-width": `1px`,
                        "--border-color": `var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, rgb(11, 11, 13))`,
                        "--border-left-width": `1px`,
                        "--border-right-width": `1px`,
                        "--border-style": `solid`,
                        "--border-top-width": `1px`,
                        backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                      },
                      children: /*#__PURE__*/ f(z, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ f(a, {
                          children: /*#__PURE__*/ f(_.p, {
                            className: `framer-styles-preset-9v28uj`,
                            "data-styles-preset": `H1HiVN5ya`,
                            dir: `auto`,
                            children: `Something went wrong. Please try again.`,
                          }),
                        }),
                        className: `framer-12mddyy`,
                        fonts: [`Inter`],
                        layoutDependency: P,
                        layoutId: `fL6_M0KYS`,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                      }),
                    }),
                ],
              }),
            }),
          }),
        });
      })),
      (zt = [
        `.framer-lo7Jm.framer-3bww6e, .framer-lo7Jm .framer-3bww6e { display: block; }`,
        `.framer-lo7Jm.framer-1kfnvo0 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: min-content; }`,
        `.framer-lo7Jm .framer-yj3t7d-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-lo7Jm .framer-2woyl4 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 4px; height: min-content; justify-content: flex-start; padding: 20px 24px 20px 24px; position: relative; width: 100%; }`,
        `.framer-lo7Jm .framer-1boatbq, .framer-lo7Jm .framer-kl63r7, .framer-lo7Jm .framer-12mddyy { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-lo7Jm .framer-1o23na8 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: flex-start; padding: 20px 24px 20px 24px; position: relative; width: 100%; }`,
        `.framer-lo7Jm.framer-v-190wqy1.framer-1kfnvo0, .framer-lo7Jm.framer-v-jd29fw.framer-1kfnvo0 { width: 320px; }`,
        `.framer-lo7Jm.framer-v-1f4a4pr.framer-1kfnvo0 { width: 380px; }`,
        `.framer-lo7Jm.framer-v-1f4a4pr .framer-yj3t7d-container { width: 100%; }`,
        ...Ct,
        ...yt,
        `.framer-lo7Jm[data-border="true"]::after, .framer-lo7Jm [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (J = le(Rt, zt, `framer-lo7Jm`)),
      (J.displayName = `Form Submit`),
      (J.defaultProps = { height: 50, width: 159 }),
      w(J, {
        variant: {
          options: [`OAeGgQMx2`, `OLNPAcn2B`, `VKN56e7jR`, `hspU4LX80`, `Ph0kNfsVh`],
          optionTitles: [`Default`, `Loading`, `Success`, `Error`, `Full Width`],
          title: `Variant`,
          type: R.Enum,
        },
        FrZgqalyU: { defaultValue: `Send message`, title: `Label`, type: R.String },
        onFrZgqalyUChange: { changes: `FrZgqalyU`, type: R.ChangeHandler },
        co7q_5_Rb: {
          defaultValue: `Message received.`,
          displayTextArea: !1,
          title: `Success title`,
          type: R.String,
        },
        onco7q_5_RbChange: { changes: `co7q_5_Rb`, type: R.ChangeHandler },
        SCakkarQz: {
          defaultValue: `A person from the right team will reply to your work email, usually the same business day.`,
          displayTextArea: !1,
          title: `Success text`,
          type: R.String,
        },
        onSCakkarQzChange: { changes: `SCakkarQz`, type: R.ChangeHandler },
        OvNTNz99o: { defaultValue: !0, title: `Arrow`, type: R.Boolean },
        onOvNTNz99oChange: { changes: `OvNTNz99o`, type: R.ChangeHandler },
        OSVkVBBaq: { defaultValue: !1, title: `Full Width`, type: R.Boolean },
        onOSVkVBBaqChange: { changes: `OSVkVBBaq`, type: R.ChangeHandler },
      }),
      T(
        J,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Dt,
          ...D(St),
          ...D(vt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Y(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var Vt, Ht, Ut, Wt, Gt, Kt, qt, Jt, Yt, Xt, Zt, Qt, $t, en, tn, nn, rn, an, on, sn, cn, X;
function ln() {
  return (ln = e(() => {
    (m(),
      A(),
      b(),
      h(),
      Je(),
      Ze(),
      et(),
      at(),
      ut(),
      ht(),
      Bt(),
      (Vt = E(Qe)),
      (Ht = E(Re)),
      (Ut = E(J)),
      (Wt = E(K)),
      (Gt = E(Ye)),
      (Kt = E(Le)),
      (qt = E(Pe)),
      (Jt = E(Fe)),
      (Yt = E(ze)),
      (Xt = [`ct87sDmtY`, `TCCei03CO`, `xEJFt0rbW`]),
      (Zt = `framer-ULR0i`),
      (Qt = {
        ct87sDmtY: `framer-v-5i35li`,
        TCCei03CO: `framer-v-uw3gql`,
        xEJFt0rbW: `framer-v-1iwwyvh`,
      }),
      ($t = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (en = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (tn = ({ value: e, children: n }) => {
        let r = t(v),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ f(v.Provider, { value: a, children: n });
      }),
      (nn = { Desktop: `ct87sDmtY`, Phone: `xEJFt0rbW`, Tablet: `TCCei03CO` }),
      (rn = _.create(a)),
      (an = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: nn[r.variant] ?? r.variant ?? `ct87sDmtY`,
      })),
      (on = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (sn = /*#__PURE__*/ p(function (e, t) {
        let r = c(null),
          i = t ?? r,
          o = n(),
          { activeLocale: s, contentLocale: u, setLocale: p } = re();
        ie();
        let { style: m, className: h, layoutId: g, variant: v, ...b } = an(e),
          {
            baseVariant: x,
            classNames: S,
            clearLoadingGesture: w,
            gestureHandlers: T,
            gestureVariant: E,
            isLoading: D,
            setGestureState: k,
            setVariant: A,
            variants: j,
          } = se({
            cycleOrder: Xt,
            defaultVariant: `ct87sDmtY`,
            ref: i,
            variant: v,
            variantClassNames: Qt,
          }),
          M = on(e, j),
          N = L(Zt, it, mt, lt);
        return (
          ee(),
          /*#__PURE__*/ f(y, {
            id: g ?? o,
            children: /*#__PURE__*/ f(rn, {
              animate: j,
              initial: !1,
              children: /*#__PURE__*/ f(tn, {
                value: $t,
                children: /*#__PURE__*/ f(_.footer, {
                  ...b,
                  ...T,
                  className: L(N, `framer-5i35li`, h, S),
                  "data-border": !0,
                  "data-framer-name": `Desktop`,
                  layoutDependency: M,
                  layoutId: `ct87sDmtY`,
                  ref: i,
                  style: {
                    "--border-bottom-width": `0px`,
                    "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                    "--border-left-width": `0px`,
                    "--border-right-width": `0px`,
                    "--border-style": `solid`,
                    "--border-top-width": `1px`,
                    backgroundColor: `rgba(0, 0, 0, 0)`,
                    ...m,
                  },
                  ...Y(
                    {
                      TCCei03CO: { "data-framer-name": `Tablet` },
                      xEJFt0rbW: { "data-framer-name": `Phone` },
                    },
                    x,
                    E
                  ),
                  children: /*#__PURE__*/ d(_.div, {
                    className: `framer-1n5l0j3`,
                    "data-framer-name": `Container`,
                    layoutDependency: M,
                    layoutId: `bxN9Q2Suo`,
                    style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                    children: [
                      /*#__PURE__*/ f(_.div, {
                        className: `framer-vd8uyo`,
                        "data-framer-name": `Section Line`,
                        layoutDependency: M,
                        layoutId: `ld0TdAvX1`,
                        style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                        children: /*#__PURE__*/ f(F, {
                          children: /*#__PURE__*/ f(O, {
                            className: `framer-1snr9qj-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            layoutDependency: M,
                            layoutId: `Ynabk025F-container`,
                            nodeId: `Ynabk025F`,
                            rendersWithMotion: !0,
                            scopeId: `jUFzqD179`,
                            children: /*#__PURE__*/ f(Qe, {
                              height: `100%`,
                              id: `Ynabk025F`,
                              label: `Footer`,
                              layoutId: `Ynabk025F`,
                              number: 1,
                              style: { width: `100%` },
                              surface: `light`,
                              tab: !1,
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                      /*#__PURE__*/ d(_.div, {
                        className: `framer-8q12qd`,
                        "data-border": !0,
                        "data-framer-name": `Footer Grid`,
                        layoutDependency: M,
                        layoutId: `kB2VZXuSM`,
                        style: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                          "--border-left-width": `0px`,
                          "--border-right-width": `0px`,
                          "--border-style": `solid`,
                          "--border-top-width": `0px`,
                          backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                        },
                        children: [
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-1egm102`,
                            "data-border": !0,
                            "data-framer-name": `News Column`,
                            layoutDependency: M,
                            layoutId: `oR4ZxAJPn`,
                            style: {
                              "--border-bottom-width": `0px`,
                              "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                              "--border-left-width": `0px`,
                              "--border-right-width": `1px`,
                              "--border-style": `solid`,
                              "--border-top-width": `0px`,
                              backgroundColor: `rgba(0, 0, 0, 0)`,
                            },
                            variants: {
                              TCCei03CO: {
                                "--border-bottom-width": `1px`,
                                "--border-right-width": `0px`,
                              },
                              xEJFt0rbW: {
                                "--border-bottom-width": `1px`,
                                "--border-right-width": `0px`,
                              },
                            },
                            children: /*#__PURE__*/ d(_.div, {
                              className: `framer-1djybet`,
                              "data-framer-name": `Cell / Newsletter`,
                              layoutDependency: M,
                              layoutId: `V1m49bof2`,
                              style: {
                                backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                              },
                              children: [
                                /*#__PURE__*/ f(C, {
                                  links: [
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                    {
                                      href: { webPageId: `augiA20Il` },
                                      implicitPathVariables: void 0,
                                    },
                                  ],
                                  children: (e) =>
                                    /*#__PURE__*/ f(F, {
                                      children: /*#__PURE__*/ f(O, {
                                        className: `framer-1l5vape-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        layoutDependency: M,
                                        layoutId: `zYCqsaLSW-container`,
                                        nodeId: `zYCqsaLSW`,
                                        rendersWithMotion: !0,
                                        scopeId: `jUFzqD179`,
                                        children: /*#__PURE__*/ f(Re, {
                                          height: `100%`,
                                          id: `zYCqsaLSW`,
                                          layoutId: `zYCqsaLSW`,
                                          link: e[0],
                                          width: `100%`,
                                          ...Y(
                                            {
                                              TCCei03CO: { link: e[1] },
                                              xEJFt0rbW: { link: e[2] },
                                            },
                                            x,
                                            E
                                          ),
                                        }),
                                      }),
                                    }),
                                }),
                                /*#__PURE__*/ f(z, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ f(a, {
                                    children: /*#__PURE__*/ f(_.h3, {
                                      className: `framer-styles-preset-wbw1g8`,
                                      "data-styles-preset": `d_Tik348W`,
                                      dir: `auto`,
                                      children: `One email a month. Only what is useful.`,
                                    }),
                                  }),
                                  className: `framer-4naqx7`,
                                  fonts: [`Inter`],
                                  layoutDependency: M,
                                  layoutId: `iphmogW9W`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ f(te, {
                                  className: `framer-vvfvra`,
                                  "data-framer-name": `Newsletter Form`,
                                  layoutDependency: M,
                                  layoutId: `bYfFs20eN`,
                                  nodeId: `bYfFs20eN`,
                                  children: (e) =>
                                    /*#__PURE__*/ d(l, {
                                      children: [
                                        /*#__PURE__*/ d(_.label, {
                                          className: `framer-ebrlbp`,
                                          "data-framer-name": `Email Field`,
                                          layoutDependency: M,
                                          layoutId: `Uem3dCr91`,
                                          children: [
                                            /*#__PURE__*/ f(ae, {
                                              className: `framer-1c1f84u`,
                                              inputName: `email`,
                                              layoutDependency: M,
                                              layoutId: `OA6Bt_8kM`,
                                              placeholder: `you@example.com`,
                                              required: !0,
                                              style: {
                                                "--framer-input-background": `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                                "--framer-input-border-bottom-width": `1px`,
                                                "--framer-input-border-color": `var(--token-8aa00a9d-5421-47e3-b168-a986f9632f46, rgba(11, 11, 13, 0.22))`,
                                                "--framer-input-border-left-width": `1px`,
                                                "--framer-input-border-right-width": `1px`,
                                                "--framer-input-border-style": `solid`,
                                                "--framer-input-border-top-width": `1px`,
                                                "--framer-input-font-color": `var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, rgb(11, 11, 13))`,
                                                "--framer-input-icon-mask-image": `none`,
                                                "--framer-input-placeholder-color": `var(--token-0749bdf3-01c4-4e8d-98f9-d517d7a449e6, rgb(141, 141, 149))`,
                                              },
                                              type: `email`,
                                            }),
                                            /*#__PURE__*/ f(_.div, {
                                              className: `framer-nev5lu`,
                                              "data-framer-name": `Screen Reader Label`,
                                              layoutDependency: M,
                                              layoutId: `LvNGJp4j4`,
                                              style: {
                                                backgroundColor: `rgba(0, 0, 0, 0)`,
                                                opacity: 0,
                                              },
                                              children: /*#__PURE__*/ f(z, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ f(a, {
                                                  children: /*#__PURE__*/ f(_.p, {
                                                    className: `framer-styles-preset-191z4x6`,
                                                    "data-styles-preset": `M6U_K5mci`,
                                                    dir: `auto`,
                                                    children: `Email`,
                                                  }),
                                                }),
                                                className: `framer-i3ni2x`,
                                                fonts: [`Inter`],
                                                layoutDependency: M,
                                                layoutId: `ZUrnH3KXw`,
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ f(F, {
                                          height: 50,
                                          children: /*#__PURE__*/ f(O, {
                                            className: `framer-6lack4-container`,
                                            layoutDependency: M,
                                            layoutId: `dQTzdyd65-container`,
                                            nodeId: `dQTzdyd65`,
                                            rendersWithMotion: !0,
                                            scopeId: `jUFzqD179`,
                                            children: /*#__PURE__*/ f(J, {
                                              co7q_5_Rb: `You are on the list.`,
                                              FrZgqalyU: `Send me the notes`,
                                              height: `100%`,
                                              id: `dQTzdyd65`,
                                              layoutId: `dQTzdyd65`,
                                              OSVkVBBaq: !1,
                                              OvNTNz99o: !1,
                                              SCakkarQz: `The next issue lands early next month.`,
                                              variant: en(`OAeGgQMx2`),
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                }),
                                /*#__PURE__*/ f(z, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ f(a, {
                                    children: /*#__PURE__*/ f(_.p, {
                                      className: `framer-styles-preset-ws4ig9`,
                                      "data-styles-preset": `DI9j4O1QD`,
                                      dir: `auto`,
                                      children: `A1`,
                                    }),
                                  }),
                                  className: `framer-7hvx7w`,
                                  fonts: [`Inter`],
                                  layoutDependency: M,
                                  layoutId: `rvXXrM5qy`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                          }),
                          /*#__PURE__*/ d(_.div, {
                            className: `framer-131nd9x`,
                            "data-framer-name": `Links Column`,
                            layoutDependency: M,
                            layoutId: `SR4BiHTU0`,
                            style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                            children: [
                              /*#__PURE__*/ d(_.div, {
                                className: `framer-gdad7g`,
                                "data-framer-name": `Link Cells`,
                                layoutDependency: M,
                                layoutId: `yO8BflvOb`,
                                style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                                children: [
                                  /*#__PURE__*/ d(_.div, {
                                    className: `framer-yw4hwr`,
                                    "data-framer-name": `Cell / Product`,
                                    layoutDependency: M,
                                    layoutId: `b96v2BkQC`,
                                    style: {
                                      backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                    },
                                    children: [
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Services`,
                                          }),
                                        }),
                                        className: `framer-9f2qp2`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `tD2cRSUYl`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ f(C, {
                                        links: [
                                          {
                                            href: { webPageId: `augiA20Il` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `augiA20Il` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `augiA20Il` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ f(F, {
                                            children: /*#__PURE__*/ f(O, {
                                              className: `framer-ydmizb-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              layoutDependency: M,
                                              layoutId: `W8lVH1zjI-container`,
                                              nodeId: `W8lVH1zjI`,
                                              rendersWithMotion: !0,
                                              scopeId: `jUFzqD179`,
                                              children: /*#__PURE__*/ f(K, {
                                                height: `100%`,
                                                id: `W8lVH1zjI`,
                                                layoutId: `W8lVH1zjI`,
                                                links: [
                                                  { id: `rcETRNwC0`, label: `Home`, link: e[0] },
                                                  {
                                                    id: `NyjPW45d9`,
                                                    label: `Services`,
                                                    link: e[1],
                                                  },
                                                  {
                                                    id: `IqoGnDTen`,
                                                    label: `Working together`,
                                                    link: e[2],
                                                  },
                                                ],
                                                style: { width: `100%` },
                                                width: `100%`,
                                                ...Y(
                                                  {
                                                    TCCei03CO: {
                                                      links: [
                                                        {
                                                          id: `rcETRNwC0`,
                                                          label: `Home`,
                                                          link: e[3],
                                                        },
                                                        {
                                                          id: `NyjPW45d9`,
                                                          label: `Services`,
                                                          link: e[4],
                                                        },
                                                        {
                                                          id: `IqoGnDTen`,
                                                          label: `Working together`,
                                                          link: e[5],
                                                        },
                                                      ],
                                                    },
                                                    xEJFt0rbW: {
                                                      links: [
                                                        {
                                                          id: `rcETRNwC0`,
                                                          label: `Home`,
                                                          link: e[6],
                                                        },
                                                        {
                                                          id: `NyjPW45d9`,
                                                          label: `Services`,
                                                          link: e[7],
                                                        },
                                                        {
                                                          id: `IqoGnDTen`,
                                                          label: `Working together`,
                                                          link: e[8],
                                                        },
                                                      ],
                                                    },
                                                  },
                                                  x,
                                                  E
                                                ),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-ws4ig9`,
                                            "data-styles-preset": `DI9j4O1QD`,
                                            dir: `auto`,
                                            children: `C1`,
                                          }),
                                        }),
                                        className: `framer-1ljn8cq`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `pIWymHhnK`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(_.div, {
                                    className: `framer-1h46pjq`,
                                    "data-border": !0,
                                    "data-framer-name": `Cell / Layouts`,
                                    layoutDependency: M,
                                    layoutId: `SWnDjA2mY`,
                                    style: {
                                      "--border-bottom-width": `0px`,
                                      "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                                      "--border-left-width": `1px`,
                                      "--border-right-width": `0px`,
                                      "--border-style": `solid`,
                                      "--border-top-width": `0px`,
                                      backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                    },
                                    variants: {
                                      xEJFt0rbW: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                    },
                                    children: [
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Start`,
                                          }),
                                        }),
                                        className: `framer-9gi5v0`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `Vg8bUwj6V`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ f(C, {
                                        links: [
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ f(F, {
                                            children: /*#__PURE__*/ f(O, {
                                              className: `framer-40pysp-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              layoutDependency: M,
                                              layoutId: `eXzdatmqY-container`,
                                              nodeId: `eXzdatmqY`,
                                              rendersWithMotion: !0,
                                              scopeId: `jUFzqD179`,
                                              children: /*#__PURE__*/ f(K, {
                                                height: `100%`,
                                                id: `eXzdatmqY`,
                                                layoutId: `eXzdatmqY`,
                                                links: [
                                                  {
                                                    id: `iuQajX7yD`,
                                                    label: `Free look`,
                                                    link: e[0],
                                                  },
                                                  {
                                                    id: `AZutj5iah`,
                                                    label: `How it works`,
                                                    link: e[1],
                                                  },
                                                  { id: `kCkUKVzXr`, label: `Blog`, link: e[2] },
                                                ],
                                                style: { width: `100%` },
                                                width: `100%`,
                                                ...Y(
                                                  {
                                                    TCCei03CO: {
                                                      links: [
                                                        {
                                                          id: `iuQajX7yD`,
                                                          label: `Free look`,
                                                          link: e[3],
                                                        },
                                                        {
                                                          id: `AZutj5iah`,
                                                          label: `How it works`,
                                                          link: e[4],
                                                        },
                                                        {
                                                          id: `elITXRCg9`,
                                                          label: `Blog`,
                                                          link: e[5],
                                                        },
                                                      ],
                                                    },
                                                    xEJFt0rbW: {
                                                      links: [
                                                        {
                                                          id: `iuQajX7yD`,
                                                          label: `Free look`,
                                                          link: e[6],
                                                        },
                                                        {
                                                          id: `AZutj5iah`,
                                                          label: `How it works`,
                                                          link: e[7],
                                                        },
                                                        {
                                                          id: `Ie7ocH0er`,
                                                          label: `Blog`,
                                                          link: e[8],
                                                        },
                                                      ],
                                                    },
                                                  },
                                                  x,
                                                  E
                                                ),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-ws4ig9`,
                                            "data-styles-preset": `DI9j4O1QD`,
                                            dir: `auto`,
                                            children: `D1`,
                                          }),
                                        }),
                                        className: `framer-pyvzsv`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `rqkX2uZU5`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(_.div, {
                                    className: `framer-ghkyfw`,
                                    "data-border": !0,
                                    "data-framer-name": `Cell / Company`,
                                    layoutDependency: M,
                                    layoutId: `W7UfS3UZ8`,
                                    style: {
                                      "--border-bottom-width": `0px`,
                                      "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                                      "--border-left-width": `1px`,
                                      "--border-right-width": `0px`,
                                      "--border-style": `solid`,
                                      "--border-top-width": `0px`,
                                      backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                    },
                                    variants: {
                                      TCCei03CO: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                      xEJFt0rbW: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                    },
                                    children: [
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Company`,
                                          }),
                                        }),
                                        className: `framer-ed4gma`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `r7jPzhBKG`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ f(C, {
                                        links: [
                                          {
                                            href: { webPageId: `miivapMw5` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `miivapMw5` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `miivapMw5` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `OovQgLAR0` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ f(F, {
                                            children: /*#__PURE__*/ f(O, {
                                              className: `framer-3ps6yg-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              layoutDependency: M,
                                              layoutId: `uzjvgVUaO-container`,
                                              nodeId: `uzjvgVUaO`,
                                              rendersWithMotion: !0,
                                              scopeId: `jUFzqD179`,
                                              children: /*#__PURE__*/ f(K, {
                                                height: `100%`,
                                                id: `uzjvgVUaO`,
                                                layoutId: `uzjvgVUaO`,
                                                links: [
                                                  { id: `lsIHeCCCB`, label: `About`, link: e[0] },
                                                  { id: `tff6A4V2G`, label: `Contact`, link: e[1] },
                                                  { id: `QxCAkfHeK`, label: `Blog`, link: e[2] },
                                                  {
                                                    id: `bhnSG0IH9`,
                                                    label: `Free look`,
                                                    link: e[3],
                                                  },
                                                  {
                                                    id: `DH5hBlPAS`,
                                                    label: `Services`,
                                                    link: e[4],
                                                  },
                                                ],
                                                style: { width: `100%` },
                                                width: `100%`,
                                                ...Y(
                                                  {
                                                    TCCei03CO: {
                                                      links: [
                                                        {
                                                          id: `lsIHeCCCB`,
                                                          label: `About`,
                                                          link: e[5],
                                                        },
                                                        {
                                                          id: `tff6A4V2G`,
                                                          label: `Contact`,
                                                          link: e[6],
                                                        },
                                                        {
                                                          id: `QxCAkfHeK`,
                                                          label: `Blog`,
                                                          link: e[7],
                                                        },
                                                        {
                                                          id: `bhnSG0IH9`,
                                                          label: `Free look`,
                                                          link: e[8],
                                                        },
                                                        {
                                                          id: `DH5hBlPAS`,
                                                          label: `Services`,
                                                          link: e[9],
                                                        },
                                                      ],
                                                    },
                                                    xEJFt0rbW: {
                                                      links: [
                                                        {
                                                          id: `lsIHeCCCB`,
                                                          label: `About`,
                                                          link: e[10],
                                                        },
                                                        {
                                                          id: `tff6A4V2G`,
                                                          label: `Contact`,
                                                          link: e[11],
                                                        },
                                                        {
                                                          id: `QxCAkfHeK`,
                                                          label: `Blog`,
                                                          link: e[12],
                                                        },
                                                        {
                                                          id: `bhnSG0IH9`,
                                                          label: `Free look`,
                                                          link: e[13],
                                                        },
                                                        {
                                                          id: `DH5hBlPAS`,
                                                          label: `Services`,
                                                          link: e[14],
                                                        },
                                                      ],
                                                    },
                                                  },
                                                  x,
                                                  E
                                                ),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-ws4ig9`,
                                            "data-styles-preset": `DI9j4O1QD`,
                                            dir: `auto`,
                                            children: `E1`,
                                          }),
                                        }),
                                        className: `framer-6pyg9r`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `LaGEC0p1d`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(_.div, {
                                    className: `framer-v0ljb2`,
                                    "data-border": !0,
                                    "data-framer-name": `Cell / Template`,
                                    layoutDependency: M,
                                    layoutId: `bEbmhUhPD`,
                                    style: {
                                      "--border-bottom-width": `0px`,
                                      "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                                      "--border-left-width": `1px`,
                                      "--border-right-width": `0px`,
                                      "--border-style": `solid`,
                                      "--border-top-width": `0px`,
                                      backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                    },
                                    variants: {
                                      TCCei03CO: { "--border-top-width": `1px` },
                                      xEJFt0rbW: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                    },
                                    children: [
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Start here`,
                                          }),
                                        }),
                                        className: `framer-b2w2v9`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `qLLMc8l_h`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ f(C, {
                                        links: [
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `AUuHNP92i` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ f(F, {
                                            children: /*#__PURE__*/ f(O, {
                                              className: `framer-3xqhg1-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              layoutDependency: M,
                                              layoutId: `uH5hfoLsT-container`,
                                              nodeId: `uH5hfoLsT`,
                                              rendersWithMotion: !0,
                                              scopeId: `jUFzqD179`,
                                              children: /*#__PURE__*/ f(K, {
                                                height: `100%`,
                                                id: `uH5hfoLsT`,
                                                layoutId: `uH5hfoLsT`,
                                                links: [
                                                  {
                                                    id: `Z4ydlK22t`,
                                                    label: `Find my bottleneck`,
                                                    link: e[0],
                                                  },
                                                  {
                                                    id: `f4RpiZC5X`,
                                                    label: `See the process`,
                                                    link: e[1],
                                                  },
                                                  {
                                                    id: `GGw4KOaIW`,
                                                    label: `(608) 713-1651`,
                                                    link: `tel:+16087131651`,
                                                  },
                                                ],
                                                style: { width: `100%` },
                                                width: `100%`,
                                                ...Y(
                                                  {
                                                    TCCei03CO: {
                                                      links: [
                                                        {
                                                          id: `Z4ydlK22t`,
                                                          label: `Find my bottleneck`,
                                                          link: e[2],
                                                        },
                                                        {
                                                          id: `f4RpiZC5X`,
                                                          label: `See the process`,
                                                          link: e[3],
                                                        },
                                                        {
                                                          id: `GGw4KOaIW`,
                                                          label: `(608) 713-1651`,
                                                          link: `tel:+16087131651`,
                                                        },
                                                      ],
                                                    },
                                                    xEJFt0rbW: {
                                                      links: [
                                                        {
                                                          id: `Z4ydlK22t`,
                                                          label: `Find my bottleneck`,
                                                          link: e[4],
                                                        },
                                                        {
                                                          id: `f4RpiZC5X`,
                                                          label: `See the process`,
                                                          link: e[5],
                                                        },
                                                        {
                                                          id: `GGw4KOaIW`,
                                                          label: `(608) 713-1651`,
                                                          link: `tel:+16087131651`,
                                                        },
                                                      ],
                                                    },
                                                  },
                                                  x,
                                                  E
                                                ),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-ws4ig9`,
                                            "data-styles-preset": `DI9j4O1QD`,
                                            dir: `auto`,
                                            children: `F1`,
                                          }),
                                        }),
                                        className: `framer-14y1d3t`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `VSB4VaKql`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(_.div, {
                                className: `framer-1s94gc6`,
                                "data-border": !0,
                                "data-framer-name": `Status Row`,
                                layoutDependency: M,
                                layoutId: `Av4FP5mJp`,
                                style: {
                                  "--border-bottom-width": `0px`,
                                  "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                                  "--border-left-width": `0px`,
                                  "--border-right-width": `0px`,
                                  "--border-style": `solid`,
                                  "--border-top-width": `1px`,
                                  backgroundColor: `rgba(0, 0, 0, 0)`,
                                },
                                children: [
                                  /*#__PURE__*/ d(_.div, {
                                    className: `framer-14wknsd`,
                                    "data-framer-name": `Cell / Status`,
                                    layoutDependency: M,
                                    layoutId: `LelZqsu2P`,
                                    style: {
                                      backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                    },
                                    children: [
                                      /*#__PURE__*/ f(F, {
                                        children: /*#__PURE__*/ f(O, {
                                          className: `framer-1ritrmv-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          layoutDependency: M,
                                          layoutId: `p0Od7geJv-container`,
                                          nodeId: `p0Od7geJv`,
                                          rendersWithMotion: !0,
                                          scopeId: `jUFzqD179`,
                                          children: /*#__PURE__*/ f(Ye, {
                                            count: !1,
                                            height: `100%`,
                                            id: `p0Od7geJv`,
                                            label: `Based in Roscoe, Illinois`,
                                            layoutId: `p0Od7geJv`,
                                            start: 815,
                                            surface: `light`,
                                            tone: `muted`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ f(_.div, {
                                        className: `framer-11y6faf`,
                                        "data-framer-name": `Regions Wrap`,
                                        layoutDependency: M,
                                        layoutId: `lwwFFlcQn`,
                                        style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                                      }),
                                      /*#__PURE__*/ f(z, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ f(a, {
                                          children: /*#__PURE__*/ f(_.p, {
                                            className: `framer-styles-preset-ws4ig9`,
                                            "data-styles-preset": `DI9j4O1QD`,
                                            dir: `auto`,
                                            children: `C2`,
                                          }),
                                        }),
                                        className: `framer-1rzmy6d`,
                                        fonts: [`Inter`],
                                        layoutDependency: M,
                                        layoutId: `M8i4yX3jn`,
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ f(_.div, {
                                    className: `framer-10edr5n`,
                                    "data-border": !0,
                                    "data-framer-name": `Social Column`,
                                    layoutDependency: M,
                                    layoutId: `jrK4OLhZE`,
                                    style: {
                                      "--border-bottom-width": `0px`,
                                      "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                                      "--border-left-width": `1px`,
                                      "--border-right-width": `0px`,
                                      "--border-style": `solid`,
                                      "--border-top-width": `0px`,
                                      backgroundColor: `rgba(0, 0, 0, 0)`,
                                    },
                                    variants: {
                                      TCCei03CO: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                      xEJFt0rbW: {
                                        "--border-left-width": `0px`,
                                        "--border-top-width": `1px`,
                                      },
                                    },
                                    children: /*#__PURE__*/ d(_.div, {
                                      className: `framer-1xfdvgr`,
                                      "data-framer-name": `Cell / Social`,
                                      layoutDependency: M,
                                      layoutId: `F55QivnUO`,
                                      style: {
                                        backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                                      },
                                      children: [
                                        /*#__PURE__*/ f(z, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ f(a, {
                                            children: /*#__PURE__*/ f(_.p, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Elsewhere`,
                                            }),
                                          }),
                                          className: `framer-ruahsu`,
                                          fonts: [`Inter`],
                                          layoutDependency: M,
                                          layoutId: `hJHygwVWh`,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ f(_.div, {
                                          className: `framer-mpilg1`,
                                          "data-framer-name": `Social Wrap`,
                                          layoutDependency: M,
                                          layoutId: `AdUE10DGM`,
                                          style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                                          children: /*#__PURE__*/ f(C, {
                                            links: [
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `qEy5QSu8Z` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `qEy5QSu8Z` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `qEy5QSu8Z` },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              /*#__PURE__*/ f(F, {
                                                children: /*#__PURE__*/ f(O, {
                                                  className: `framer-d130cz-container`,
                                                  "data-code-component-plugin-id": `mcp001`,
                                                  isAuthoredByUser: !0,
                                                  layoutDependency: M,
                                                  layoutId: `XXB1vaPfH-container`,
                                                  nodeId: `XXB1vaPfH`,
                                                  rendersWithMotion: !0,
                                                  scopeId: `jUFzqD179`,
                                                  children: /*#__PURE__*/ f(Le, {
                                                    height: `100%`,
                                                    id: `XXB1vaPfH`,
                                                    layoutId: `XXB1vaPfH`,
                                                    links: [
                                                      {
                                                        id: `j18A7Jm4l`,
                                                        label: `Threads`,
                                                        link: `https://www.threads.com/@bydonovin`,
                                                      },
                                                      {
                                                        id: `Sd63bFzze`,
                                                        label: `Clockout`,
                                                        link: `https://clockout.us`,
                                                      },
                                                      {
                                                        id: `wfG_09uHj`,
                                                        label: `Blog`,
                                                        link: e[0],
                                                      },
                                                      {
                                                        id: `CY615PRwL`,
                                                        label: `Free look`,
                                                        link: e[1],
                                                      },
                                                    ],
                                                    style: { width: `100%` },
                                                    width: `100%`,
                                                    ...Y(
                                                      {
                                                        TCCei03CO: {
                                                          links: [
                                                            {
                                                              id: `j18A7Jm4l`,
                                                              label: `Threads`,
                                                              link: `https://www.threads.com/@bydonovin`,
                                                            },
                                                            {
                                                              id: `Sd63bFzze`,
                                                              label: `Clockout`,
                                                              link: `https://clockout.us`,
                                                            },
                                                            {
                                                              id: `wfG_09uHj`,
                                                              label: `Blog`,
                                                              link: e[2],
                                                            },
                                                            {
                                                              id: `CY615PRwL`,
                                                              label: `Free look`,
                                                              link: e[3],
                                                            },
                                                          ],
                                                        },
                                                        xEJFt0rbW: {
                                                          links: [
                                                            {
                                                              id: `j18A7Jm4l`,
                                                              label: `Threads`,
                                                              link: `https://www.threads.com/@bydonovin`,
                                                            },
                                                            {
                                                              id: `Sd63bFzze`,
                                                              label: `Clockout`,
                                                              link: `https://clockout.us`,
                                                            },
                                                            {
                                                              id: `wfG_09uHj`,
                                                              label: `Blog`,
                                                              link: e[4],
                                                            },
                                                            {
                                                              id: `CY615PRwL`,
                                                              label: `Free look`,
                                                              link: e[5],
                                                            },
                                                          ],
                                                        },
                                                      },
                                                      x,
                                                      E
                                                    ),
                                                  }),
                                                }),
                                              }),
                                          }),
                                        }),
                                        /*#__PURE__*/ f(z, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ f(a, {
                                            children: /*#__PURE__*/ f(_.p, {
                                              className: `framer-styles-preset-ws4ig9`,
                                              "data-styles-preset": `DI9j4O1QD`,
                                              dir: `auto`,
                                              children: `E2`,
                                            }),
                                          }),
                                          className: `framer-blk8gk`,
                                          fonts: [`Inter`],
                                          layoutDependency: M,
                                          layoutId: `Mk41EcODm`,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      /*#__PURE__*/ f(_.div, {
                        className: `framer-1t1jyq7`,
                        "data-border": !0,
                        "data-framer-name": `Wordmark`,
                        layoutDependency: M,
                        layoutId: `Mlv9CDU1J`,
                        style: {
                          "--border-bottom-width": `1px`,
                          "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                          "--border-left-width": `0px`,
                          "--border-right-width": `0px`,
                          "--border-style": `solid`,
                          "--border-top-width": `0px`,
                          backgroundColor: `rgba(0, 0, 0, 0)`,
                        },
                        children: /*#__PURE__*/ f(F, {
                          children: /*#__PURE__*/ f(O, {
                            className: `framer-a2s694-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            layoutDependency: M,
                            layoutId: `oOpF75CK8-container`,
                            nodeId: `oOpF75CK8`,
                            rendersWithMotion: !0,
                            scopeId: `jUFzqD179`,
                            children: /*#__PURE__*/ f(Pe, {
                              height: `100%`,
                              hint: `Move across the wordmark`,
                              id: `oOpF75CK8`,
                              layoutId: `oOpF75CK8`,
                              style: { width: `100%` },
                              width: `100%`,
                            }),
                          }),
                        }),
                      }),
                      /*#__PURE__*/ d(_.div, {
                        className: `framer-12rlsu2`,
                        "data-framer-name": `Footer Base`,
                        layoutDependency: M,
                        layoutId: `EhRr2Lomy`,
                        style: {
                          backgroundColor: `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                        },
                        children: [
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-1uopi2`,
                            "data-framer-name": `Copyright`,
                            layoutDependency: M,
                            layoutId: `HaCp777B9`,
                            style: {
                              backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                            },
                            children: /*#__PURE__*/ f(z, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ f(a, {
                                children: /*#__PURE__*/ f(_.p, {
                                  className: `framer-styles-preset-191z4x6`,
                                  "data-styles-preset": `M6U_K5mci`,
                                  dir: `auto`,
                                  children: `© 2026 Clockout · Roscoe, Illinois`,
                                }),
                              }),
                              className: `framer-1gv82jo`,
                              fonts: [`Inter`],
                              layoutDependency: M,
                              layoutId: `dnrmF7FEY`,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                          }),
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-xoqnpe`,
                            "data-framer-name": `Local Time`,
                            layoutDependency: M,
                            layoutId: `nm8IbZY0x`,
                            style: {
                              backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                            },
                            children: /*#__PURE__*/ f(F, {
                              children: /*#__PURE__*/ f(O, {
                                className: `framer-1hinn68-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                layoutDependency: M,
                                layoutId: `R02SDui6z-container`,
                                nodeId: `R02SDui6z`,
                                rendersWithMotion: !0,
                                scopeId: `jUFzqD179`,
                                children: /*#__PURE__*/ f(Fe, {
                                  city: `Roscoe`,
                                  height: `100%`,
                                  id: `R02SDui6z`,
                                  layoutId: `R02SDui6z`,
                                  timeZone: `America/Chicago`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-figw29`,
                            "data-framer-name": `Built With Framer`,
                            layoutDependency: M,
                            layoutId: `eVOuHsIbn`,
                            style: {
                              backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                            },
                          }),
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-d09jpb`,
                            layoutDependency: M,
                            layoutId: `oSzjCTq_i`,
                            style: {
                              backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                            },
                          }),
                          /*#__PURE__*/ f(_.div, {
                            className: `framer-dt53x8`,
                            "data-framer-name": `Back To Top`,
                            layoutDependency: M,
                            layoutId: `jMDEHKA92`,
                            style: {
                              backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                            },
                            children: /*#__PURE__*/ f(F, {
                              children: /*#__PURE__*/ f(O, {
                                className: `framer-lxwxcx-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                layoutDependency: M,
                                layoutId: `cK2peipUG-container`,
                                nodeId: `cK2peipUG`,
                                rendersWithMotion: !0,
                                scopeId: `jUFzqD179`,
                                children: /*#__PURE__*/ f(ze, {
                                  height: `100%`,
                                  id: `cK2peipUG`,
                                  label: `Back to top ↑`,
                                  layoutId: `cK2peipUG`,
                                  newTab: !1,
                                  style: { width: `100%` },
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              }),
            }),
          })
        );
      })),
      (cn = [
        `.framer-ULR0i.framer-7i2yp3, .framer-ULR0i .framer-7i2yp3 { display: block; }`,
        `.framer-ULR0i.framer-5i35li { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 1280px; }`,
        `.framer-ULR0i .framer-1n5l0j3 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px 1px 0px 1px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-vd8uyo { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 3; }`,
        `.framer-ULR0i .framer-1snr9qj-container, .framer-ULR0i .framer-ydmizb-container, .framer-ULR0i .framer-40pysp-container, .framer-ULR0i .framer-3ps6yg-container, .framer-ULR0i .framer-3xqhg1-container, .framer-ULR0i .framer-d130cz-container, .framer-ULR0i .framer-a2s694-container, .framer-ULR0i .framer-lxwxcx-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-8q12qd, .framer-ULR0i .framer-gdad7g, .framer-ULR0i .framer-1s94gc6 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-1egm102 { align-content: flex-start; align-items: flex-start; display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-1djybet { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; min-height: 417px; padding: 28px 24px 24px 24px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-1l5vape-container, .framer-ULR0i .framer-6lack4-container, .framer-ULR0i .framer-1ritrmv-container, .framer-ULR0i .framer-1hinn68-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-ULR0i .framer-4naqx7 { flex: none; height: auto; max-width: 352px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-ULR0i .framer-vvfvra { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 12px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-ebrlbp { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 192px; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-1c1f84u { --framer-input-focused-border-color: var(--token-8f801016-5282-4f81-bf29-e1074c931887, #2337ff); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 2px; --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-padding: 14px; flex: none; height: 44px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-nev5lu { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-start; left: 0px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: 0px; width: 1px; }`,
        `.framer-ULR0i .framer-i3ni2x, .framer-ULR0i .framer-9f2qp2, .framer-ULR0i .framer-9gi5v0, .framer-ULR0i .framer-ed4gma, .framer-ULR0i .framer-b2w2v9, .framer-ULR0i .framer-ruahsu, .framer-ULR0i .framer-1gv82jo { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-ULR0i .framer-7hvx7w, .framer-ULR0i .framer-1ljn8cq, .framer-ULR0i .framer-pyvzsv, .framer-ULR0i .framer-6pyg9r, .framer-ULR0i .framer-14y1d3t, .framer-ULR0i .framer-1rzmy6d, .framer-ULR0i .framer-blk8gk { flex: none; height: auto; position: absolute; right: 16px; top: 14px; white-space: pre; width: auto; }`,
        `.framer-ULR0i .framer-131nd9x { align-content: flex-start; align-items: flex-start; display: flex; flex: 4 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-yw4hwr, .framer-ULR0i .framer-1h46pjq, .framer-ULR0i .framer-ghkyfw, .framer-ULR0i .framer-v0ljb2 { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; min-height: 208px; padding: 28px 24px 24px 24px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-14wknsd { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: space-between; min-height: 208px; padding: 28px 24px 24px 24px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-11y6faf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-height: 100px; padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-10edr5n { align-content: center; align-items: center; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-ULR0i .framer-1xfdvgr { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: min-content; justify-content: space-between; min-height: 208px; padding: 28px 24px 24px 24px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-mpilg1 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 24px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-1t1jyq7 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-12rlsu2 { display: grid; flex: none; gap: 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(5, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-1uopi2, .framer-ULR0i .framer-xoqnpe { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: center; padding: 18px 24px 18px 24px; position: relative; width: 100%; }`,
        `.framer-ULR0i .framer-figw29, .framer-ULR0i .framer-d09jpb, .framer-ULR0i .framer-dt53x8 { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-ULR0i.framer-v-uw3gql.framer-5i35li { padding: 0px 23px 0px 23px; width: 810px; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-8q12qd, .framer-ULR0i.framer-v-uw3gql .framer-1s94gc6, .framer-ULR0i.framer-v-1iwwyvh .framer-8q12qd, .framer-ULR0i.framer-v-1iwwyvh .framer-gdad7g, .framer-ULR0i.framer-v-1iwwyvh .framer-1s94gc6 { flex-direction: column; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-1egm102, .framer-ULR0i.framer-v-uw3gql .framer-131nd9x, .framer-ULR0i.framer-v-uw3gql .framer-14wknsd, .framer-ULR0i.framer-v-uw3gql .framer-10edr5n, .framer-ULR0i.framer-v-1iwwyvh .framer-1egm102, .framer-ULR0i.framer-v-1iwwyvh .framer-131nd9x, .framer-ULR0i.framer-v-1iwwyvh .framer-10edr5n { flex: none; width: 100%; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-1djybet { min-height: 208px; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-gdad7g { flex-wrap: wrap; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-yw4hwr, .framer-ULR0i.framer-v-uw3gql .framer-1h46pjq, .framer-ULR0i.framer-v-uw3gql .framer-ghkyfw, .framer-ULR0i.framer-v-uw3gql .framer-v0ljb2 { flex: none; width: 50%; }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-12rlsu2 { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); }`,
        `.framer-ULR0i.framer-v-uw3gql .framer-dt53x8 { grid-column: span 2; }`,
        `.framer-ULR0i.framer-v-1iwwyvh.framer-5i35li { padding: 0px 16px 0px 16px; width: 390px; }`,
        `.framer-ULR0i.framer-v-1iwwyvh .framer-1djybet, .framer-ULR0i.framer-v-1iwwyvh .framer-1xfdvgr { min-height: unset; }`,
        `.framer-ULR0i.framer-v-1iwwyvh .framer-yw4hwr, .framer-ULR0i.framer-v-1iwwyvh .framer-1h46pjq, .framer-ULR0i.framer-v-1iwwyvh .framer-ghkyfw, .framer-ULR0i.framer-v-1iwwyvh .framer-v0ljb2, .framer-ULR0i.framer-v-1iwwyvh .framer-14wknsd { flex: none; min-height: unset; width: 100%; }`,
        `.framer-ULR0i.framer-v-1iwwyvh .framer-12rlsu2 { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); }`,
        ...rt,
        ...pt,
        ...ct,
        `.framer-ULR0i[data-border="true"]::after, .framer-ULR0i [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (X = le(sn, cn, `framer-ULR0i`)),
      (X.displayName = `Footer`),
      (X.defaultProps = { height: 918, width: 1280 }),
      w(X, {
        variant: {
          options: [`ct87sDmtY`, `TCCei03CO`, `xEJFt0rbW`],
          optionTitles: [`Desktop`, `Tablet`, `Phone`],
          title: `Variant`,
          type: R.Enum,
        },
      }),
      T(
        X,
        [
          {
            explicitInter: !0,
            fonts: [
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
                url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
                url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+1F00-1FFF`,
                url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0370-03FF`,
                url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
                url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
                url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
                weight: `400`,
              },
              {
                cssFamilyName: `Inter`,
                source: `framer`,
                style: `normal`,
                uiFamilyName: `Inter`,
                unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
                url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
                weight: `400`,
              },
            ],
          },
          ...Vt,
          ...Ht,
          ...Ut,
          ...Wt,
          ...Gt,
          ...Kt,
          ...qt,
          ...Jt,
          ...Yt,
          ...D(nt),
          ...D(ft),
          ...D(st),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (X.loader = { load: (e, t) => x([() => I(J, {}, t)], t) }));
  }))();
}
function un(e) {
  let {
      contactLabel: t,
      contactLink: n,
      ctaLabel: r,
      ctaLink: i,
      homeLink: l,
      preview: u,
      style: p,
    } = e,
    [m, h] = s(!1),
    [_, v] = s(null),
    [y, b] = s(null),
    [x, S] = s(!1),
    [C, w] = s({ x: 0, w: 0, on: !1, glide: !1 }),
    [T, E] = s({ x: 0, w: 320, h: 160 }),
    D = c(null),
    O = c(null),
    k = c(0),
    A = Z.map((e) => e.key);
  function ee(e, t = !1) {
    clearTimeout(k.current);
    let n = D.current,
      r = O.current;
    if (!n || !r) return;
    let i = n.querySelector(`[data-panel="${e}"]`),
      a = r.querySelector(`[data-item="${e}"]`);
    if (!i || !a) return;
    let o = i.offsetWidth,
      s = i.offsetHeight,
      c = r.offsetLeft + a.offsetLeft + a.offsetWidth / 2,
      l = Math.max(0, Math.min(n.offsetWidth - o - 8, c - o / 2));
    (S(!!y && !t),
      E({ x: l, w: o, h: s }),
      b(e),
      w((e) => ({ x: a.offsetLeft, w: a.offsetWidth, on: !0, glide: e.on })));
  }
  function j(e = !1) {
    clearTimeout(k.current);
    let t = () => {
      (b(null), w((e) => ({ ...e, on: !1, glide: !1 })));
    };
    e ? t() : (k.current = setTimeout(t, 140));
  }
  (g(() => {
    u && u !== `none` ? ee(u, !0) : j(!0);
  }, [u]),
    g(() => {
      let e = (e) => e.key === `Escape` && j(!0),
        t = o.scrollY,
        n = () => (t = o.scrollY),
        r = () => Math.abs(o.scrollY - t) > 40 && j(!0);
      return (
        o.addEventListener(`keydown`, e),
        o.addEventListener(`scroll`, r, { passive: !0 }),
        O.current?.addEventListener(`pointerenter`, n),
        () => {
          (o.removeEventListener(`keydown`, e),
            o.removeEventListener(`scroll`, r),
            clearTimeout(k.current));
        }
      );
    }, []));
  let M = y ? A.indexOf(y) : -1,
    N = () => clearTimeout(k.current),
    F = (e) => {
      e.pointerType === `mouse` && j();
    },
    I = () => {
      (h(!1), v(null));
    };
  return /*#__PURE__*/ d(`header`, {
    className: `tsl-nav` + (m ? ` is-open` : ``),
    style: p,
    children: [
      H(),
      Ae(ke + hn),
      /*#__PURE__*/ f(`div`, {
        className: `tsl-nav_wrap`,
        children: /*#__PURE__*/ d(`div`, {
          className: `tsl-nav_container`,
          children: [
            /*#__PURE__*/ d(`div`, {
              className: `tsl-nav_inner`,
              ref: D,
              children: [
                /*#__PURE__*/ f(P, {
                  href: l,
                  children: /*#__PURE__*/ d(`a`, {
                    className: `tsl-logo`,
                    "aria-label": `Clockout home`,
                    children: [
                      /*#__PURE__*/ d(`svg`, {
                        viewBox: `0 0 22 22`,
                        fill: `none`,
                        "aria-hidden": `true`,
                        children: [
                          /*#__PURE__*/ f(`path`, {
                            className: `lt`,
                            d: `M11 1.5 19.2 6.25 11 11 2.8 6.25Z`,
                            fill: B.accent,
                            stroke: B.ink,
                            strokeWidth: `1.2`,
                            strokeLinejoin: `round`,
                          }),
                          /*#__PURE__*/ f(`path`, {
                            d: `M2.8 6.25V15.75L11 20.5V11M19.2 6.25V15.75L11 20.5`,
                            stroke: B.ink,
                            strokeWidth: `1.2`,
                            strokeLinejoin: `round`,
                          }),
                        ],
                      }),
                      `clockout`,
                    ],
                  }),
                }),
                /*#__PURE__*/ d(`nav`, {
                  className: `tsl-dd`,
                  "aria-label": `Primary`,
                  ref: O,
                  onPointerEnter: N,
                  onPointerLeave: F,
                  children: [
                    /*#__PURE__*/ f(`span`, {
                      className:
                        `tsl-dd_hl` + (C.on ? ` is-on` : ``) + (C.glide ? ` is-glide` : ``),
                      style: { transform: `translateX(${C.x}px)`, width: C.w },
                      "aria-hidden": `true`,
                    }),
                    Z.map((e) =>
                      /*#__PURE__*/ d(
                        `button`,
                        {
                          type: `button`,
                          className: `tsl-dd_item`,
                          "data-item": e.key,
                          "aria-expanded": y === e.key,
                          onPointerEnter: (t) => t.pointerType === `mouse` && ee(e.key),
                          onClick: () => (y === e.key ? j(!0) : ee(e.key)),
                          children: [e.label, /*#__PURE__*/ f(gn, {})],
                        },
                        e.key
                      )
                    ),
                  ],
                }),
                /*#__PURE__*/ d(`div`, {
                  className: `tsl-nav_actions`,
                  children: [
                    /*#__PURE__*/ f(P, {
                      href: n,
                      children: /*#__PURE__*/ f(`a`, { className: `tsl-nav_signin`, children: t }),
                    }),
                    /*#__PURE__*/ f(P, {
                      href: i,
                      children: /*#__PURE__*/ d(`a`, { className: `tsl-btn`, children: [r, je()] }),
                    }),
                    /*#__PURE__*/ d(`button`, {
                      className: `tsl-nav_toggle`,
                      "aria-expanded": m,
                      "aria-controls": `tslNavPanel`,
                      "aria-label": m ? `Close menu` : `Open menu`,
                      onClick: () => (m ? I() : h(!0)),
                      children: [/*#__PURE__*/ f(`span`, {}), /*#__PURE__*/ f(`span`, {})],
                    }),
                  ],
                }),
                /*#__PURE__*/ d(`div`, {
                  className: `tsl-dd_drop` + (y ? ` is-open` : ``) + (x ? ` is-glide` : ``),
                  style: { transform: `translateX(${T.x}px)`, width: T.w, height: T.h },
                  onPointerEnter: N,
                  onPointerLeave: F,
                  children: [
                    /*#__PURE__*/ f(`span`, { className: `tsl-dd_bridge` }),
                    /*#__PURE__*/ f(`div`, {
                      className: `tsl-dd_skin`,
                      children: Z.map((e, t) =>
                        /*#__PURE__*/ f(
                          vn,
                          { g: e, on: y === e.key, offset: M < 0 ? 0 : t < M ? -24 : 24 },
                          e.key
                        )
                      ),
                    }),
                  ],
                }),
              ],
            }),
            /*#__PURE__*/ f(`div`, {
              className: `tsl-nav_panel`,
              id: `tslNavPanel`,
              children: /*#__PURE__*/ f(`div`, {
                children: /*#__PURE__*/ d(`div`, {
                  className: `tsl-nav_panel-inner`,
                  children: [
                    Z.map((e) => {
                      let t = _ === e.key,
                        n = e.cols.flatMap((e) => e.items).concat(e.mobileExtra || []);
                      return /*#__PURE__*/ d(
                        a,
                        {
                          children: [
                            /*#__PURE__*/ d(`button`, {
                              type: `button`,
                              className: `tsl-dd_mrow`,
                              "aria-expanded": t,
                              onClick: () => v(t ? null : e.key),
                              children: [e.label, /*#__PURE__*/ f(gn, {})],
                            }),
                            /*#__PURE__*/ f(`div`, {
                              className: `tsl-dd_mlist` + (t ? ` is-open` : ``),
                              "aria-hidden": !t,
                              children: /*#__PURE__*/ f(`div`, {
                                children: /*#__PURE__*/ f(`div`, {
                                  className: `tsl-dd_mgrid`,
                                  children: n.map((e, n) =>
                                    /*#__PURE__*/ d(
                                      `a`,
                                      {
                                        className: `tsl-dd_mlink`,
                                        href: e.href,
                                        tabIndex: t ? 0 : -1,
                                        onClick: I,
                                        style: {
                                          transitionDelay: t ? `${0.08 + n * 0.025}s` : `0s`,
                                        },
                                        children: [
                                          /*#__PURE__*/ f(_n, { icon: e.icon }),
                                          /*#__PURE__*/ f(`span`, { children: e.title }),
                                        ],
                                      },
                                      e.href + e.title
                                    )
                                  ),
                                }),
                              }),
                            }),
                          ],
                        },
                        e.key
                      );
                    }),
                    /*#__PURE__*/ f(P, {
                      href: i,
                      children: /*#__PURE__*/ f(`a`, {
                        className: `tsl-btn`,
                        onClick: I,
                        children: r,
                      }),
                    }),
                  ],
                }),
              }),
            }),
          ],
        }),
      }),
    ],
  });
}
var Z, dn, fn, pn, mn, hn, gn, _n, vn;
function yn() {
  return (yn = e(() => {
    (i(),
      m(),
      h(),
      A(),
      G(),
      (Z = [
        {
          key: `services`,
          label: `Services`,
          cols: [
            {
              label: `Services`,
              items: [
                {
                  href: `/services`,
                  title: `Services`,
                  text: `Fix the step that’s slowing you down.`,
                  icon: `layers`,
                },
                {
                  href: `/services#how`,
                  title: `How it works`,
                  text: `Give every inquiry a clear next step.`,
                  icon: `grid`,
                },
                {
                  href: `/how-it-works`,
                  title: `Working together`,
                  text: `Start free. Approve any paid work first.`,
                  icon: `meter`,
                },
              ],
            },
          ],
          feature: {
            href: `/contact`,
            tag: `Start here`,
            title: `Find my bottleneck`,
            text: `Keep your written fix-first list. No obligation.`,
            art: `stack`,
          },
        },
        {
          key: `company`,
          label: `Company`,
          cols: [
            {
              label: `Company`,
              items: [
                {
                  href: `/about`,
                  title: `About`,
                  text: `Meet the person who builds your fix.`,
                  icon: `cube`,
                },
                {
                  href: `/contact`,
                  title: `Contact`,
                  text: `Talk directly to Donovin. Start with what’s stuck.`,
                  icon: `mail`,
                },
              ],
            },
          ],
        },
        {
          key: `resources`,
          label: `Resources`,
          cols: [
            {
              label: `Read`,
              items: [
                {
                  href: `/blog`,
                  title: `Blog`,
                  text: `Practical fixes for less chasing and admin.`,
                  icon: `doc`,
                },
              ],
            },
            {
              label: `Start`,
              items: [
                {
                  href: `/contact`,
                  title: `Free look`,
                  text: `Find your starting point at no charge.`,
                  icon: `help`,
                },
                {
                  href: `/how-it-works`,
                  title: `How it works`,
                  text: `See what’s included before you commit.`,
                  icon: `cal`,
                },
              ],
            },
          ],
          feature: {
            href: `/blog`,
            tag: `The blog`,
            title: `Fixes you can use`,
            text: `Missed inquiries, messy handoffs, and AI with limits.`,
            art: `grid`,
          },
          mobileExtra: [{ href: `/contact`, title: `Free look`, text: ``, icon: `help` }],
        },
      ]),
      (dn = {
        layers: `<path d="M8 2 14 5 8 8 2 5Z"/><path d="m2 8 6 3 6-3M2 11l6 3 6-3"/>`,
        plug: `<circle cx="4" cy="12" r="1.8"/><circle cx="12" cy="4" r="1.8"/><path d="M5.3 10.7 10.7 5.3"/>`,
        grid: `<rect x="2.5" y="2.5" width="4.5" height="4.5"/><rect x="9" y="2.5" width="4.5" height="4.5"/><rect x="2.5" y="9" width="4.5" height="4.5"/><rect x="9" y="9" width="4.5" height="4.5"/>`,
        meter: `<path d="M2.5 11a5.5 5.5 0 0 1 11 0"/><path d="M8 11 10.5 7"/>`,
        views: `<rect x="2" y="3" width="12" height="10"/><path d="M6 3v10M10 3v10"/>`,
        bill: `<path d="M3.5 2h9v12l-1.5-1-1.5 1-1.5-1-1.5 1-1.5-1-1.5 1z"/><path d="M6 5.5h4M6 8h4"/>`,
        cube: `<path d="M8 1.5 13.5 4.6v6.8L8 14.5 2.5 11.4V4.6Z"/><path d="M2.5 4.6 8 7.7l5.5-3.1M8 7.7v6.8"/>`,
        role: `<rect x="2" y="5" width="12" height="8.5"/><path d="M6 5V3h4v2M2 9h12"/>`,
        doc: `<path d="M3.5 2h6l3 3v9h-9z"/><path d="M9.5 2v3h3M6 8.5h4M6 11h3"/>`,
        mail: `<rect x="2" y="3.5" width="12" height="9"/><path d="m2 4 6 5 6-5"/>`,
        help: `<circle cx="8" cy="8" r="6"/><path d="M6.3 6.3a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1v.4M8 11.3v.2"/>`,
        cal: `<rect x="2" y="3" width="12" height="11"/><path d="M2 6.5h12M5 1.5v3M11 1.5v3"/>`,
        post: `<rect x="2.5" y="2.5" width="11" height="11"/><path d="M5 5.5h6M5 8h6M5 10.5h3.5"/>`,
        swatch: `<rect x="2.5" y="2.5" width="5" height="5"/><rect x="8.5" y="2.5" width="5" height="5" fill="currentColor"/><rect x="2.5" y="8.5" width="5" height="5" fill="currentColor" fill-opacity=".35"/><rect x="8.5" y="8.5" width="5" height="5"/>`,
        lost: `<path d="M8 1.5 13.5 4.6v6.8L8 14.5 2.5 11.4V4.6Z" stroke-dasharray="2 2"/><path d="M6.3 6.4a1.8 1.8 0 1 1 2.4 1.7c-.5.2-.7.6-.7 1.1M8 10.8v.2"/>`,
      }),
      (fn = `<path d="M6 .8 10.6 3.4 6 6 1.4 3.4Z" fill="${B.accent}"/><path d="M1.4 3.4V8.6L6 11.2V6M10.6 3.4V8.6L6 11.2" fill="none" stroke="${B.ink}" stroke-width="1"/>`),
      (pn = (e, t, n, r, i) =>
        `<path d="M${e} ${t} l${n} ${-n / 2} l${n} ${n / 2} l${-n} ${n / 2}z" fill="${i}" stroke="${B.ink}" stroke-linejoin="round"/><path d="M${e} ${t} v${r} l${n} ${n / 2} v${-r}z" fill="${B.faceL}" stroke="${B.ink}" stroke-linejoin="round"/><path d="M${e + n} ${t + n / 2} v${r} l${n} ${-n / 2} v${-r}z" fill="${B.faceR}" stroke="${B.ink}" stroke-linejoin="round"/>`),
      (mn = {
        stack:
          pn(66, 62, 44, 14, B.paper) + pn(66, 44, 44, 14, B.paper) + pn(66, 26, 44, 14, B.accent),
        grid: [0, 1, 2]
          .flatMap((e) =>
            [0, 1, 2].map((t) =>
              pn(
                70 + t * 22 - e * 22,
                30 + t * 11 + e * 11,
                18,
                6,
                e === 1 && t === 1 ? B.accent : B.paper
              )
            )
          )
          .join(``),
      }),
      (hn = `
@property --tsl-d{syntax:"<length>";inherits:true;initial-value:0px}
.tsl-nav{position:relative;container-type:inline-size;background:rgba(255,255,255,.82);-webkit-backdrop-filter:saturate(1.4) blur(14px);backdrop-filter:saturate(1.4) blur(14px);border-bottom:1px solid ${B.line};font-family:${V.body};color:${B.ink}}
.tsl-nav_wrap{padding-inline:clamp(1rem,2.6cqw,2.5rem)}
.tsl-nav_container{max-width:82rem;margin-inline:auto;padding-inline:clamp(1rem,3cqw,3rem)}
.tsl-nav_inner{position:relative;display:flex;align-items:center;justify-content:space-between;gap:1.5rem;height:4rem}
.tsl-logo{display:inline-flex;align-items:center;gap:.5rem;font-family:${V.display};font-size:1.5rem;line-height:100%;font-weight:380;font-variation-settings:${ve};letter-spacing:-.03em;color:${B.ink};text-decoration:none}
.tsl-logo svg{width:1.375rem;height:1.375rem;flex:none;display:block}
.tsl-logo .lt{transition:transform .5s ${U};transform-box:fill-box;transform-origin:center}
.tsl-logo:hover .lt{transform:translateY(-2px)}
.tsl-nav_actions{display:flex;align-items:center;gap:1.25rem}
.tsl-nav_signin{font-size:.875rem;line-height:100%;font-weight:500;color:${B.ink2};text-decoration:none}
.tsl-nav_signin:hover{color:${B.ink}}
.tsl-nav_toggle{display:none;width:2.375rem;height:2.375rem;border:1px solid ${B.line2};background:${B.paper};cursor:pointer;padding:0;align-items:center;justify-content:center}
.tsl-nav_toggle span{display:block;width:14px;height:1px;background:${B.ink};transition:transform .3s ${U}}
.tsl-nav_toggle span + span{margin-top:5px}
.tsl-nav.is-open .tsl-nav_toggle span:first-child{transform:translateY(3px) rotate(45deg)}
.tsl-nav.is-open .tsl-nav_toggle span:last-child{transform:translateY(-3px) rotate(-45deg)}
.tsl-nav_panel{display:none}

/* menu bar */
.tsl-dd{position:relative;display:flex;align-items:center;gap:.25rem}
.tsl-dd_item{position:relative;z-index:1;display:flex;align-items:center;gap:.375rem;height:2.25rem;padding:0 .75rem;margin:0;background:none;border:0;
  font-family:${V.body};font-size:.875rem;line-height:100%;font-weight:500;color:${B.ink2};cursor:pointer;transition:color .2s}
.tsl-dd_item:hover,.tsl-dd_item[aria-expanded="true"]{color:${B.accent}}
.tsl-dd_item:focus-visible{outline:2px solid ${B.accent};outline-offset:2px}
.tsl-dd_chev{width:.5rem;height:.5rem;flex:none;transition:transform .3s ${U}}
.tsl-dd_item[aria-expanded="true"] .tsl-dd_chev{transform:rotate(180deg)}
.tsl-dd_hl{position:absolute;top:50%;left:0;height:2.25rem;margin-top:-1.125rem;background:${B.accent}14;opacity:0;pointer-events:none;transition:opacity .15s}
.tsl-dd_hl.is-on{opacity:1}
.tsl-dd_hl.is-glide{transition:opacity .15s,transform .22s ${U},width .22s ${U}}

/* the block: white face, ink edge, blue isometric sides drawn like the buttons */
.tsl-dd_drop{--tsl-d:0px;position:absolute;left:0;top:100%;z-index:5;pointer-events:none;opacity:0;visibility:hidden;
  transition:opacity .14s ease,visibility 0s linear .14s,--tsl-d .14s ease}
.tsl-dd_drop.is-open{--tsl-d:8px;opacity:1;visibility:visible;pointer-events:auto;transition:opacity .2s ${U},--tsl-d .45s ${U} .05s}
.tsl-dd_drop.is-glide{transition:opacity .2s ${U},transform .32s cubic-bezier(.645,.045,.355,1),width .32s cubic-bezier(.645,.045,.355,1),height .32s cubic-bezier(.645,.045,.355,1)}
.tsl-dd_bridge{position:absolute;left:0;right:0;bottom:100%;height:1.25rem}
.tsl-dd_drop::before,.tsl-dd_drop::after{content:"";position:absolute;border:1px solid ${B.ink};pointer-events:none;box-sizing:border-box}
.tsl-dd_drop::before{top:-1px;left:calc(100% + 1px);width:calc(var(--tsl-d) + 1px);height:calc(100% + 2px);background:${B.accentSide};border-left:0;transform-origin:0 0;transform:skewY(45deg)}
.tsl-dd_drop::after{left:-1px;top:calc(100% + 1px);width:calc(100% + 2px);height:calc(var(--tsl-d) + 1px);background:${B.accent};border-top:0;transform-origin:0 0;transform:skewX(45deg)}
.tsl-dd_skin{position:absolute;inset:0;overflow:hidden;background:${B.paper};box-shadow:0 0 0 1px ${B.ink}}
.tsl-dd_panel{position:absolute;top:0;left:0;width:max-content;display:grid;padding:.5rem;opacity:0;visibility:hidden;filter:blur(2px);
  transition:opacity .15s ease,transform .15s ease,filter .15s ease,visibility 0s linear .15s}
.tsl-dd_panel.is-on{opacity:1;visibility:visible;transform:none;filter:none;transition:opacity .28s ${U} .06s,transform .28s ${U} .06s,filter .28s ${U} .06s}
.tsl-dd_col{display:flex;flex-direction:column;width:16.5rem;padding:.25rem}
.tsl-dd_col+.tsl-dd_col{box-shadow:inset 1px 0 0 ${B.line}}
.tsl-dd_label{display:flex;align-items:center;gap:.5rem;padding:.75rem .625rem .625rem;font-family:${V.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;
  text-transform:uppercase;font-variation-settings:"wdth" 87.5;color:${B.muted}}
.tsl-dd_label svg{width:.6875rem;height:.6875rem;flex:none}
.tsl-dd_link{display:flex;align-items:center;gap:.75rem;padding:.5rem .625rem;color:${B.ink};text-decoration:none;transition:background-color .2s}
.tsl-dd_link:hover{background:${B.paper2}}
.tsl-dd_tile{flex:none;display:flex;align-items:center;justify-content:center;width:2rem;height:2rem;background:${B.paper};box-shadow:0 0 0 1px ${B.line2};
  color:${B.ink2};font-family:${V.mono};font-size:.6875rem;letter-spacing:.04em;font-variation-settings:"wdth" 87.5;
  transition:transform .3s ${U},box-shadow .3s ${U},color .2s}
.tsl-dd_tile svg{width:1rem;height:1rem;display:block}
.tsl-dd_link:hover .tsl-dd_tile{transform:translate(-2px,-2px);color:${B.accent};box-shadow:0 0 0 1px ${B.ink},1px 1px 0 1px ${B.accentSide},3px 3px 0 1px ${B.accent}}
.tsl-dd_copy{display:flex;flex-direction:column;gap:.125rem;min-width:0}
.tsl-dd_title{font-size:.875rem;line-height:130%;font-weight:500;letter-spacing:-.01em;color:${B.ink}}
.tsl-dd_text{font-size:.75rem;line-height:140%;color:${B.muted};text-wrap:balance}
.tsl-dd_feature{display:flex;flex-direction:column;justify-content:space-between;gap:.75rem;width:15rem;margin:.25rem;padding:1rem;background:${B.paper2};
  box-shadow:inset 0 0 0 1px ${B.line};color:${B.ink};text-decoration:none;transition:box-shadow .2s}
.tsl-dd_feature:hover{box-shadow:inset 0 0 0 1px ${B.line2}}
.tsl-dd_feature>span{display:flex;flex-direction:column;gap:.25rem}
.tsl-dd_feature svg{width:100%;height:5.5rem;overflow:visible;display:block;transition:transform .45s ${U}}
.tsl-dd_feature:hover svg{transform:translateY(-4px)}
.tsl-dd_tag{display:flex;align-items:center;gap:.4rem;margin-bottom:.25rem;font-family:${V.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;
  text-transform:uppercase;font-variation-settings:"wdth" 87.5;color:${B.ink2}}
.tsl-dd_dot{width:6px;height:6px;background:${B.accent};flex:none;animation:none}
@keyframes tsl-blink{50%{opacity:.25}}

/* tablet + phone */
.tsl-nav_panel-inner{display:grid;padding-block:1rem 1.5rem}
.tsl-dd_mrow{display:flex;align-items:center;justify-content:space-between;width:100%;padding:.75rem 0;margin:0;background:none;border:0;border-bottom:1px solid ${B.line};
  font-family:${V.display};font-size:2rem;line-height:110%;font-weight:360;font-variation-settings:${ve};letter-spacing:-.02em;color:${B.ink};text-align:left;cursor:pointer}
.tsl-dd_mrow .tsl-dd_chev{width:.75rem;height:.75rem}
.tsl-dd_mrow[aria-expanded="true"]{color:${B.accent}}
.tsl-dd_mrow[aria-expanded="true"] .tsl-dd_chev{transform:rotate(180deg)}
.tsl-dd_mlist{display:grid;grid-template-rows:0fr;transition:grid-template-rows .4s ${U}}
.tsl-dd_mlist.is-open{grid-template-rows:1fr}
.tsl-dd_mlist>div{overflow:hidden;min-height:0}
.tsl-dd_mgrid{display:grid;grid-template-columns:1fr 1fr;gap:.25rem 1rem;padding:.75rem 1px 1.25rem;border-bottom:1px solid ${B.line}}
.tsl-dd_mlink{display:flex;align-items:center;gap:.625rem;padding:.375rem 0;font-size:.9375rem;line-height:130%;color:${B.ink2};text-decoration:none;
  opacity:0;transform:translateY(6px);transition:opacity .2s,transform .2s}
.tsl-dd_mlist.is-open .tsl-dd_mlink{opacity:1;transform:none;transition:opacity .3s ${U},transform .3s ${U}}
.tsl-dd_mlink .tsl-dd_tile{width:1.75rem;height:1.75rem}
.tsl-dd_mlink .tsl-dd_tile svg{width:.875rem;height:.875rem}
.tsl-nav_panel-inner .tsl-btn{justify-self:start;margin-top:1.5rem}
@container (max-width:991px){
  .tsl-dd,.tsl-dd_drop,.tsl-nav_signin{display:none}
  .tsl-nav_toggle{display:inline-flex;flex-direction:column}
  .tsl-nav_actions .tsl-btn{display:inline-flex;font-size:.75rem;padding-inline:.625rem}
 .tsl-nav_inner{gap:.5rem}
 .tsl-logo{font-size:1.125rem}
 .tsl-nav_actions{gap:.625rem}
  .tsl-nav_panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .45s ${U}}
  .tsl-nav.is-open .tsl-nav_panel{grid-template-rows:1fr}
  .tsl-nav_panel > div{overflow:hidden}
}
@container (max-width:479px){.tsl-dd_mgrid{grid-template-columns:1fr}}
@media (prefers-reduced-motion:reduce){.tsl-nav *,.tsl-nav *::before,.tsl-nav *::after{transition-duration:.01ms!important;animation:none!important}}
`),
      (gn = () =>
        /*#__PURE__*/ f(`svg`, {
          className: `tsl-dd_chev`,
          viewBox: `0 0 8 8`,
          "aria-hidden": `true`,
          children: /*#__PURE__*/ f(`path`, {
            d: `M1.5 3 4 5.5 6.5 3`,
            fill: `none`,
            stroke: `currentColor`,
            strokeWidth: `1.2`,
          }),
        })),
      (_n = ({ icon: e }) =>
        e.startsWith(`#`)
          ? /*#__PURE__*/ f(`span`, { className: `tsl-dd_tile`, children: e.slice(1) })
          : /*#__PURE__*/ f(`span`, {
              className: `tsl-dd_tile`,
              children: /*#__PURE__*/ f(`svg`, {
                viewBox: `0 0 16 16`,
                fill: `none`,
                stroke: `currentColor`,
                strokeWidth: `1.2`,
                dangerouslySetInnerHTML: { __html: dn[e] || `` },
              }),
            })),
      (vn = ({ g: e, on: t, offset: n }) =>
        /*#__PURE__*/ d(`div`, {
          className: `tsl-dd_panel` + (t ? ` is-on` : ``),
          "data-panel": e.key,
          "aria-hidden": !t,
          style: {
            gridTemplateColumns: `repeat(${e.cols.length + +!!e.feature}, auto)`,
            transform: t ? void 0 : `translateX(${n}px)`,
          },
          children: [
            e.cols.map((e, n) =>
              /*#__PURE__*/ d(
                `div`,
                {
                  className: `tsl-dd_col`,
                  children: [
                    /*#__PURE__*/ d(`div`, {
                      className: `tsl-dd_label`,
                      children: [
                        /*#__PURE__*/ f(`svg`, {
                          viewBox: `0 0 12 12`,
                          "aria-hidden": `true`,
                          dangerouslySetInnerHTML: { __html: fn },
                        }),
                        e.label,
                      ],
                    }),
                    e.items.map((e) =>
                      /*#__PURE__*/ d(
                        `a`,
                        {
                          className: `tsl-dd_link`,
                          href: e.href,
                          tabIndex: t ? 0 : -1,
                          children: [
                            /*#__PURE__*/ f(_n, { icon: e.icon }),
                            /*#__PURE__*/ d(`span`, {
                              className: `tsl-dd_copy`,
                              children: [
                                /*#__PURE__*/ f(`span`, {
                                  className: `tsl-dd_title`,
                                  children: e.title,
                                }),
                                /*#__PURE__*/ f(`span`, {
                                  className: `tsl-dd_text`,
                                  children: e.text,
                                }),
                              ],
                            }),
                          ],
                        },
                        e.href + e.title
                      )
                    ),
                  ],
                },
                n
              )
            ),
            e.feature &&
              /*#__PURE__*/ d(`a`, {
                className: `tsl-dd_feature`,
                href: e.feature.href,
                tabIndex: t ? 0 : -1,
                children: [
                  /*#__PURE__*/ f(`svg`, {
                    viewBox: `0 0 220 96`,
                    "aria-hidden": `true`,
                    dangerouslySetInnerHTML: { __html: mn[e.feature.art] },
                  }),
                  /*#__PURE__*/ d(`span`, {
                    children: [
                      /*#__PURE__*/ d(`span`, {
                        className: `tsl-dd_tag`,
                        children: [
                          /*#__PURE__*/ f(`span`, { className: `tsl-dd_dot` }),
                          e.feature.tag,
                        ],
                      }),
                      /*#__PURE__*/ f(`span`, {
                        className: `tsl-dd_title`,
                        children: e.feature.title,
                      }),
                      /*#__PURE__*/ f(`span`, {
                        className: `tsl-dd_text`,
                        children: e.feature.text,
                      }),
                    ],
                  }),
                ],
              }),
          ],
        })),
      (un.displayName = `Nav`),
      w(un, {
        contactLabel: { type: R.String, title: `Contact`, defaultValue: `Contact` },
        contactLink: { type: R.Link, title: `Contact link`, defaultValue: `/contact` },
        ctaLabel: { type: R.String, title: `Button`, defaultValue: `Find my bottleneck` },
        ctaLink: { type: R.Link, title: `Button link`, defaultValue: `/how-it-works` },
        homeLink: { type: R.Link, title: `Logo link`, defaultValue: `/` },
        preview: {
          type: R.Enum,
          title: `Canvas menu`,
          options: [`none`, ...Z.map((e) => e.key)],
          optionTitles: [`Closed`, ...Z.map((e) => e.label)],
          defaultValue: `none`,
        },
      }));
  }))();
}
function bn(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var xn, Sn, Cn, wn, Tn, En, Dn, On, kn, An, Q;
function jn() {
  return (jn = e(() => {
    (m(),
      A(),
      b(),
      h(),
      yn(),
      (xn = E(un)),
      (Sn = [`XJf40p670`, `upbWui0Pt`, `Ptu0fzcHU`]),
      (Cn = `framer-w7oyF`),
      (wn = {
        Ptu0fzcHU: `framer-v-15j1qum`,
        upbWui0Pt: `framer-v-4mzev6`,
        XJf40p670: `framer-v-1qrz3f5`,
      }),
      (Tn = { bounce: 0.2, delay: 0, duration: 0.4, type: `spring` }),
      (En = ({ value: e, children: n }) => {
        let r = t(v),
          i = e ?? r.transition,
          a = u(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ f(v.Provider, { value: a, children: n });
      }),
      (Dn = { Desktop: `XJf40p670`, Phone: `Ptu0fzcHU`, Tablet: `upbWui0Pt` }),
      (On = _.create(a)),
      (kn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Dn[r.variant] ?? r.variant ?? `XJf40p670`,
      })),
      (An = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Q = le(
        /* @__PURE__ */ p(function (e, t) {
          let r = c(null),
            i = t ?? r,
            a = n(),
            { activeLocale: o, contentLocale: s, setLocale: l } = re();
          ie();
          let { style: u, className: d, layoutId: p, variant: m, ...h } = kn(e),
            {
              baseVariant: g,
              classNames: v,
              clearLoadingGesture: b,
              gestureHandlers: x,
              gestureVariant: S,
              isLoading: w,
              setGestureState: T,
              setVariant: E,
              variants: D,
            } = se({
              cycleOrder: Sn,
              defaultVariant: `XJf40p670`,
              ref: i,
              variant: m,
              variantClassNames: wn,
            }),
            k = An(e, D),
            A = L(Cn);
          return (
            ee(),
            /*#__PURE__*/ f(y, {
              id: p ?? a,
              children: /*#__PURE__*/ f(On, {
                animate: D,
                initial: !1,
                children: /*#__PURE__*/ f(En, {
                  value: Tn,
                  children: /*#__PURE__*/ f(_.div, {
                    ...h,
                    ...x,
                    className: L(A, `framer-1qrz3f5`, d, v),
                    "data-framer-name": `Desktop`,
                    layoutDependency: k,
                    layoutId: `XJf40p670`,
                    ref: i,
                    style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...u },
                    ...bn(
                      {
                        Ptu0fzcHU: { "data-framer-name": `Phone` },
                        upbWui0Pt: { "data-framer-name": `Tablet` },
                      },
                      g,
                      S
                    ),
                    children: /*#__PURE__*/ f(C, {
                      links: [
                        { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                        { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                        { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                        { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                        { href: { webPageId: `augiA20Il` }, implicitPathVariables: void 0 },
                      ],
                      children: (e) =>
                        /*#__PURE__*/ f(F, {
                          children: /*#__PURE__*/ f(O, {
                            className: `framer-11x493g-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            layoutDependency: k,
                            layoutId: `bZO7HA_FG-container`,
                            nodeId: `bZO7HA_FG`,
                            rendersWithMotion: !0,
                            scopeId: `ZJVmnAhow`,
                            children: /*#__PURE__*/ f(un, {
                              contactLabel: `Contact`,
                              contactLink: `/contact`,
                              ctaLabel: `Find my bottleneck`,
                              ctaLink: e[0],
                              height: `100%`,
                              homeLink: e[1],
                              id: `bZO7HA_FG`,
                              layoutId: `bZO7HA_FG`,
                              preview: `none`,
                              style: { width: `100%` },
                              width: `100%`,
                              ...bn(
                                {
                                  Ptu0fzcHU: { ctaLink: e[4], homeLink: e[5] },
                                  upbWui0Pt: { ctaLink: e[2], homeLink: e[3] },
                                },
                                g,
                                S
                              ),
                            }),
                          }),
                        }),
                    }),
                  }),
                }),
              }),
            })
          );
        }),
        [
          `.framer-w7oyF.framer-1wpjzp2, .framer-w7oyF .framer-1wpjzp2 { display: block; }`,
          `.framer-w7oyF.framer-1qrz3f5 { align-content: center; align-items: center; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 1280px; }`,
          `.framer-w7oyF .framer-11x493g-container { flex: none; height: auto; position: relative; width: 100%; }`,
          `.framer-w7oyF.framer-v-4mzev6.framer-1qrz3f5 { width: 810px; }`,
          `.framer-w7oyF.framer-v-15j1qum.framer-1qrz3f5 { width: 390px; }`,
        ],
        `framer-w7oyF`
      )),
      (Q.displayName = `Navigation`),
      (Q.defaultProps = { height: 65, width: 1280 }),
      w(Q, {
        variant: {
          options: [`XJf40p670`, `upbWui0Pt`, `Ptu0fzcHU`],
          optionTitles: [`Desktop`, `Tablet`, `Phone`],
          title: `Variant`,
          type: R.Enum,
        },
      }),
      T(Q, [{ explicitInter: !0, fonts: [] }, ...xn], { supportsExplicitInterCodegen: !0 }));
  }))();
}
function Mn({ style: e }) {
  return /*#__PURE__*/ f(`div`, { "aria-hidden": `true`, style: { ...e, pointerEvents: `none` } });
}
function Nn() {
  return (Nn = e(() => {
    (m(), A(), (Mn.displayName = `Page Motion`), w(Mn, {}));
  }))();
}
function Pn({ style: e }) {
  let t = (e, t, n, r) =>
    `repeating-linear-gradient(to bottom,${e} 0 1px,transparent 1px ${t}px) ${r} 0/${n}px 100% no-repeat`;
  return /*#__PURE__*/ f(`div`, {
    style: { ...e, pointerEvents: `none`, containerType: `inline-size` },
    children: /*#__PURE__*/ f(`div`, {
      style: {
        height: `100%`,
        paddingInline: `clamp(1rem,2.6cqw,2.5rem)`,
        boxSizing: `border-box`,
      },
      children: /*#__PURE__*/ f(`div`, {
        style: {
          maxWidth: `82rem`,
          height: `100%`,
          marginInline: `auto`,
          borderInline: `1px solid ${B.line}`,
          background: [
            t(B.line2, 120, 9, `0`),
            t(B.line, 24, 4, `0`),
            t(B.line2, 120, 9, `100%`),
            t(B.line, 24, 4, `100%`),
          ].join(`,`),
        },
      }),
    }),
  });
}
function Fn() {
  return (Fn = e(() => {
    (m(), A(), G(), (Pn.displayName = `Rails`), w(Pn, {}));
  }))();
}
var In, Ln, Rn, zn, Bn, Vn, Hn, $, Un, Wn, Gn, Kn, qn, Jn, Yn, Xn, Zn, Qn;
function $n() {
  return ($n = e(() => {
    (m(),
      A(),
      b(),
      h(),
      ln(),
      jn(),
      Nn(),
      Fn(),
      (In = E(Pn)),
      (Ln = E(Mn)),
      (Rn = E(Q)),
      (zn = E(X)),
      (Bn = {
        fdWzLd3__: `(max-width: 809.98px)`,
        LzuugkBxs: `(min-width: 810px) and (max-width: 1279.98px)`,
        RtGRgjWpE: `(min-width: 1280px)`,
      }),
      (Vn = `framer-fo7JI`),
      (Hn = {
        fdWzLd3__: `framer-v-1qsclf8`,
        LzuugkBxs: `framer-v-nmunra`,
        RtGRgjWpE: `framer-v-ppp9hh`,
      }),
      ($ = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Un = {}),
      (Wn = Object.keys(Un)),
      (Gn = [
        `.framer-fo7JI.framer-1i1wsma, .framer-fo7JI .framer-1i1wsma { display: block; }`,
        `.framer-fo7JI.framer-ppp9hh { align-content: center; align-items: center; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 100%; }`,
        `.framer-fo7JI .framer-385u21 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: center; left: 0px; order: -1000; padding: 0px; position: absolute; right: 0px; top: 0px; }`,
        `.framer-fo7JI .framer-13rjci2-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-fo7JI .framer-vcsnad-container { flex: none; height: 1px; position: relative; width: 1px; }`,
        `.framer-fo7JI .framer-1rkfs53-container { flex: none; height: auto; order: -999; position: sticky; width: 100%; z-index: 5; }`,
        `.framer-fo7JI .framer-7xxb4a { background: transparent; flex-grow: 1; height: 0px; margin: 0px; margin-bottom: -0px; position: relative; width: 0px; }`,
        `.framer-fo7JI .framer-whxff-container { flex: none; height: auto; order: 1003; position: relative; width: 100%; }`,
        `[data-layout-template="true"] > #overlay { margin-bottom: -0px; }`,
      ]),
      (Kn = {
        fdWzLd3__: `(max-width: 809.98px)`,
        LzuugkBxs: `(min-width: 810px) and (max-width: 1279.98px)`,
        RtGRgjWpE: `(min-width: 1280px)`,
      }),
      (qn = { Desktop: `RtGRgjWpE`, Phone: `fdWzLd3__`, Tablet: `LzuugkBxs` }),
      (Jn = ({ value: e }) =>
        M()
          ? null
          : /*#__PURE__*/ f(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Yn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: qn[r.variant] ?? r.variant ?? `RtGRgjWpE`,
      })),
      (Xn = /*#__PURE__*/ p(function (e, t) {
        let r = c(null),
          i = t ?? r;
        n();
        let { activeLocale: a, contentLocale: o, setLocale: s } = re(),
          { style: l, className: u, layoutId: p, variant: m, children: h, ...g } = Yn(e),
          [v, b] = oe(m, Bn, !1),
          x = L(Vn);
        return (
          ne({}),
          /*#__PURE__*/ f(N.Provider, {
            value: {
              activeVariantId: v,
              humanReadableVariantMap: qn,
              isLayoutTemplate: !0,
              primaryVariantId: `RtGRgjWpE`,
              variantClassNames: Hn,
            },
            children: /*#__PURE__*/ d(y, {
              id: p ?? `w8K7QYKbT`,
              children: [
                /*#__PURE__*/ f(Jn, {
                  value: `:root body { background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ d(_.div, {
                  ...g,
                  className: L(x, `framer-ppp9hh`, u),
                  "data-layout-template": !0,
                  ref: i,
                  style: { ...l },
                  children: [
                    /*#__PURE__*/ d(_.div, {
                      className: `framer-385u21`,
                      "data-framer-name": `Background`,
                      children: [
                        /*#__PURE__*/ f(F, {
                          children: /*#__PURE__*/ f(j, {
                            className: `framer-13rjci2-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            nodeId: `q74kg8PPK`,
                            scopeId: `w8K7QYKbT`,
                            children: /*#__PURE__*/ f(Pn, {
                              height: `100%`,
                              id: `q74kg8PPK`,
                              layoutId: `q74kg8PPK`,
                              style: { height: `100%`, width: `100%` },
                              width: `100%`,
                            }),
                          }),
                        }),
                        /*#__PURE__*/ f(F, {
                          children: /*#__PURE__*/ f(j, {
                            className: `framer-vcsnad-container`,
                            "data-code-component-plugin-id": `mcp001`,
                            isAuthoredByUser: !0,
                            nodeId: `m9qhmE1tn`,
                            scopeId: `w8K7QYKbT`,
                            children: /*#__PURE__*/ f(Mn, {
                              height: `100%`,
                              id: `m9qhmE1tn`,
                              layoutId: `m9qhmE1tn`,
                              style: { height: `100%`, width: `100%` },
                              width: `100%`,
                            }),
                          }),
                        }),
                      ],
                    }),
                    /*#__PURE__*/ f(F, {
                      height: 65,
                      width: `100vw`,
                      y: 0,
                      children: /*#__PURE__*/ f(j, {
                        className: `framer-1rkfs53-container`,
                        nodeId: `DSxfZ0dlG`,
                        scopeId: `w8K7QYKbT`,
                        children: /*#__PURE__*/ f(ce, {
                          breakpoint: v,
                          overrides: {
                            fdWzLd3__: { variant: $(`Ptu0fzcHU`) },
                            LzuugkBxs: { variant: $(`upbWui0Pt`) },
                          },
                          children: /*#__PURE__*/ f(Q, {
                            height: `100%`,
                            id: `DSxfZ0dlG`,
                            layoutId: `DSxfZ0dlG`,
                            style: { width: `100%` },
                            variant: $(`XJf40p670`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                    h,
                    /*#__PURE__*/ f(`div`, { className: `framer-7xxb4a` }),
                    /*#__PURE__*/ f(F, {
                      height: 918,
                      width: `100vw`,
                      y: 1065,
                      children: /*#__PURE__*/ f(j, {
                        className: `framer-whxff-container`,
                        nodeId: `EAngxMCD6`,
                        scopeId: `w8K7QYKbT`,
                        children: /*#__PURE__*/ f(ce, {
                          breakpoint: v,
                          overrides: {
                            fdWzLd3__: { variant: $(`xEJFt0rbW`) },
                            LzuugkBxs: { variant: $(`TCCei03CO`) },
                          },
                          children: /*#__PURE__*/ f(X, {
                            height: `100%`,
                            id: `EAngxMCD6`,
                            layoutId: `EAngxMCD6`,
                            style: { width: `100%` },
                            variant: $(`ct87sDmtY`),
                            width: `100%`,
                          }),
                        }),
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ f(`div`, { id: `template-overlay` }),
              ],
            }),
          })
        );
      })),
      (Zn = (e) =>
        e !== k.canvas && e !== k.export
          ? [...Gn, ...Wn.map((e) => `@media ${Kn[e]} { ${Un[e].join(` `)} }`)]
          : [
              ...Gn,
              ...Wn.flatMap((e) => {
                let t = Un[e];
                return Un[e].map((e) => `${t} {${e}}`);
              }),
            ]),
      (Qn = le(Xn, Zn, `framer-fo7JI`)),
      (Qn.displayName = `Main`),
      (Qn.defaultProps = { height: 1084, width: 1280 }),
      T(Qn, [{ explicitInter: !0, fonts: [] }, ...In, ...Ln, ...Rn, ...zn], {
        supportsExplicitInterCodegen: !0,
      }),
      (Qn.loader = { load: (e, t) => x([() => I(Q, {}, t), () => I(X, {}, t)], t) }));
  }))();
}
export {
  je as A,
  Ee as B,
  G as C,
  U as D,
  ve as E,
  we as F,
  de as G,
  he as H,
  Me as I,
  fe as K,
  H as L,
  De as M,
  Ce as N,
  V as O,
  xe as P,
  Ne as R,
  Ze as S,
  W as T,
  ge as U,
  Oe as V,
  pe as W,
  nt as _,
  bt as a,
  et as b,
  xt as c,
  mt as d,
  pt as f,
  rt as g,
  it as h,
  Bt as i,
  _e as j,
  ye as k,
  gt as l,
  ht as m,
  $n as n,
  yt as o,
  ft as p,
  me as q,
  J as r,
  vt as s,
  Qn as t,
  _t as u,
  at as v,
  B as w,
  Ye as x,
  Qe as y,
  Se as z,
};
//# sourceMappingURL=toplevel-deps.D3eTI5LP.mjs.map
