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
  j as l,
  l as u,
  o as d,
  p as f,
  s as p,
  w as m,
  y as h,
} from "./react.Dxe_2v0O.mjs";
import { S as g, a as _, r as v, t as y } from "./motion.CD3k2nee.mjs";
import {
  A as b,
  C as x,
  D as S,
  E as ee,
  L as C,
  R as w,
  Tt as T,
  U as E,
  _t as D,
  a as O,
  dt as te,
  f as ne,
  g as k,
  gt as A,
  i as j,
  k as re,
  lt as ie,
  mt as ae,
  o as M,
  pt as oe,
  st as se,
  ut as ce,
  w as N,
  x as P,
  yt as le,
} from "./framer.DYtsuU-a.mjs";
import {
  B as F,
  C as I,
  D as ue,
  E as de,
  F as fe,
  H as pe,
  K as L,
  L as me,
  M as R,
  N as he,
  O as z,
  P as ge,
  T as _e,
  U as ve,
  V as B,
  W as ye,
  _ as be,
  b as xe,
  d as Se,
  f as Ce,
  g as we,
  h as Te,
  j as V,
  k as H,
  l as U,
  m as Ee,
  p as De,
  q as Oe,
  u as ke,
  v as Ae,
  w as W,
  y as G,
} from "./toplevel-deps.D3eTI5LP.mjs";
import { n as je, t as K } from "./CardArrow.Ma5bkaNG.mjs";
import { n as Me, t as q } from "./CityArt.BygugYbj.mjs";
import { n as Ne, t as J } from "./Counter.BbI8zMzE.mjs";
import {
  a as Pe,
  c as Fe,
  i as Ie,
  l as Y,
  n as Le,
  o as Re,
  r as ze,
  s as Be,
  t as Ve,
  u as He,
} from "./n2aszMrrn.BykFs_fu.mjs";
import { n as Ue, t as We } from "./FAQ.DRbUlsfY.mjs";
import { n as Ge, t as X } from "./shared-lib.CNmyRR9D.mjs";
import { a as Ke, i as qe, n as Je, o as Ye, r as Xe, t as Ze } from "./RMW9PACEC.zITut68t.mjs";
import {
  a as Qe,
  c as $e,
  i as et,
  l as tt,
  n as nt,
  o as rt,
  r as it,
  s as at,
  t as ot,
  u as st,
} from "./nWorYW6j4.B1gEYL9Y.mjs";
import { n as ct, t as Z } from "./SlabHover.C4JPvLJc.mjs";
import { i as lt, n as ut, r as dt, t as ft } from "./rfpt0NIX_.n6y_wGg-.mjs";
import { i as pt, n as mt, r as ht, t as gt } from "./VUk5IiTSi.Bd13NCtN.mjs";
import { i as _t, n as vt, r as yt, t as bt } from "./wlcrRFIeU.BFz_I8w6.mjs";
import { n as xt, r as St } from "./augiA20Il.DWwhU6Kk.mjs";
function Ct({ countLabel: e, clearLabel: t, ariaLabel: n, style: r }) {
  let i = c(null),
    [a, l] = s(4),
    f = c(() => {}),
    p = L() || T.current() === T.canvas;
  return (
    h(() => {
      let e = i.current;
      if (!e) return;
      let t = e.getContext(`2d`),
        n = 0.06,
        r = ve(2),
        a = /* @__PURE__ */ new Map([
          [`3,3`, 2],
          [`4,3`, 1],
          [`3,4`, 1],
        ]),
        s = [];
      for (let e = 0; e < 8; e++)
        for (let t = 0; t < 8; t++) {
          let n = a.get(e + `,` + t) || 0;
          s.push({
            i: e,
            j: t,
            base: 0.1 + n * 0.85,
            h: p ? 0.1 + n * 0.85 : 0,
            stack: n,
            delay: (e + t) * 0.035 + r() * 0.15,
            hover: !1,
            poly: null,
          });
        }
      let c = 0,
        u = 0,
        d = 1,
        m = 0,
        h = 0,
        g = null,
        _ = !1,
        v = 0,
        y = performance.now(),
        b = () => {
          let e = 0;
          (s.forEach((t) => {
            ((t.base = 0.1 + t.stack * 0.85), (e += t.stack));
          }),
            l(e));
        },
        x = () => {
          let n = Math.min(o.devicePixelRatio || 1, 2);
          ((c = e.clientWidth),
            (u = e.clientHeight),
            c &&
              u &&
              ((e.width = c * n),
              (e.height = u * n),
              t.setTransform(n, 0, 0, n, 0, 0),
              (d = Math.min((c * 0.86) / (16 * _e), (u * 0.62) / 8)),
              (m = c * 0.5),
              (h = u * 0.56 - (8 * d) / 2)));
        },
        S = (e, t, n) => [m + (e - t) * d * _e, h + (e + t) * d * 0.5 - n * d],
        ee = (e, t) => {
          let n = (e - m) / (d * _e),
            r = (t - h) / (d * 0.5);
          return [(n + r) / 2, (r - n) / 2];
        },
        C = (e, n, r) => {
          (t.beginPath(), t.moveTo(e[0][0], e[0][1]));
          for (let n = 1; n < e.length; n++) t.lineTo(e[n][0], e[n][1]);
          (t.closePath(),
            (t.fillStyle = n),
            t.fill(),
            (t.lineWidth = r ? 1.6 : 0.9),
            (t.strokeStyle = r || W.ink),
            (t.lineJoin = `round`),
            t.stroke());
        },
        w = (e) => {
          let r = (e - y) / 1e3;
          t.clearRect(0, 0, c, u);
          let i = g ? ee(g[0], g[1]) : null;
          for (let e of s) {
            let t = e.base;
            if (i) {
              let n = e.i + 0.5 - i[0],
                r = e.j + 0.5 - i[1];
              t += 0.35 * Math.exp(-(n * n + r * r) / 1.6);
            }
            e.hover && (t += 0.22);
            let a = p ? 1 : fe(he((r - e.delay) / 0.7, 0, 1));
            e.h += (t - e.h) * (p ? 1 : 0.12);
            let o = Math.max(0.02, e.h * a),
              s = e.i + n,
              c = e.j + n,
              l = e.i + 1 - n,
              u = e.j + 1 - n,
              d = [S(s, c, o), S(l, c, o), S(l, u, o), S(s, u, o)],
              f = [S(s, u, o), S(l, u, o), S(l, u, 0), S(s, u, 0)],
              m = [S(l, c, o), S(l, u, o), S(l, u, 0), S(l, c, 0)];
            e.poly = [d, f, m];
            let h = e.stack > 0;
            (C(f, h ? W.accent : W.faceL),
              C(m, h ? W.accentSide : W.faceR),
              C(d, h ? W.accentTop : W.faceTop, e.hover ? W.accent : null));
          }
        },
        T = (e, t, n) => {
          let r = !1;
          for (let i = 0, a = e.length - 1; i < e.length; a = i++)
            e[i][1] > n != e[a][1] > n &&
              t < ((e[a][0] - e[i][0]) * (n - e[i][1])) / (e[a][1] - e[i][1]) + e[i][0] &&
              (r = !r);
          return r;
        },
        E = (e, t) => {
          for (let n = s.length - 1; n >= 0; n--) {
            let r = s[n];
            if (r.poly && r.poly.some((n) => T(n, e, t))) return r;
          }
          return null;
        },
        D = null,
        O = (t) => {
          let n = e.getBoundingClientRect();
          g = [t.clientX - n.left, t.clientY - n.top];
          let r = E(g[0], g[1]);
          (D && D !== r && (D.hover = !1), (D = r), r && (r.hover = !0), p && w(performance.now()));
        },
        te = () => {
          ((g = null), D && (D.hover = !1), (D = null));
        },
        ne = (t) => {
          let n = e.getBoundingClientRect(),
            r = E(t.clientX - n.left, t.clientY - n.top);
          r &&
            ((r.stack = t.shiftKey ? Math.max(0, r.stack - 1) : (r.stack + 1) % 5),
            b(),
            p && w(performance.now()));
        };
      ((f.current = () => {
        (s.forEach((e) => (e.stack = 0)), b(), p && w(performance.now()));
      }),
        e.addEventListener(`pointermove`, O),
        e.addEventListener(`pointerleave`, te),
        e.addEventListener(`click`, ne));
      let k = (e) => {
          _ && (w(e), p || (v = requestAnimationFrame(k)));
        },
        A = new IntersectionObserver((e) => {
          ((_ = e[0].isIntersecting), cancelAnimationFrame(v), _ && (v = requestAnimationFrame(k)));
        });
      A.observe(e);
      let j = new ResizeObserver(() => {
        (x(), p && w(performance.now()));
      });
      return (
        j.observe(e),
        x(),
        b(),
        () => {
          (A.disconnect(),
            j.disconnect(),
            cancelAnimationFrame(v),
            e.removeEventListener(`pointermove`, O),
            e.removeEventListener(`pointerleave`, te),
            e.removeEventListener(`click`, ne));
        }
      );
    }, [p]),
    /*#__PURE__*/ u(`div`, {
      className: `tsl-bb`,
      style: r,
      children: [
        me(),
        /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: Tt } }),
        /*#__PURE__*/ d(`canvas`, { ref: i, role: `img`, "aria-label": n }),
        /*#__PURE__*/ u(`div`, {
          className: `tsl-bb_bar`,
          children: [
            /*#__PURE__*/ u(`span`, {
              children: [e, ` `, /*#__PURE__*/ d(`b`, { children: String(a).padStart(2, `0`) })],
            }),
            /*#__PURE__*/ d(`button`, { type: `button`, onClick: () => f.current(), children: t }),
          ],
        }),
      ],
    })
  );
}
var wt, Tt;
function Et() {
  return (Et = e(() => {
    (i(),
      p(),
      m(),
      E(),
      I(),
      (wt = `background-color:${W.paper2};background-image:repeating-linear-gradient(30deg,transparent 0 23px,${W.line} 23px 24px),repeating-linear-gradient(150deg,transparent 0 23px,${W.line} 23px 24px)`),
      (Tt = `
.tsl-bb{position:relative;aspect-ratio:5/4;max-width:100%;border:1px solid ${W.line};${wt};width:100%;box-sizing:border-box}
.tsl-bb canvas{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;touch-action:manipulation;display:block}
.tsl-bb_bar{position:absolute;left:0;right:0;top:0;display:flex;justify-content:space-between;align-items:center;gap:1rem;padding:.875rem 1rem;color:${W.ink2};pointer-events:none;
  font-family:${z.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H}}
.tsl-bb_bar b{color:${W.accent};font-weight:500;font-variant-numeric:tabular-nums}
.tsl-bb_bar button{pointer-events:auto;all:unset;cursor:pointer;font-family:${z.mono};font-size:.625rem;letter-spacing:.06em;text-transform:uppercase;font-variation-settings:${H};color:${W.ink2};border-bottom:1px solid ${W.line2};padding-bottom:2px}
.tsl-bb_bar button:hover{color:${W.accent};border-color:${W.accent}}
.tsl-bb_bar button:focus-visible{outline:2px solid ${W.accent};outline-offset:3px}
`),
      (Ct.displayName = `Block Builder`),
      S(Ct, {
        countLabel: { type: M.String, title: `Count label`, defaultValue: `Blocks placed` },
        clearLabel: { type: M.String, title: `Clear label`, defaultValue: `Clear grid` },
        ariaLabel: {
          type: M.String,
          title: `Alt text`,
          defaultValue: `Interactive isometric grid. Click a tile to stack a block.`,
        },
      }));
  }))();
}
function Dt(e, t, n, r, i) {
  if (e === `versions`) {
    let e = ``;
    ([0, 1.1].forEach(
      (t) => (e += V({ x: 0, y: 0, z: t, w: 4, d: 4, h: 0.22, cls: `is-ghost` }, 21, 160, 92))
    ),
      (e += `<g class="bob">${V({ x: 0, y: 0, z: 2.2, w: 4, d: 4, h: 0.22, cls: `is-accent` }, 21, 160, 92)}`));
    let [i, a] = F(4, 0, 2.42, 21, 160, 92);
    return (
      (e += B(i + 10, a + 6, t) + `</g>`),
      [
        [0, r],
        [1.1, n],
      ].forEach(([t, n]) => {
        let [r, i] = F(4, 0, t + 0.22, 21, 160, 92);
        e += B(r + 10, i + 6, n);
      }),
      e
    );
  }
  if (e === `trace`) {
    let e = [
        [0, 0],
        [1, 0],
        [2, 0],
        [3, 0],
        [3, 1],
        [3, 2],
        [3, 3],
        [2, 3],
      ].sort((e, t) => e[0] + e[1] - (t[0] + t[1])),
      n = R(
        e.map(([e, t]) => ({ x: e + 0.08, y: t + 0.08, w: 0.84, d: 0.84, h: 0.25 })),
        23,
        158,
        52
      );
    n += `<g id="runner">${V({ x: -0.22, y: -0.22, z: 0, w: 0.44, d: 0.44, h: 0.44, cls: `is-accent` }, 23, 0, 0)}</g>`;
    let [r, i] = F(2.5, 3.5, 0.25, 23, 158, 52);
    return ((n += B(r - 16, i + 30, t, `end`)), n);
  }
  if (e === `cage`) {
    let e = V({ x: 0, y: 0, z: 0, w: 3, d: 3, h: 0.06, cls: `is-ghost` }, 23, 160, 108);
    ((e += `<g class="bob">${V({ x: 0.85, y: 0.85, z: 0.6, w: 1.3, d: 1.3, h: 1.3, cls: `is-accent` }, 23, 160, 108)}</g>`),
      (e += V({ x: 0, y: 0, z: 0, w: 3, d: 3, h: 3, cls: `is-wire` }, 23, 160, 108)));
    let [n, r] = F(3, 0, 3, 23, 160, 108);
    return e + B(n + 8, r + 4, t);
  }
  if (e === `approval`) {
    let e = V({ x: 0, y: 0, w: 1.4, d: 1.4, h: 0.9 }, 22, 132, 84);
    ((e += R(
      [1.65, 2.45].map((e) => ({ x: e, y: 0.4, w: 0.6, d: 0.6, h: 0.12 })),
      22,
      132,
      84
    )),
      (e += V({ x: 3.25, y: 0, w: 1.4, d: 1.4, h: 0.9, cls: `is-accent` }, 22, 132, 84)));
    let [r, i] = F(3.95, 0.7, 0.9, 22, 132, 84);
    e += `<g class="bob-sm"><line x1="${r}" y1="${i}" x2="${r}" y2="${i - 34}" stroke="${W.ink}" stroke-width="1"/><g class="pulse"><rect x="${r - 10}" y="${i - 54}" width="20" height="20" fill="${W.paper}" stroke="${W.ink}"/><path d="M${r - 4.5} ${i - 44}l3 3 6-6" fill="none" stroke="${W.accent}" stroke-width="1.6"/></g></g>`;
    let [a, o] = F(0.7, 0.7, 0.9, 22, 132, 84);
    return ((e += B(a, o - 16, n, `middle`)), e + B(r + 16, i - 41.5, t));
  }
  if (e === `replay`) {
    let e = [1.1, 1.7, 1.3, 2.1, 1.5],
      r = [1.2, 1.6, 1.9, 2.4, 2],
      i = R(
        e.map((e, t) => ({ x: t * 1.1, y: 0, w: 0.7, d: 0.7, h: e, cls: `is-ghost` })),
        20,
        150,
        74
      );
    i += `<g class="bob-sm">${R(
      r.map((e, t) => ({
        x: t * 1.1,
        y: 1.3,
        w: 0.7,
        d: 0.7,
        h: e,
        cls: t === 3 ? `is-accent` : ``,
      })),
      20,
      150,
      74
    )}</g>`;
    let [a, o] = F(5.3, 0, 0, 20, 150, 74);
    i += B(a + 6, o + 4, n);
    let [s, c] = F(5.3, 1.3, 0, 20, 150, 74);
    return i + B(s + 6, c + 12, t);
  }
  let a = [];
  for (let e = 0; e < 6; e++) for (let t = 0; t < 6; t++) a.push({ i: e, j: t });
  a.sort((e, t) => e.i + e.j - (t.i + t.j));
  let o = new Set(i),
    [s, c] = F(6, 6, 0, 18, 160, 40);
  return (
    R(
      a.map(({ i: e, j: t }) => {
        let n = o.has(e * 6 + t);
        return {
          x: e + 0.12,
          y: t + 0.12,
          w: 0.76,
          d: 0.76,
          h: n ? 0.7 : 0.12,
          cls: n ? `is-accent` : ``,
        };
      }),
      18,
      160,
      40
    ) + B(s, c + 22, t, `middle`)
  );
}
function Q({ art: e, label1: t, label2: n, label3: r, style: i }) {
  let a = L() || T.current() === T.canvas,
    o = c(null),
    [l, f] = s([7, 16, 26]);
  return (
    h(() => {
      if (e !== `regions` || a) return;
      let t = ve(9),
        n = setInterval(() => f((e) => [...e.slice(1), Math.floor(t() * 36)]), 1100);
      return () => clearInterval(n);
    }, [e, a]),
    h(() => {
      if (e !== `trace`) return;
      let t = o.current?.querySelector(`#runner`);
      if (!t) return;
      let n = [
          [0, 0],
          [1, 0],
          [2, 0],
          [3, 0],
          [3, 1],
          [3, 2],
          [3, 3],
          [2, 3],
        ].map(([e, t]) => F(e + 0.5, t + 0.5, 0.25, 23, 158, 52)),
        r = (e) => {
          let r = Math.floor(e),
            i = Math.min(r + 1, n.length - 1),
            a = e - r,
            o = n[r][0] + (n[i][0] - n[r][0]) * a,
            s = n[r][1] + (n[i][1] - n[r][1]) * a;
          t.setAttribute(`transform`, `translate(${o.toFixed(1)} ${s.toFixed(1)})`);
        };
      if (a) return r(3);
      let i = 0,
        s = 0,
        c = (e) => {
          s ||= e;
          let t = ((e - s) / 1e3) % 4.8;
          (r(Math.min(t / 4.2, 1) * (n.length - 1)), (i = requestAnimationFrame(c)));
        };
      return ((i = requestAnimationFrame(c)), () => cancelAnimationFrame(i));
    }, [e, a, t]),
    /*#__PURE__*/ u(`div`, {
      className: `tsl-fa` + (a ? ` is-still` : ``),
      style: {
        ...Ot,
        display: `grid`,
        placeItems: `center`,
        overflow: `hidden`,
        ...i,
        width: `100%`,
        height: `auto`,
        aspectRatio: `16 / 11`,
      },
      children: [
        me(),
        /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: kt } }),
        /*#__PURE__*/ d(`svg`, {
          ref: o,
          viewBox: `0 0 320 220`,
          "aria-hidden": `true`,
          style: { width: `100%`, height: `100%`, display: `block` },
          dangerouslySetInnerHTML: { __html: Dt(e, t, n, r, l) },
        }),
      ],
    })
  );
}
var Ot, kt;
function At() {
  return (At = e(() => {
    (p(),
      m(),
      E(),
      I(),
      (Ot = {
        backgroundColor: W.paper2,
        backgroundImage: `repeating-linear-gradient(30deg,transparent 0 23px,${W.line} 23px 24px),repeating-linear-gradient(150deg,transparent 0 23px,${W.line} 23px 24px)`,
      }),
      (kt = `
@keyframes tsl-bob{from{transform:translateY(0)}to{transform:translateY(-10px)}}
@keyframes tsl-bob-sm{from{transform:translateY(0)}to{transform:translateY(-5px)}}
@keyframes tsl-pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.12)}}
.tsl-fa .bob{animation:tsl-bob 3.2s cubic-bezier(.2,.7,.1,1) infinite alternate}
.tsl-fa .bob-sm{animation:tsl-bob-sm 2.4s ease-in-out infinite alternate}
.tsl-fa .pulse{transform-box:fill-box;transform-origin:center;animation:tsl-pulse 2.4s cubic-bezier(.2,.7,.1,1) infinite}
@media (prefers-reduced-motion:reduce){.tsl-fa .bob,.tsl-fa .bob-sm,.tsl-fa .pulse{animation:none}}
.tsl-fa.is-still .bob,.tsl-fa.is-still .bob-sm,.tsl-fa.is-still .pulse{animation:none}
`),
      (Q.displayName = `Feature Art`),
      S(Q, {
        art: {
          type: M.Enum,
          title: `Drawing`,
          options: [`versions`, `trace`, `cage`, `approval`, `replay`, `regions`],
          optionTitles: [`Versions`, `Trace`, `Cage`, `Approval`, `Replay`, `Regions`],
          defaultValue: `versions`,
        },
        label1: {
          type: M.String,
          title: `Label`,
          defaultValue: `v14 · live`,
          description: `Versions: top · Trace: total · Cage: limit · Approval: result · Replay: draft · Regions: region`,
        },
        label2: {
          type: M.String,
          title: `Label 2`,
          defaultValue: `v13`,
          description: `Versions: middle · Approval: agent · Replay: prod`,
          hidden: (e) => ![`versions`, `approval`, `replay`].includes(e.art),
        },
        label3: {
          type: M.String,
          title: `Label 3`,
          defaultValue: `v12`,
          description: `Versions: bottom`,
          hidden: (e) => e.art !== `versions`,
        },
      }));
  }))();
}
function jt({ label: e, logos: t, seconds: n, style: r }) {
  let i = (e) =>
      t.map((t, n) =>
        /*#__PURE__*/ u(
          `span`,
          {
            className: `tsl-wm ` + t.type,
            "aria-hidden": e || void 0,
            children: [Nt(t.icon), t.name],
          },
          (e ? `b` : `a`) + n
        )
      ),
    a = c(null),
    [o, l] = s(!1);
  return (
    h(() => {
      let e = a.current;
      if (!e) return;
      let t = new ResizeObserver(() => l(e.clientWidth <= 680));
      return (t.observe(e), () => t.disconnect());
    }, []),
    /*#__PURE__*/ u(`div`, {
      ref: a,
      className: `tsl-logos` + (o ? ` is-narrow` : ``),
      style: r,
      children: [
        me(),
        /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: Mt(n) } }),
        /*#__PURE__*/ d(`p`, { className: `tsl-logos_label`, children: e }),
        /*#__PURE__*/ d(`div`, {
          className: `tsl-marquee`,
          "aria-label": `Customer logos`,
          children: /*#__PURE__*/ u(`div`, {
            className: `tsl-marquee_track`,
            children: [i(!1), i(!0)],
          }),
        }),
      ],
    })
  );
}
var Mt, Nt;
function Pt() {
  return (Pt = e(() => {
    (p(),
      m(),
      E(),
      I(),
      (Mt = (e) => `
.tsl-logos{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:2.5rem;padding-block:2.25rem}
.tsl-logos_label{color:${W.muted};max-width:10rem;font-family:${z.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H};margin:0}
.tsl-marquee{overflow:hidden;-webkit-mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent);mask-image:linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)}
.tsl-marquee_track{display:flex;gap:4rem;width:max-content;animation:tsl-marquee ${e}s linear infinite}
.tsl-marquee:hover .tsl-marquee_track{animation-play-state:paused}
@keyframes tsl-marquee{to{transform:translateX(-50%)}}
.tsl-wm{display:inline-flex;align-items:center;gap:.5rem;color:${W.ink2};white-space:nowrap;font-size:1.375rem;line-height:100%}
.tsl-wm svg{width:1.125rem;height:1.125rem}
.tsl-wm.serif{font-family:${z.display};font-weight:420;letter-spacing:-.03em;font-variation-settings:${de}}
.tsl-wm.bold{font-family:${z.body};font-weight:700;letter-spacing:-.04em}
.tsl-wm.mono{font-family:${z.mono};font-size:1rem;letter-spacing:.02em;text-transform:uppercase;font-variation-settings:${H}}
.tsl-wm.caps{font-family:${z.body};font-weight:500;letter-spacing:.08em;text-transform:uppercase;font-size:1rem}
.tsl-logos.is-narrow{grid-template-columns:minmax(0,1fr);gap:1.25rem}
@media (prefers-reduced-motion:reduce){.tsl-marquee_track{animation:none}}
`),
      (Nt = (e) =>
        e === `square`
          ? /*#__PURE__*/ u(`svg`, {
              viewBox: `0 0 18 18`,
              "aria-hidden": `true`,
              children: [
                /*#__PURE__*/ d(`rect`, {
                  x: `2`,
                  y: `2`,
                  width: `14`,
                  height: `14`,
                  fill: `none`,
                  stroke: `currentColor`,
                  strokeWidth: `1.5`,
                }),
                /*#__PURE__*/ d(`rect`, {
                  x: `6`,
                  y: `6`,
                  width: `6`,
                  height: `6`,
                  fill: `currentColor`,
                }),
              ],
            })
          : e === `globe`
            ? /*#__PURE__*/ u(`svg`, {
                viewBox: `0 0 18 18`,
                "aria-hidden": `true`,
                children: [
                  /*#__PURE__*/ d(`circle`, {
                    cx: `9`,
                    cy: `9`,
                    r: `7`,
                    fill: `none`,
                    stroke: `currentColor`,
                    strokeWidth: `1.5`,
                  }),
                  /*#__PURE__*/ d(`path`, {
                    d: `M2 9h14`,
                    stroke: `currentColor`,
                    strokeWidth: `1.5`,
                  }),
                ],
              })
            : null),
      (jt.displayName = `Logo Marquee`),
      S(jt, {
        label: { type: M.String, title: `Label`, defaultValue: `In production at 1,900 teams` },
        seconds: { type: M.Number, title: `Loop`, defaultValue: 38, min: 5, max: 120, unit: `s` },
        logos: {
          type: M.Array,
          title: `Logos`,
          control: {
            type: M.Object,
            controls: {
              name: { type: M.String, title: `Name`, defaultValue: `Halden` },
              type: {
                type: M.Enum,
                title: `Type`,
                options: [`serif`, `bold`, `mono`, `caps`],
                optionTitles: [`Serif`, `Bold`, `Mono`, `Caps`],
                defaultValue: `serif`,
              },
              icon: {
                type: M.Enum,
                title: `Icon`,
                options: [`none`, `square`, `globe`],
                optionTitles: [`None`, `Square`, `Globe`],
                defaultValue: `none`,
              },
            },
          },
          defaultValue: [
            { name: `Halden`, type: `serif`, icon: `none` },
            { name: `northwind`, type: `bold`, icon: `square` },
            { name: `Kestrel/Bank`, type: `mono`, icon: `none` },
            { name: `Lumen Freight`, type: `caps`, icon: `none` },
            { name: `Oru`, type: `serif`, icon: `none` },
            { name: `parcel&co`, type: `bold`, icon: `none` },
            { name: `Vela Health`, type: `mono`, icon: `none` },
            { name: `Atlas Mutual`, type: `caps`, icon: `globe` },
          ],
        },
      }));
  }))();
}
function Ft(e, t, n) {
  let r = 1.3,
    i = Math.max(...e.map((e) => e.value), 1e-4),
    a = V(
      { x: -0.35, y: -0.35, z: -0.25, w: e.length * r + 0.1, d: 1.7, h: 0.25, cls: `is-night` },
      32,
      110,
      150
    );
  return (
    e.forEach(({ month: o, value: s }, c) => {
      let l = Math.max(0.04, (s / i) * 8 * t),
        u = c === e.length - 1;
      a += `<g class="bar">${V({ x: c * r, y: 0, w: 1, d: 1, h: l, cls: u ? `is-accent` : `is-night` }, 32, 110, 150)}</g>`;
      let [d, f] = F(c * r + 0.5, 1.45, -0.25, 32, 110, 150);
      if (((a += Lt(d - 4, f + 16, o)), n.includes(c) || u)) {
        let [e, n] = F(c * r + 0.5, 0.5, l, 32, 110, 150);
        a += Rt(e, n - 30, (s * t).toFixed(2), u);
      }
    }),
    a
  );
}
function It({ data: e, captionLeft: t, captionRight: n, showValues: r, ariaLabel: i, style: a }) {
  let o = c(null),
    l = L(),
    f = T.current() === T.canvas,
    p = !l && !f,
    m = ye(o, 0.8, p),
    [g, _] = s(+!p),
    v = r
      .split(`,`)
      .map((e) => parseInt(e.trim(), 10) - 1)
      .filter((e) => !isNaN(e));
  return (
    h(() => _(+!p), [p]),
    h(() => {
      if (!m) return;
      let e = 0,
        t = 0,
        n = (r) => {
          t ||= r;
          let i = Math.min(1, (r - t) / 1800);
          (_(ge.expoOut(i)), i < 1 && (e = requestAnimationFrame(n)));
        };
      return ((e = requestAnimationFrame(n)), () => cancelAnimationFrame(e));
    }, [m]),
    /*#__PURE__*/ u(`figure`, {
      ref: o,
      style: { position: `relative`, margin: 0, width: `100%`, ...a },
      children: [
        me(),
        /*#__PURE__*/ d(`style`, {
          dangerouslySetInnerHTML: {
            __html: `.tsl-chart .bar:hover polygon{stroke:${W.nightText}}`,
          },
        }),
        /*#__PURE__*/ d(`svg`, {
          className: `tsl-chart`,
          viewBox: `0 0 640 470`,
          role: `img`,
          "aria-label": i,
          style: { width: `100%`, height: `auto`, display: `block`, overflow: `visible` },
          dangerouslySetInnerHTML: { __html: Ft(e, g, v) },
        }),
        /*#__PURE__*/ u(`figcaption`, {
          style: {
            display: `flex`,
            justifyContent: `space-between`,
            gap: `1rem`,
            color: W.nightMuted,
            marginTop: `1rem`,
            fontFamily: z.mono,
            fontSize: `.6875rem`,
            lineHeight: `140%`,
            letterSpacing: `.04em`,
            textTransform: `uppercase`,
            fontVariationSettings: H,
          },
          children: [
            /*#__PURE__*/ d(`span`, { children: t }),
            /*#__PURE__*/ d(`span`, { children: n }),
          ],
        }),
      ],
    })
  );
}
var Lt, Rt;
function zt() {
  return (zt = e(() => {
    (p(),
      m(),
      E(),
      I(),
      (Lt = (e, t, n) =>
        `<text font-family="Martian Mono, monospace" font-size="10" letter-spacing=".4" fill="${W.nightMuted}" style="text-transform:uppercase;font-variation-settings:'wdth' 87.5" x="${e.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="middle">${n}</text>`),
      (Rt = (e, t, n, r) =>
        `<text font-family="Martian Mono, monospace" font-size="11" letter-spacing=".22" fill="${r ? `#8F9BFF` : W.nightText}" style="font-variation-settings:'wdth' 87.5" x="${e.toFixed(1)}" y="${t.toFixed(1)}" text-anchor="middle">${n}</text>`),
      (It.displayName = `Night Chart`),
      S(It, {
        data: {
          type: M.Array,
          title: `Months`,
          control: {
            type: M.Object,
            controls: {
              month: { type: M.String, title: `Month`, defaultValue: `O` },
              value: { type: M.Number, title: `Value`, defaultValue: 1, min: 0, step: 0.01 },
            },
          },
          defaultValue: [
            { month: `O`, value: 0.82 },
            { month: `N`, value: 0.905 },
            { month: `D`, value: 0.98 },
            { month: `J`, value: 1.04 },
            { month: `F`, value: 1.15 },
            { month: `M`, value: 1.23 },
            { month: `A`, value: 1.36 },
            { month: `M`, value: 1.48 },
            { month: `J`, value: 1.61 },
            { month: `J`, value: 1.75 },
            { month: `A`, value: 1.92 },
            { month: `S`, value: 2.1 },
          ],
        },
        showValues: {
          type: M.String,
          title: `Show values`,
          defaultValue: `1, 7`,
          description: `Bar numbers that show their value (the last bar always does).`,
        },
        captionLeft: { type: M.String, title: `Caption`, defaultValue: `Runs per month, billions` },
        captionRight: { type: M.String, title: `Range`, defaultValue: `Oct 2025 – Sep 2026` },
        ariaLabel: {
          type: M.String,
          title: `Alt text`,
          defaultValue: `Isometric bar chart of monthly runs from October 2025 (0.82 billion) to September 2026 (2.10 billion)`,
        },
      }));
  }))();
}
function Bt(e, t) {
  let n = ``;
  for (let r = 0; r < 4; r++) {
    let [i, a] = F(0, 6, 0, 30, 300, 360),
      o = r === e;
    n += `<g data-k="${r}">${V({ x: 0, y: 0, z: -0.35, w: 6, d: 6, h: 0.35, cls: o ? `` : `is-ghost` }, 30, 300, 360)}${R(
      Ut[r].map((e) => ({ ...e, cls: o ? `is-accent` : `` })),
      30,
      300,
      360
    )}${B(i - 18, a + 3, `0${r + 1} ${t[r] || ``}`, `end`, 8)}</g>`;
  }
  return n;
}
function Vt({ layers: e, style: t }) {
  let [n, i] = s(0),
    a = c(null),
    l = c(null),
    f = c(null),
    p = L(),
    m = T.current() === T.canvas,
    [g, _] = s(!0),
    v = e.map((e) => e.num.split(`·`).pop()?.trim() || ``);
  h(() => {
    let e = a.current;
    if (!e) return;
    let t = new ResizeObserver(() => _(e.clientWidth > 880));
    return (t.observe(e), () => t.disconnect());
  }, []);
  let y = c(2.6),
    b = (e) => {
      ((y.current = e),
        f.current?.querySelectorAll(`g[data-k]`).forEach((t) => {
          let n = +(t.dataset.k || 0);
          t.setAttribute(`transform`, `translate(0 ${(-n * e * 30).toFixed(1)})`);
        }));
    };
  return (
    r(() => b(g ? y.current : 2.6), [n, g]),
    Oe(
      () => pe(l.current, `top`, 0.7, `bottom`, 0.6),
      0.8,
      (e) => b(2.2 + 1.1 * e),
      g && !p && !m
    ),
    h(() => {
      if (!g || m) return;
      let e = () => {
        let e = l.current?.children;
        if (!e) return;
        let t = o.innerHeight * 0.55;
        Array.from(e).forEach((e, n) => {
          let r = e.getBoundingClientRect();
          r.top <= t && r.bottom > t && i(n);
        });
      };
      return (
        e(),
        o.addEventListener(`scroll`, e, { passive: !0 }),
        () => o.removeEventListener(`scroll`, e)
      );
    }, [g, m]),
    h(() => {
      if (g || p || m) return;
      let e = setInterval(() => i((e) => (e + 1) % 4), 2200);
      return () => clearInterval(e);
    }, [g, p, m]),
    /*#__PURE__*/ u(`div`, {
      ref: a,
      className: `tsl-stack` + (g ? `` : ` is-narrow`),
      style: t,
      children: [
        me(),
        /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: Ht } }),
        /*#__PURE__*/ d(`div`, {
          ref: l,
          className: `tsl-stack_list`,
          children: e.map((e, t) =>
            /*#__PURE__*/ u(
              `article`,
              {
                className: `tsl-stack_item` + (t === n ? ` is-active` : ``),
                children: [
                  /*#__PURE__*/ d(`span`, { className: `tsl-stack_num`, children: e.num }),
                  /*#__PURE__*/ d(`h3`, { className: `tsl-stack_h`, children: e.title }),
                  /*#__PURE__*/ d(`p`, { className: `tsl-stack_p`, children: e.text }),
                  /*#__PURE__*/ d(`div`, {
                    className: `tsl-stack_specs`,
                    children: e.chips
                      .split(`,`)
                      .map((e) => e.trim())
                      .filter(Boolean)
                      .map((e, t) =>
                        /*#__PURE__*/ d(`span`, { className: `tsl-chip`, children: e }, t)
                      ),
                  }),
                ],
              },
              t
            )
          ),
        }),
        /*#__PURE__*/ d(`div`, {
          className: `tsl-stack_visual`,
          "aria-hidden": `true`,
          children: /*#__PURE__*/ d(`svg`, {
            ref: f,
            viewBox: g ? `0 0 560 600` : `45 90 430 480`,
            dangerouslySetInnerHTML: { __html: Bt(n, v) },
          }),
        }),
      ],
    })
  );
}
var Ht, Ut;
function Wt() {
  return (Wt = e(() => {
    (i(),
      p(),
      m(),
      E(),
      I(),
      (Ht = `
.tsl-stack{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:4rem;font-family:${z.body}}
.tsl-stack_list{display:grid}
.tsl-stack_item{min-height:62vh;display:grid;align-content:center;gap:1rem;padding-block:2rem;border-top:1px solid ${W.line};opacity:.35;transition:opacity .5s ${ue}}
.tsl-stack_item:first-child{border-top:0}
.tsl-stack_item.is-active{opacity:1}
.tsl-stack_num{color:${W.muted};font-family:${z.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H}}
.tsl-stack_item.is-active .tsl-stack_num{color:${W.accent}}
.tsl-stack_h{margin:0;font-family:${z.display};font-weight:360;font-variation-settings:${de};font-size:1.5rem;line-height:120%;letter-spacing:-.02em;text-wrap:balance;color:${W.ink}}
.tsl-stack_p{margin:0;color:${W.ink2};font-size:1rem;line-height:150%;text-wrap:pretty}
.tsl-stack_specs{display:flex;flex-wrap:wrap;gap:.5rem;margin-top:.5rem}
.tsl-chip{display:inline-flex;align-items:center;height:1.625rem;padding-inline:.5rem;border:1px solid ${W.line};color:${W.ink2};font-family:${z.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H}}
.tsl-stack_visual{position:sticky;top:6rem;height:calc(100vh - 8rem);max-height:46rem;display:grid;place-items:center}
.tsl-stack_visual svg{width:100%;height:100%;max-width:100%;overflow:visible}
.tsl-stack.is-narrow{grid-template-columns:minmax(0,1fr);gap:0}
.tsl-stack.is-narrow .tsl-stack_visual{position:relative;top:auto;height:auto;max-height:none;order:-1;padding-block:1rem 2.5rem}
.tsl-stack.is-narrow .tsl-stack_visual svg{width:100%;max-width:26rem;height:auto;margin-inline:auto}
.tsl-stack.is-narrow .tsl-stack_item{min-height:0;opacity:1}
`),
      (Ut = [
        [
          { x: 0.6, y: 0.6, w: 1.2, d: 1.2, h: 1.1 },
          { x: 2.4, y: 0.6, w: 1.2, d: 1.2, h: 0.7 },
          { x: 4.2, y: 0.6, w: 1.2, d: 1.2, h: 1.4 },
          { x: 0.6, y: 2.6, w: 1.2, d: 1.2, h: 0.5 },
          { x: 0.6, y: 4.4, w: 1.2, d: 1.2, h: 0.9 },
        ],
        [
          { x: 0.8, y: 0.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 1.8, y: 0.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 2.8, y: 0.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 2.8, y: 1.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 2.8, y: 2.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 3.8, y: 2.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 1.8, y: 2.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 1.8, y: 3.8, w: 0.9, d: 0.9, h: 0.18 },
          { x: 4.8, y: 2.8, w: 0.9, d: 0.9, h: 0.18 },
        ],
        [
          { x: 2.2, y: 2.2, w: 1.6, d: 1.6, h: 1.7 },
          { x: 0.7, y: 0.7, w: 0.8, d: 0.8, h: 0.6 },
          { x: 4.5, y: 0.7, w: 0.8, d: 0.8, h: 0.6 },
          { x: 0.7, y: 4.5, w: 0.8, d: 0.8, h: 0.6 },
        ],
        [
          { x: 0.6, y: 1.2, w: 2.4, d: 0.16, h: 1.5 },
          { x: 3.4, y: 1.2, w: 2, d: 0.16, h: 1.1 },
          { x: 0.6, y: 3.4, w: 0.16, d: 2, h: 1.2 },
          { x: 2, y: 3.2, w: 3.4, d: 2.2, h: 0.12 },
        ],
      ]),
      (Vt.displayName = `Stack Layers`),
      S(Vt, {
        layers: {
          type: M.Array,
          title: `Layers`,
          maxCount: 4,
          control: {
            type: M.Object,
            controls: {
              num: {
                type: M.String,
                title: `Label`,
                defaultValue: `Layer 01 · Sources`,
                description: `The word after · labels the drawing.`,
              },
              title: {
                type: M.String,
                title: `Title`,
                defaultValue: `Connect the systems you already pay for.`,
              },
              text: { type: M.String, title: `Text`, displayTextArea: !0, defaultValue: `` },
              chips: {
                type: M.String,
                title: `Chips`,
                defaultValue: `146 connectors, CDC, Webhooks`,
                description: `Comma-separated.`,
              },
            },
          },
          defaultValue: [
            {
              num: `Layer 01 · Sources`,
              title: `Connect the systems you already pay for.`,
              text: `Postgres, Stripe, Salesforce, NetSuite, S3 and 140 more. Changes arrive as typed events within 400 ms, with the schema checked on the way in.`,
              chips: `146 connectors, CDC, Webhooks`,
            },
            {
              num: `Layer 02 · Logic`,
              title: `Join, branch and transform without glue code.`,
              text: `Logic blocks compile to plain TypeScript you can read. Every change is a diff that someone reviews before it reaches production.`,
              chips: `TypeScript out, Git sync, Unit tests`,
            },
            {
              num: `Layer 03 · Agents`,
              title: `Hand judgment calls to agents with limits.`,
              text: `Each agent gets a budget, a list of tools and a named approver. It cannot exceed any of the three, and every decision it makes is logged with its reasoning.`,
              chips: `Spend caps, Tool scopes, Audit log`,
            },
            {
              num: `Layer 04 · Surfaces`,
              title: `Ship results where people already work.`,
              text: `Send to Slack, email or an API endpoint, or generate an internal app from the same blocks. Permissions follow the data all the way through.`,
              chips: `Slack, REST + webhooks, Internal apps`,
            },
          ],
        },
      }));
  }))();
}
var Gt, Kt, qt, Jt;
function Yt() {
  return (Yt = e(() => {
    (E(),
      b.loadFonts([
        `GF;Martian Mono-variable-regular`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
        `GF;Martian Mono-variable-regularVF=IndnaHQiIDQwMCwgIndkdGgiIDg3LjU=`,
      ]),
      (Gt = [
        { defaultValue: 400, maxValue: 800, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 112.5, maxValue: 112.5, minValue: 75, name: `Width`, tag: `wdth` },
      ]),
      (Kt = [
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
              variationAxes: Gt,
              weight: `400`,
            },
          ],
        },
      ]),
      (qt = [
        `.framer-oXlUj .framer-styles-preset-1y19f9o:not(.rich-text-wrapper), .framer-oXlUj .framer-styles-preset-1y19f9o.rich-text-wrapper p { --framer-font-family: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-bold-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-family-italic: "Martian Mono Variable", "Martian Mono Variable Placeholder", monospace; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-bold-italic: "wght" 400, "wdth" 87.5; --framer-font-variation-axes-italic: "wght" 400, "wdth" 87.5; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: 0.05em; --framer-line-height: 140%; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-7fd8b05d-6d4a-4612-959b-9b0f918e68c2, #8e8e96); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`,
      ]),
      (Jt = `framer-oXlUj`));
  }))();
}
var Xt,
  Zt,
  Qt,
  $t,
  en,
  tn,
  nn,
  rn,
  an,
  on,
  sn,
  cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  $,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn;
function Tn() {
  return (Tn = e(() => {
    (p(),
      E(),
      y(),
      m(),
      Et(),
      ke(),
      je(),
      Me(),
      Ne(),
      He(),
      Ue(),
      At(),
      Ge(),
      Ye(),
      Pt(),
      zt(),
      st(),
      xe(),
      ct(),
      Wt(),
      Ae(),
      Yt(),
      $e(),
      Fe(),
      Ee(),
      Ie(),
      et(),
      lt(),
      qe(),
      pt(),
      _t(),
      xt(),
      (Xt = C(Y)),
      (Zt = C(X)),
      (Qt = C(U)),
      ($t = C(Ke)),
      (en = C(G)),
      (tn = C(jt)),
      (nn = C(Vt)),
      (rn = C(Q)),
      (an = C(J)),
      (on = C(It)),
      (sn = C(Z)),
      (cn = C(q)),
      (ln = C(K)),
      (un = C(tt)),
      (dn = C(We)),
      (fn = C(Ct)),
      (pn = {
        JfBltfY3F: `(max-width: 809.98px)`,
        WQLkyLRf1: `(min-width: 1280px)`,
        zmB20lsqt: `(min-width: 810px) and (max-width: 1279.98px)`,
      }),
      (mn = []),
      (hn = `framer-RPoZi`),
      (gn = {
        JfBltfY3F: `framer-v-445o1f`,
        WQLkyLRf1: `framer-v-72rtr7`,
        zmB20lsqt: `framer-v-1qtqbv9`,
      }),
      (_n = (e, t, n) => (e && t ? `position` : n)),
      ($ = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (vn = { Desktop: `WQLkyLRf1`, Phone: `JfBltfY3F`, Tablet: `zmB20lsqt` }),
      (yn = ({ value: e }) =>
        te()
          ? null
          : /*#__PURE__*/ d(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (bn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: vn[r.variant] ?? r.variant ?? `WQLkyLRf1`,
      })),
      (xn = /*#__PURE__*/ f(function (e, r) {
        let i = c(null),
          o = r ?? i;
        n();
        let { activeLocale: s, contentLocale: f, setLocale: p } = oe();
        se();
        let { style: m, className: h, layoutId: y, variant: b, ...S } = bn(e),
          ee = l(() => St({}, f), [f]);
        ae(ee);
        let [C, w] = ce(b, pn, !1),
          T = re(hn, Pe, Te, Ve, Se, Jt, Ze, ft, bt, ot, Qe, gt),
          E = t(ne)?.isLayoutTemplate,
          te = !!t(_)?.transition?.layout,
          M = _n(E, te),
          le = A(`d12ofaZna`),
          F = c(null);
        D();
        let I = A(`qSvDV9603`),
          ue = c(null),
          de = A(`G8sUDjI4Z`),
          fe = c(null),
          pe = A(`jLvdiu2gx`),
          L = c(null);
        return (
          ie({}),
          /*#__PURE__*/ d(ne.Provider, {
            value: {
              activeVariantId: C,
              humanReadableVariantMap: vn,
              primaryVariantId: `WQLkyLRf1`,
              variantClassNames: gn,
            },
            children: /*#__PURE__*/ u(v, {
              id: y ?? `augiA20Il`,
              children: [
                /*#__PURE__*/ d(yn, {
                  value: `html body { background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ u(g.div, {
                  ...S,
                  className: re(T, `framer-72rtr7`, h),
                  ref: o,
                  style: { ...m },
                  children: [
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-19idhvw`,
                      "data-framer-name": `Hero`,
                      id: le,
                      layout: M,
                      ref: F,
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-c1ns9x`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ u(`div`, {
                          className: `framer-1kbld8u`,
                          "data-border": !0,
                          "data-framer-name": `Stage`,
                          children: [
                            /*#__PURE__*/ u(`div`, {
                              className: `framer-1lqqh7b`,
                              "data-framer-name": `Copy`,
                              children: [
                                /*#__PURE__*/ d(`div`, {
                                  className: `framer-1l9791f`,
                                  "data-framer-name": `Eyebrow`,
                                  children: /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-150ixol-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `Y9lQaDzfu`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(Y, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `Y9lQaDzfu`,
                                        label: `Clockout · Roscoe, Illinois`,
                                        layoutId: `Y9lQaDzfu`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-4jkhel-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `oZfNJaypj`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(X, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `oZfNJaypj`,
                                      layoutId: `oZfNJaypj`,
                                      maxCh: 0,
                                      muted: `Fix the process. Automate the rest.`,
                                      reveal: `load`,
                                      size: `h1`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h1`,
                                      text: `Find the bottleneck.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ d(N, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ d(a, {
                                    children: /*#__PURE__*/ d(`p`, {
                                      className: `framer-styles-preset-kfwrcf`,
                                      "data-styles-preset": `KVzea2KJ1`,
                                      dir: `auto`,
                                      children: `Missed calls. Quotes you meant to follow up. Admin waiting after dinner. I help owner-led businesses around Rockford and the Stateline fix that process, then automate the repeat work. Start with a free look: about an hour, and the written list is yours to keep.`,
                                    }),
                                  }),
                                  className: `framer-ap0290`,
                                  "data-framer-name": `Lead`,
                                  fonts: [`Inter`],
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-18eerih`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ d(x, {
                                      links: [
                                        {
                                          href: { webPageId: `qEy5QSu8Z` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `qEy5QSu8Z` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `qEy5QSu8Z` },
                                          implicitPathVariables: void 0,
                                        },
                                      ],
                                      children: (e) =>
                                        /*#__PURE__*/ d(j, {
                                          children: /*#__PURE__*/ d(O, {
                                            className: `framer-vb9pba-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `ncAuShUua`,
                                            scopeId: `augiA20Il`,
                                            children: /*#__PURE__*/ d(P, {
                                              breakpoint: C,
                                              overrides: {
                                                JfBltfY3F: {
                                                  fill: !0,
                                                  link: e[2],
                                                  style: { width: `100%` },
                                                },
                                                zmB20lsqt: { link: e[1] },
                                              },
                                              children: /*#__PURE__*/ d(U, {
                                                arrow: !0,
                                                fill: !1,
                                                height: `100%`,
                                                id: `ncAuShUua`,
                                                label: `Find my bottleneck`,
                                                layoutId: `ncAuShUua`,
                                                link: e[0],
                                                newTab: !1,
                                                submit: !1,
                                                surface: `light`,
                                                variant: $(`primary`),
                                                visual: !1,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                    /*#__PURE__*/ d(x, {
                                      links: [
                                        {
                                          href: { webPageId: `DePNhOh3o` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `DePNhOh3o` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `DePNhOh3o` },
                                          implicitPathVariables: void 0,
                                        },
                                      ],
                                      children: (e) =>
                                        /*#__PURE__*/ d(j, {
                                          children: /*#__PURE__*/ d(O, {
                                            className: `framer-1uid892-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `kRF_jlYZx`,
                                            scopeId: `augiA20Il`,
                                            children: /*#__PURE__*/ d(P, {
                                              breakpoint: C,
                                              overrides: {
                                                JfBltfY3F: {
                                                  fill: !0,
                                                  link: e[2],
                                                  style: { width: `100%` },
                                                },
                                                zmB20lsqt: { link: e[1] },
                                              },
                                              children: /*#__PURE__*/ d(U, {
                                                arrow: !1,
                                                fill: !1,
                                                height: `100%`,
                                                id: `kRF_jlYZx`,
                                                label: `See the process`,
                                                layoutId: `kRF_jlYZx`,
                                                link: e[0],
                                                newTab: !1,
                                                submit: !1,
                                                surface: `light`,
                                                variant: $(`secondary`),
                                                visual: !1,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        }),
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1l6u4k4`,
                              "data-framer-name": `Monolith`,
                              children: /*#__PURE__*/ d(j, {
                                children: /*#__PURE__*/ d(O, {
                                  className: `framer-1p4gqez-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  nodeId: `gIUvjEpZR`,
                                  scopeId: `augiA20Il`,
                                  children: /*#__PURE__*/ d(P, {
                                    breakpoint: C,
                                    overrides: {
                                      JfBltfY3F: { layout: `centered` },
                                      zmB20lsqt: { layout: `centered` },
                                    },
                                    children: /*#__PURE__*/ d(Ke, {
                                      accentLayer: 2,
                                      height: `100%`,
                                      id: `gIUvjEpZR`,
                                      layout: `beside`,
                                      layoutId: `gIUvjEpZR`,
                                      style: { height: `100%`, width: `100%` },
                                      tags: [
                                        `01 Audit`,
                                        `02 Optimize`,
                                        `03 Automate`,
                                        `04 Handoff`,
                                      ],
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-hpj3bg`,
                              "data-framer-name": `Meta Bar`,
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-2l3vz0`,
                      "data-border": !0,
                      "data-framer-name": `Clients`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1f3te6u`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1qqchtd`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-19m8c59-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `hF2ObOSpk`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `hF2ObOSpk`,
                                  label: `Service area`,
                                  layoutId: `hF2ObOSpk`,
                                  number: 1,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ d(j, {
                            children: /*#__PURE__*/ d(O, {
                              className: `framer-1j7aedu-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              nodeId: `PQJCaSkT1`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ d(jt, {
                                height: `100%`,
                                id: `PQJCaSkT1`,
                                label: `Serving owner-led businesses across the Stateline`,
                                layoutId: `PQJCaSkT1`,
                                logos: [
                                  { icon: `none`, id: `R_1BpP2BD`, name: `Roscoe`, type: `serif` },
                                  {
                                    icon: `square`,
                                    id: `Nw8CS3W5G`,
                                    name: `Rockford`,
                                    type: `bold`,
                                  },
                                  { icon: `none`, id: `X8ua_hapE`, name: `Rockton`, type: `mono` },
                                  {
                                    icon: `none`,
                                    id: `mjZ9TMrbn`,
                                    name: `Loves Park`,
                                    type: `caps`,
                                  },
                                  {
                                    icon: `none`,
                                    id: `Zljuykbiv`,
                                    name: `Machesney Park`,
                                    type: `serif`,
                                  },
                                  {
                                    icon: `none`,
                                    id: `lGqdTxD8W`,
                                    name: `Belvidere`,
                                    type: `bold`,
                                  },
                                  {
                                    icon: `none`,
                                    id: `O1UnTReF3`,
                                    name: `South Beloit`,
                                    type: `mono`,
                                  },
                                  {
                                    icon: `globe`,
                                    id: `gAeT3wswM`,
                                    name: `Janesville`,
                                    type: `caps`,
                                  },
                                ],
                                seconds: 38,
                                style: { width: `100%` },
                                width: `100%`,
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1fp2xsu`,
                      "data-border": !0,
                      "data-framer-name": `The Stack`,
                      id: I,
                      layout: M,
                      ref: ue,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1yf018a`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-18wudbm`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-14y4ewa-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `h3zR5XNPw`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `h3zR5XNPw`,
                                  label: `Method`,
                                  layoutId: `h3zR5XNPw`,
                                  number: 2,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1bo38mx`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-j5ew2`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-imuiln-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `RGhT3BHz4`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `RGhT3BHz4`,
                                      label: `The method`,
                                      layoutId: `RGhT3BHz4`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1082daq`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1qelh7z-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `D3Yd95y9r`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(X, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `D3Yd95y9r`,
                                      layoutId: `D3Yd95y9r`,
                                      maxCh: 0,
                                      muted: `Then put it to work.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Fix the process first.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(j, {
                            children: /*#__PURE__*/ d(O, {
                              className: `framer-rcxfhy-container`,
                              "data-code-component-plugin-id": `mcp001`,
                              isAuthoredByUser: !0,
                              nodeId: `s4GeSvezG`,
                              scopeId: `augiA20Il`,
                              children: /*#__PURE__*/ d(Vt, {
                                height: `100%`,
                                id: `s4GeSvezG`,
                                layers: [
                                  {
                                    chips: `Real workflow, Clear priorities, Free to start`,
                                    id: `N_nPrk3E9`,
                                    num: `Step 01 · Audit`,
                                    text: `Walk through a real job together. See the missed handoff, the late reply, and the workaround everyone relies on. You get the bottleneck list in writing.`,
                                    title: `Find where the work gets stuck.`,
                                  },
                                  {
                                    chips: `Fewer steps, Clear owners, Less rework`,
                                    id: `dzwFksTLV`,
                                    num: `Step 02 · Optimize`,
                                    text: `Cut repeat entry, unclear approvals, and information scattered across apps. A simpler process gives your team less to chase before we add automation.`,
                                    title: `Remove the steps you don’t need.`,
                                  },
                                  {
                                    chips: `Your tools, Human approval, Clear limits`,
                                    id: `So__8lhx5`,
                                    num: `Step 03 · Automate`,
                                    text: `Connect the right steps for inquiries, bookings, reminders, and records. You approve the limits, and a person stays in charge of spending and customer-facing work.`,
                                    title: `Stop doing the repeat work by hand.`,
                                  },
                                  {
                                    chips: `Team training, Written instructions, Your accounts`,
                                    id: `cU9qfEXA_`,
                                    num: `Step 04 · Handoff`,
                                    text: `Get the documentation and training your team needs to use, change, or stop the setup. You own the accounts, and you can reach the person who built it.`,
                                    title: `Keep the fix. Learn to run it.`,
                                  },
                                ],
                                layoutId: `s4GeSvezG`,
                                style: { width: `100%` },
                                width: `100%`,
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-inj5ei`,
                      "data-border": !0,
                      "data-framer-name": `Features`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-qulqgn`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-vhkyvr`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-3qkyk8-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `UpKfGRDdX`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `UpKfGRDdX`,
                                  label: `Problems`,
                                  layoutId: `UpKfGRDdX`,
                                  number: 3,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-sxtm03`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-89fqys`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1qv06ru-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `whptmAUSd`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `whptmAUSd`,
                                      label: `The problems`,
                                      layoutId: `whptmAUSd`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-le53zg`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-1mgboq6-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `g2m5mEdtr`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `g2m5mEdtr`,
                                        layoutId: `g2m5mEdtr`,
                                        maxCh: 0,
                                        muted: `losing the next job.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Busy shouldn’t mean`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(N, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ d(a, {
                                      children: /*#__PURE__*/ d(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `You’re doing the work customers pay for. But calls, quotes, and job details still need attention. Here’s where good work slips through the cracks — and below, we’ll do the math on what it costs you.`,
                                      }),
                                    }),
                                    className: `framer-iiebrl`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-jv4ofs`,
                            "data-border": !0,
                            "data-framer-name": `Features [cards]`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-ciw8dm`,
                                "data-border": !0,
                                "data-framer-name": `Card / Versioned`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-y3c8kz`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-13gv6hn-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `BdOwHaH7w`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `versions`,
                                          height: `100%`,
                                          id: `BdOwHaH7w`,
                                          label1: `after hours`,
                                          label2: `next morning`,
                                          label3: `too late`,
                                          layoutId: `BdOwHaH7w`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1gnr5hw`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Calls you can’t answer`,
                                          }),
                                        }),
                                        className: `framer-132be18`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You’re on a job when a new customer calls. By the time you call back, they may have booked someone else. Give every inquiry a place to land.`,
                                          }),
                                        }),
                                        className: `framer-13di3pu`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-169zmc6`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Don’t let silence lose the job`,
                                            }),
                                          }),
                                          className: `framer-6tq8tm`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-zkzawt`,
                                "data-border": !0,
                                "data-framer-name": `Card / Traced`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1g8t7tt`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-1pt1lms-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `rTZq231Sr`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `trace`,
                                          height: `100%`,
                                          id: `rTZq231Sr`,
                                          label1: `quote sent`,
                                          label2: `day three`,
                                          label3: `no reply`,
                                          layoutId: `rTZq231Sr`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-3y9a5t`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Quotes that go quiet`,
                                          }),
                                        }),
                                        className: `framer-tjsbxk`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You sent the estimate. Then the day got away from you. A follow-up system keeps the conversation moving without another thing to remember.`,
                                          }),
                                        }),
                                        className: `framer-tq3o9h`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1i8scxu`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Follow up without remembering`,
                                            }),
                                          }),
                                          className: `framer-dpyr7k`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1crokn2`,
                                "data-border": !0,
                                "data-framer-name": `Card / Limits`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-bah6m0`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-16si8ua-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `tWDlJMWn5`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `cage`,
                                          height: `100%`,
                                          id: `tWDlJMWn5`,
                                          label1: `in his head`,
                                          label2: `on the roof`,
                                          label3: `business waits`,
                                          layoutId: `tWDlJMWn5`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1oo298`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `A business waiting on you`,
                                          }),
                                        }),
                                        className: `framer-96jmml`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `The price, the schedule, the customer’s last request. If every answer is in your head, every question pulls you off the job.`,
                                          }),
                                        }),
                                        className: `framer-1hxoacm`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-10xv5rw`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Let the team find the answer`,
                                            }),
                                          }),
                                          className: `framer-yz83ka`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1y1ik6d`,
                                "data-border": !0,
                                "data-framer-name": `Card / Approvals`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1daoh0m`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-1siy6f-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `pS5NJ4Sle`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `approval`,
                                          height: `100%`,
                                          id: `pS5NJ4Sle`,
                                          label1: `typed once`,
                                          label2: `typed twice`,
                                          label3: `typed wrong`,
                                          layoutId: `pS5NJ4Sle`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1trhiak`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `The same details, again`,
                                          }),
                                        }),
                                        className: `framer-cxnd6y`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Type the job into your calendar. Retype it for the invoice. Update the spreadsheet. Connect the steps so one entry can do the work of three.`,
                                          }),
                                        }),
                                        className: `framer-ty1sa3`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1qef2ma`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `One entry, less rework`,
                                            }),
                                          }),
                                          className: `framer-11m373q`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-3m8ya2`,
                                "data-border": !0,
                                "data-framer-name": `Card / Replay`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-y58qzh`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-aagt32-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `nQlzThlPr`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `replay`,
                                          height: `100%`,
                                          id: `nQlzThlPr`,
                                          label1: `texts`,
                                          label2: `email`,
                                          label3: `the notebook`,
                                          layoutId: `nQlzThlPr`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1581bzr`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Details nobody can find`,
                                          }),
                                        }),
                                        className: `framer-b1lesr`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Was that address in a text, an email, or the notebook in your truck? Put the job details where your team can find them without calling you.`,
                                          }),
                                        }),
                                        className: `framer-72cdu6`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1457tit`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Find the job, not the person`,
                                            }),
                                          }),
                                          className: `framer-13bg46u`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1x4324i`,
                                "data-border": !0,
                                "data-framer-name": `Card / Regions`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-6eax4g`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-lgg4gz-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `sh42AhrTT`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `regions`,
                                          height: `100%`,
                                          id: `sh42AhrTT`,
                                          label1: `phone tag`,
                                          label2: `left message`,
                                          label3: `still waiting`,
                                          layoutId: `sh42AhrTT`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-n9zxfn`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Phone tag before every booking`,
                                          }),
                                        }),
                                        className: `framer-98hfas`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `A simple booking, confirmation, and reminder process takes the back-and-forth off your plate. Customers know when to expect you.`,
                                          }),
                                        }),
                                        className: `framer-1q2eugm`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-yrfl4g`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Less chasing. Clearer calendars.`,
                                            }),
                                          }),
                                          className: `framer-10jt4x4`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-173prbe`,
                      "data-border": !0,
                      "data-framer-name": `The Math`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1drlly6`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1o900vh`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-1nlsehx-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `Afgggav8E`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `Afgggav8E`,
                                  label: `The math`,
                                  layoutId: `Afgggav8E`,
                                  number: 4,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-16he394`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-3j4m38`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-76vcdi-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `pAJZifgLp`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `pAJZifgLp`,
                                      label: `The math`,
                                      layoutId: `pAJZifgLp`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1d84orf`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-hfuxi-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `yDKn4yN3k`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `yDKn4yN3k`,
                                        layoutId: `yDKn4yN3k`,
                                        maxCh: 0,
                                        muted: `actually costs.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `What a week of leaks`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(N, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ d(a, {
                                      children: /*#__PURE__*/ d(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `Don’t take my word for it. Run your own numbers: one leak, your average job, four weeks.`,
                                      }),
                                    }),
                                    className: `framer-zx0l59`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-24rdjw`,
                            "data-border": !0,
                            "data-framer-name": `Features [cards]`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-yrsfof`,
                                "data-border": !0,
                                "data-framer-name": `Card / Versioned`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1abvgcq`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-ud9izy-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `iGCddYHfl`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `versions`,
                                          height: `100%`,
                                          id: `iGCddYHfl`,
                                          label1: `missed call`,
                                          label2: `no callback`,
                                          label3: `job gone`,
                                          layoutId: `iGCddYHfl`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-r7uw7f`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `One missed job a week`,
                                          }),
                                        }),
                                        className: `framer-1h6dddx`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Look at last month’s call log. Most owners find at least one call, form, or message that never got an answer — and a job that quietly went somewhere else.`,
                                          }),
                                        }),
                                        className: `framer-ietre8`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1322xia`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `The leak × 1`,
                                            }),
                                          }),
                                          className: `framer-nusdzq`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1jjftkk`,
                                "data-border": !0,
                                "data-framer-name": `Card / Traced`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-15tidrf`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-xpnfqq-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `tEgS2Xn97`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `trace`,
                                          height: `100%`,
                                          id: `tEgS2Xn97`,
                                          label1: `your price`,
                                          label2: `your job`,
                                          label3: `your number`,
                                          layoutId: `tEgS2Xn97`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-bhzc2s`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Times your average job`,
                                          }),
                                        }),
                                        className: `framer-8a2vnu`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Whatever a typical job is worth to you — a repair, a cleanout, a roof. Use your number, not a national average. This is your math, not mine.`,
                                          }),
                                        }),
                                        className: `framer-pjfpj9`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-2wr9i0`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `× your average job`,
                                            }),
                                          }),
                                          className: `framer-j3l05a`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-y0rmk0`,
                                "data-border": !0,
                                "data-framer-name": `Card / Limits`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1u8h5ic`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-npju4m-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `tE4VMRfeQ`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `cage`,
                                          height: `100%`,
                                          id: `tE4VMRfeQ`,
                                          label1: `every week`,
                                          label2: `every month`,
                                          label3: `all year`,
                                          layoutId: `tE4VMRfeQ`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1f4t63g`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Every month, quietly`,
                                          }),
                                        }),
                                        className: `framer-keugxp`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Multiply by four. That’s the leak’s monthly rent. The free look finds where it starts, before you spend a dollar on fixing it.`,
                                          }),
                                        }),
                                        className: `framer-1wqytf0`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1hcamyr`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `= the monthly leak`,
                                            }),
                                          }),
                                          className: `framer-1j4gjm0`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-11gly7u`,
                      "data-border": !0,
                      "data-framer-name": `Statement`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-e4atkv`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-5ldgyy`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-b5ipm-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `KvnKoK_Jl`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `KvnKoK_Jl`,
                                  label: `The point`,
                                  layoutId: `KvnKoK_Jl`,
                                  number: 5,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-qftjmv`,
                            "data-framer-name": `Statement Row`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-14amyhj`,
                                "data-framer-name": `Aside`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1r3guz-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `bsgnn1_os`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `bsgnn1_os`,
                                      label: `Why Clockout`,
                                      layoutId: `bsgnn1_os`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-nrm7ge`,
                                "data-framer-name": `Statement Body`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-hpx34-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `MHH8Jx2hv`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(X, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `MHH8Jx2hv`,
                                      layoutId: `MHH8Jx2hv`,
                                      maxCh: 0,
                                      muted: ``,
                                      reveal: `words`,
                                      size: `statement`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `p`,
                                      text: `You don’t need another app to manage. You need fewer jobs slipping away, fewer details to chase, and less work waiting when you get home. Fix the process. Then let the right parts run without you.`,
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
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-sjq2cw`,
                      "data-border": !0,
                      "data-framer-name": `Metrics`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-fki6h`,
                        "data-border": !0,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1hjgnab`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-visj5k-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `nt1BQcllf`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `nt1BQcllf`,
                                  label: `Measurement`,
                                  layoutId: `nt1BQcllf`,
                                  number: 6,
                                  style: { width: `100%` },
                                  surface: `night`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-ywdmtj`,
                            "data-framer-name": `Metrics Row`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-2plj45`,
                                "data-framer-name": `Metrics Copy`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-1t44uc6-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `tlAV59m_h`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(Y, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `tlAV59m_h`,
                                        label: `No vanity metrics`,
                                        layoutId: `tlAV59m_h`,
                                        surface: `night`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-ymczly-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `xA5xmgrU0`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `xA5xmgrU0`,
                                        layoutId: `xA5xmgrU0`,
                                        maxCh: 0,
                                        muted: `Not just what got installed.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `night`,
                                        tag: `h2`,
                                        text: `Know what improved.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1l8z5lo`,
                                    "data-border": !0,
                                    "data-framer-name": `Stats`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1101gry`,
                                        "data-border": !0,
                                        "data-framer-name": `Stat / Runs`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-j7y9k6-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `RwHdmlIuU`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `RwHdmlIuU`,
                                                layoutId: `RwHdmlIuU`,
                                                prefix: ``,
                                                size: `stat`,
                                                suffix: ``,
                                                surface: `night`,
                                                text: `1`,
                                                to: 1,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1y19f9o`,
                                                "data-styles-preset": `D4eex91Wk`,
                                                dir: `auto`,
                                                children: `Start with one bottleneck, not ten`,
                                              }),
                                            }),
                                            className: `framer-1dltjzd`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-c4r8av`,
                                        "data-border": !0,
                                        "data-framer-name": `Stat / Uptime`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-y5hhe7-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `PZAcRmXy5`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `PZAcRmXy5`,
                                                layoutId: `PZAcRmXy5`,
                                                prefix: ``,
                                                size: `stat`,
                                                suffix: ``,
                                                surface: `night`,
                                                text: `3`,
                                                to: 3,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1y19f9o`,
                                                "data-styles-preset": `D4eex91Wk`,
                                                dir: `auto`,
                                                children: `Audit. Simplify. Then automate.`,
                                              }),
                                            }),
                                            className: `framer-12eowix`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1sdhtt4`,
                                        "data-border": !0,
                                        "data-framer-name": `Stat / Latency`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-okgzya-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `T2HI0icEN`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `T2HI0icEN`,
                                                layoutId: `T2HI0icEN`,
                                                prefix: ``,
                                                size: `stat`,
                                                suffix: `%`,
                                                surface: `night`,
                                                text: `100%`,
                                                to: 100,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-1y19f9o`,
                                                "data-styles-preset": `D4eex91Wk`,
                                                dir: `auto`,
                                                children: `Documentation and training included`,
                                              }),
                                            }),
                                            className: `framer-vez6k8`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1d7v37m`,
                                "data-framer-name": `Chart`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1e1gzwh-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `qQDi6cnvz`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(It, {
                                      ariaLabel: `Isometric bar chart of busywork shrinking across twelve steps`,
                                      captionLeft: `Illustration: less manual work`,
                                      captionRight: `Not customer results`,
                                      data: [
                                        { id: `FEZE5sJsw`, month: `O`, value: 2.1 },
                                        { id: `ROyBIlJH4`, month: `N`, value: 1.92 },
                                        { id: `qESoRS9LQ`, month: `D`, value: 1.75 },
                                        { id: `I_tCsiK31`, month: `J`, value: 1.61 },
                                        { id: `zu11MLXji`, month: `F`, value: 1.48 },
                                        { id: `IyQouy3c0`, month: `M`, value: 1.36 },
                                        { id: `I80d2NjRJ`, month: `A`, value: 1.23 },
                                        { id: `SHfZoit6B`, month: `M`, value: 1.15 },
                                        { id: `v7rtRfzie`, month: `J`, value: 1.04 },
                                        { id: `J0pG8HaT3`, month: `A`, value: 0.98 },
                                        { id: `bptNi7Tqr`, month: `S`, value: 0.905 },
                                        { id: `LpglZH61p`, month: `O`, value: 0.82 },
                                      ],
                                      height: `100%`,
                                      id: `qQDi6cnvz`,
                                      layoutId: `qQDi6cnvz`,
                                      showValues: `1, 7`,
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
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-5gk418`,
                      "data-border": !0,
                      "data-framer-name": `Blueprints`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-y0x9t0`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1evan3w`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-ro7v8j-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `xGGLiBLqR`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `xGGLiBLqR`,
                                  label: `Services`,
                                  layoutId: `xGGLiBLqR`,
                                  number: 7,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-18iylxe`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1xydwab`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-wzzuy3-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `QSrpaFDoU`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `QSrpaFDoU`,
                                      label: `Services`,
                                      layoutId: `QSrpaFDoU`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1jdod5k`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-qe4ipg-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `mVNRCQFct`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(X, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `mVNRCQFct`,
                                      layoutId: `mVNRCQFct`,
                                      maxCh: 0,
                                      muted: `Start with that fix.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Where’s work getting stuck?`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1xqy7hx`,
                            "data-framer-name": `Blueprints [cards]`,
                            children: [
                              /*#__PURE__*/ d(k, {
                                href: { webPageId: `DePNhOh3o` },
                                motionChild: !0,
                                nodeId: `uCNz64cBi`,
                                openInNewTab: !1,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ u(g.a, {
                                  className: `framer-1vbm3tc framer-lux5qc`,
                                  "data-border": !0,
                                  "data-framer-name": `Blueprint / Invoices`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1slxnlr`,
                                      "data-framer-name": `Slab`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-u4wdmd-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `O7jlwARj1`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(Z, {
                                            featured: !1,
                                            height: `100%`,
                                            id: `O7jlwARj1`,
                                            layoutId: `O7jlwARj1`,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1bho2ya`,
                                      "data-border": !0,
                                      "data-framer-name": `Art`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-17947u0-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `AkbCm_KEo`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(q, {
                                            background: !0,
                                            height: `100%`,
                                            id: `AkbCm_KEo`,
                                            layoutId: `AkbCm_KEo`,
                                            lift: 8,
                                            maxSize: 0,
                                            ratio: `1:1`,
                                            scale: 82,
                                            seed: 11,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-1nx5w35`,
                                      "data-framer-name": `Card Body`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Websites`,
                                            }),
                                          }),
                                          className: `framer-2k19mo`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `Help local customers choose you`,
                                            }),
                                          }),
                                          className: `framer-44fxst`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-dihc2x`,
                                          "data-framer-name": `Card Foot`,
                                          children: [
                                            /*#__PURE__*/ d(N, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(a, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-191z4x6`,
                                                  "data-styles-preset": `M6U_K5mci`,
                                                  dir: `auto`,
                                                  children: `Built for your business`,
                                                }),
                                              }),
                                              className: `framer-1e7cahj`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ d(j, {
                                              children: /*#__PURE__*/ d(O, {
                                                className: `framer-1vb7umz-container`,
                                                "data-code-component-plugin-id": `mcp001`,
                                                isAuthoredByUser: !0,
                                                nodeId: `leMVh7sha`,
                                                scopeId: `augiA20Il`,
                                                children: /*#__PURE__*/ d(K, {
                                                  height: `100%`,
                                                  id: `leMVh7sha`,
                                                  layoutId: `leMVh7sha`,
                                                  size: 10,
                                                  tone: `muted`,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              /*#__PURE__*/ d(k, {
                                href: { webPageId: `DePNhOh3o` },
                                motionChild: !0,
                                nodeId: `C384AEOGL`,
                                openInNewTab: !1,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ u(g.a, {
                                  className: `framer-zjovjw framer-lux5qc`,
                                  "data-border": !0,
                                  "data-framer-name": `Blueprint / Tickets`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-xv6is5`,
                                      "data-framer-name": `Slab`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-c46mjo-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `oodgw0ISI`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(Z, {
                                            featured: !1,
                                            height: `100%`,
                                            id: `oodgw0ISI`,
                                            layoutId: `oodgw0ISI`,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-p9nnke`,
                                      "data-border": !0,
                                      "data-framer-name": `Art`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-1g4c7wt-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `vUO9Rc1Af`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(q, {
                                            background: !0,
                                            height: `100%`,
                                            id: `vUO9Rc1Af`,
                                            layoutId: `vUO9Rc1Af`,
                                            lift: 8,
                                            maxSize: 0,
                                            ratio: `1:1`,
                                            scale: 82,
                                            seed: 27,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-2u8x6a`,
                                      "data-framer-name": `Card Body`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Inquiries`,
                                            }),
                                          }),
                                          className: `framer-1gtqugj`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `Keep new inquiries from going cold`,
                                            }),
                                          }),
                                          className: `framer-13ysk6p`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-1s30epa`,
                                          "data-framer-name": `Card Foot`,
                                          children: [
                                            /*#__PURE__*/ d(N, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(a, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-191z4x6`,
                                                  "data-styles-preset": `M6U_K5mci`,
                                                  dir: `auto`,
                                                  children: `No lead left waiting`,
                                                }),
                                              }),
                                              className: `framer-11vg9r6`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ d(j, {
                                              children: /*#__PURE__*/ d(O, {
                                                className: `framer-1yzrol9-container`,
                                                "data-code-component-plugin-id": `mcp001`,
                                                isAuthoredByUser: !0,
                                                nodeId: `PQZkfp9ks`,
                                                scopeId: `augiA20Il`,
                                                children: /*#__PURE__*/ d(K, {
                                                  height: `100%`,
                                                  id: `PQZkfp9ks`,
                                                  layoutId: `PQZkfp9ks`,
                                                  size: 10,
                                                  tone: `muted`,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              /*#__PURE__*/ d(k, {
                                href: { webPageId: `DePNhOh3o` },
                                motionChild: !0,
                                nodeId: `yfDrsHyoY`,
                                openInNewTab: !1,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ u(g.a, {
                                  className: `framer-1hg66o1 framer-lux5qc`,
                                  "data-border": !0,
                                  "data-framer-name": `Blueprint / Vendors`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-ohg135`,
                                      "data-framer-name": `Slab`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-1w6rb3d-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `QADgkw6hc`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(Z, {
                                            featured: !1,
                                            height: `100%`,
                                            id: `QADgkw6hc`,
                                            layoutId: `QADgkw6hc`,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1lf5uo8`,
                                      "data-border": !0,
                                      "data-framer-name": `Art`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-1e42pgl-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `xQx6ENL8I`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(q, {
                                            background: !0,
                                            height: `100%`,
                                            id: `xQx6ENL8I`,
                                            layoutId: `xQx6ENL8I`,
                                            lift: 8,
                                            maxSize: 0,
                                            ratio: `1:1`,
                                            scale: 82,
                                            seed: 43,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-12115bj`,
                                      "data-framer-name": `Card Body`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Scheduling`,
                                            }),
                                          }),
                                          className: `framer-mwpdbj`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `Book the job without the back-and-forth`,
                                            }),
                                          }),
                                          className: `framer-wiq32m`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-2szrz7`,
                                          "data-framer-name": `Card Foot`,
                                          children: [
                                            /*#__PURE__*/ d(N, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(a, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-191z4x6`,
                                                  "data-styles-preset": `M6U_K5mci`,
                                                  dir: `auto`,
                                                  children: `Less phone tag`,
                                                }),
                                              }),
                                              className: `framer-1odwp4j`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ d(j, {
                                              children: /*#__PURE__*/ d(O, {
                                                className: `framer-1vgzy94-container`,
                                                "data-code-component-plugin-id": `mcp001`,
                                                isAuthoredByUser: !0,
                                                nodeId: `QkcGSIoJM`,
                                                scopeId: `augiA20Il`,
                                                children: /*#__PURE__*/ d(K, {
                                                  height: `100%`,
                                                  id: `QkcGSIoJM`,
                                                  layoutId: `QkcGSIoJM`,
                                                  size: 10,
                                                  tone: `muted`,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                              /*#__PURE__*/ d(k, {
                                href: { webPageId: `DePNhOh3o` },
                                motionChild: !0,
                                nodeId: `W9Ct2rjwn`,
                                openInNewTab: !1,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ u(g.a, {
                                  className: `framer-jdsr7y framer-lux5qc`,
                                  "data-border": !0,
                                  "data-framer-name": `Blueprint / Churn`,
                                  children: [
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1v5jla0`,
                                      "data-framer-name": `Slab`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-191iuau-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `Na91xx8ch`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(Z, {
                                            featured: !1,
                                            height: `100%`,
                                            id: `Na91xx8ch`,
                                            layoutId: `Na91xx8ch`,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-6a6p1v`,
                                      "data-border": !0,
                                      "data-framer-name": `Art`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-1210x2x-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `kEBvHFFxn`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(q, {
                                            background: !0,
                                            height: `100%`,
                                            id: `kEBvHFFxn`,
                                            layoutId: `kEBvHFFxn`,
                                            lift: 8,
                                            maxSize: 0,
                                            ratio: `1:1`,
                                            scale: 82,
                                            seed: 68,
                                            style: { width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-dlwlp`,
                                      "data-framer-name": `Card Body`,
                                      children: [
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Workflows`,
                                            }),
                                          }),
                                          className: `framer-1wu8jna`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `Stop copying between your tools`,
                                            }),
                                          }),
                                          className: `framer-11j9u6m`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-y3vczg`,
                                          "data-framer-name": `Card Foot`,
                                          children: [
                                            /*#__PURE__*/ d(N, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(a, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-191z4x6`,
                                                  "data-styles-preset": `M6U_K5mci`,
                                                  dir: `auto`,
                                                  children: `Enter it once`,
                                                }),
                                              }),
                                              className: `framer-1keq39g`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ d(j, {
                                              children: /*#__PURE__*/ d(O, {
                                                className: `framer-2ppfot-container`,
                                                "data-code-component-plugin-id": `mcp001`,
                                                isAuthoredByUser: !0,
                                                nodeId: `ZvFsAELGh`,
                                                scopeId: `augiA20Il`,
                                                children: /*#__PURE__*/ d(K, {
                                                  height: `100%`,
                                                  id: `ZvFsAELGh`,
                                                  layoutId: `ZvFsAELGh`,
                                                  size: 10,
                                                  tone: `muted`,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-swr3sg`,
                      "data-border": !0,
                      "data-framer-name": `Customers`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1fpgfmj`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-12bsjec`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-9fxvrp-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `raVPZ1ssm`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `raVPZ1ssm`,
                                  label: `Founder`,
                                  layoutId: `raVPZ1ssm`,
                                  number: 8,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-brkjrd`,
                            "data-framer-name": `Quote Row`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-13zrrxi`,
                                "data-framer-name": `Aside`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-f0pd9i-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `WdCdrJFWy`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `WdCdrJFWy`,
                                      label: `Why Clockout exists`,
                                      layoutId: `WdCdrJFWy`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-ychk6c`,
                                "data-framer-name": `Quote Body`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-5u32c1`,
                                    "data-framer-name": `Quote [reveal]`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-8sjtco-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `vBRWDM3BS`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(X, {
                                          align: `left`,
                                          delay: 0,
                                          height: `100%`,
                                          id: `vBRWDM3BS`,
                                          layoutId: `vBRWDM3BS`,
                                          maxCh: 0,
                                          muted: ``,
                                          reveal: `none`,
                                          size: `quote`,
                                          style: { width: `100%` },
                                          surface: `light`,
                                          tag: `blockquote`,
                                          text: `“I started Clockout because the businesses around here do not lose work on quality. They lose it in the gaps — the missed call, the late quote, the job only one person knows about. Those gaps are fixable.”`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-13q4u20`,
                                    "data-framer-name": `Author`,
                                    children: [
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-7gdr3m`,
                                        "data-border": !0,
                                        "data-framer-name": `Avatar`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-9upbe2`,
                                              "data-styles-preset": `rfpt0NIX_`,
                                              dir: `auto`,
                                              children: `DS`,
                                            }),
                                          }),
                                          className: `framer-1xfw3ta`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-il2mou`,
                                        "data-framer-name": `Author Text`,
                                        children: [
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-3xj0m6`,
                                                "data-styles-preset": `wlcrRFIeU`,
                                                dir: `auto`,
                                                children: `Donovin Sims`,
                                              }),
                                            }),
                                            className: `framer-1oer8ak`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Founder, Clockout · Roscoe, Illinois`,
                                              }),
                                            }),
                                            className: `framer-lcz5fn`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-vx266b`,
                                    "data-border": !0,
                                    "data-framer-name": `Results [cards]`,
                                    children: [
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-p6c9xb`,
                                        "data-framer-name": `Result / Close`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-1y5zhek-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `JMhKKWkVf`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `JMhKKWkVf`,
                                                layoutId: `JMhKKWkVf`,
                                                prefix: ``,
                                                size: `result`,
                                                suffix: ``,
                                                surface: `light`,
                                                text: `1`,
                                                to: 1,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `One builder, from first call to handoff`,
                                              }),
                                            }),
                                            className: `framer-16i9h7m`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-13vgl1q`,
                                        "data-border": !0,
                                        "data-framer-name": `Result / Cron`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-1afb1dx-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `iET1NznOd`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `iET1NznOd`,
                                                layoutId: `iET1NznOd`,
                                                prefix: ``,
                                                size: `result`,
                                                suffix: ``,
                                                surface: `light`,
                                                text: `815`,
                                                to: 815,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Local to Roscoe and the Stateline`,
                                              }),
                                            }),
                                            className: `framer-tcovjs`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-2p1gqa`,
                                        "data-border": !0,
                                        "data-framer-name": `Result / Approvals`,
                                        children: [
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-9gqn1n-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `gpZug7VUu`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(J, {
                                                comma: !1,
                                                decimals: 0,
                                                height: `100%`,
                                                id: `gpZug7VUu`,
                                                layoutId: `gpZug7VUu`,
                                                prefix: ``,
                                                size: `result`,
                                                suffix: ``,
                                                surface: `light`,
                                                text: `3`,
                                                to: 3,
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                          /*#__PURE__*/ d(N, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(a, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Audit. Optimize. Automate.`,
                                              }),
                                            }),
                                            className: `framer-uabpwv`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1rai8ou`,
                      "data-border": !0,
                      "data-framer-name": `Fit`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1bcwmno`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-2wvz4h`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-m3xqlm-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `xtUw9rcxr`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `xtUw9rcxr`,
                                  label: `Fit`,
                                  layoutId: `xtUw9rcxr`,
                                  number: 9,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-hshff1`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1hqh7ph`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-uqoia8-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `nOrepPoPE`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `nOrepPoPE`,
                                      label: `Fit`,
                                      layoutId: `nOrepPoPE`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1i20xyp`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-1ypf9g2-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `fXvlXY6_8`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `fXvlXY6_8`,
                                        layoutId: `fXvlXY6_8`,
                                        maxCh: 0,
                                        muted: `And who it isn't.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Who this is for.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(N, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ d(a, {
                                      children: /*#__PURE__*/ d(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `Clockout is one person, on purpose. That makes fit matter more, not less — for both of us.`,
                                      }),
                                    }),
                                    className: `framer-1h0loax`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1wltxr1`,
                            "data-border": !0,
                            "data-framer-name": `Features [cards]`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1x1dra`,
                                "data-border": !0,
                                "data-framer-name": `Card / Versioned`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-uqlr5m`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-pow9it-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `tkGtfv0fY`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `versions`,
                                          height: `100%`,
                                          id: `tkGtfv0fY`,
                                          label1: `owner-led`,
                                          label2: `service business`,
                                          label3: `stateline`,
                                          layoutId: `tkGtfv0fY`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-hj2w5h`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `A good fit if…`,
                                          }),
                                        }),
                                        className: `framer-1mwqs5r`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You run the business and do the work. Calls, quotes, and details slip because everything runs through you. You’d rather fix the process than hire an office manager.`,
                                          }),
                                        }),
                                        className: `framer-mbe48g`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1l1xjlp`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Sound familiar?`,
                                            }),
                                          }),
                                          className: `framer-ft3mkw`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-2u36bu`,
                                "data-border": !0,
                                "data-framer-name": `Card / Traced`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1j2nnzt`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-2auwtn-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `BwXzfrY4E`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `trace`,
                                          height: `100%`,
                                          id: `BwXzfrY4E`,
                                          label1: `ads`,
                                          label2: `agency`,
                                          label3: `committee`,
                                          layoutId: `BwXzfrY4E`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-ahntcr`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Not a fit if…`,
                                          }),
                                        }),
                                        className: `framer-oqcmz0`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You want ads, a social media manager, or a big software migration with a committee. That’s not what this is — and I’ll tell you that on the call, not after.`,
                                          }),
                                        }),
                                        className: `framer-ol8m0c`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-p5ujjy`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `I’ll tell you on the call too`,
                                            }),
                                          }),
                                          className: `framer-1k5qm2c`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1k7l7rd`,
                                "data-border": !0,
                                "data-framer-name": `Card / Limits`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-dj4zx2`,
                                    "data-border": !0,
                                    "data-framer-name": `Art`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-iu7jn9-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `ZKkNVp4Tl`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Q, {
                                          art: `cage`,
                                          height: `100%`,
                                          id: `ZKkNVp4Tl`,
                                          label1: `one hour`,
                                          label2: `written list`,
                                          label3: `no pitch`,
                                          layoutId: `ZKkNVp4Tl`,
                                          style: { width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-9spwvg`,
                                    "data-framer-name": `Card Body`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`h3`, {
                                            className: `framer-styles-preset-wbw1g8`,
                                            "data-styles-preset": `d_Tik348W`,
                                            dir: `auto`,
                                            children: `Not sure?`,
                                          }),
                                        }),
                                        className: `framer-1sjb15v`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `That’s what the free look is for. We walk your work for about an hour, you get the bottleneck list in writing, and we both find out if there’s a fit. No pitch either way.`,
                                          }),
                                        }),
                                        className: `framer-cv419h`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-29d54r`,
                                        "data-framer-name": `Card Meta`,
                                        children: /*#__PURE__*/ d(N, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(a, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Free. About an hour.`,
                                            }),
                                          }),
                                          className: `framer-1ynglof`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-30nsyt`,
                      "data-border": !0,
                      "data-framer-name": `Pricing`,
                      id: de,
                      layout: M,
                      ref: fe,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1qg4kba`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-ilnbtu`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-19ozhel-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `QkuEPOGqa`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `QkuEPOGqa`,
                                  label: `Working together`,
                                  layoutId: `QkuEPOGqa`,
                                  number: 10,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1vo1tqt`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-j4pbi`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1kromzd-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `q8wQ1nHNK`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Y, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `q8wQ1nHNK`,
                                      label: `Working together`,
                                      layoutId: `q8wQ1nHNK`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-36kr2a`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1f55ve-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `PFKFzqHXj`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(X, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `PFKFzqHXj`,
                                      layoutId: `PFKFzqHXj`,
                                      maxCh: 0,
                                      muted: `Approve the fix before you pay.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Find the problem for free.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1vckjwa`,
                            "data-framer-name": `Plans [cards]`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-15bwhcu`,
                                "data-border": !0,
                                "data-framer-name": `Plan / Starter`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1lin9gg`,
                                    "data-framer-name": `Slab`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-3hv79v-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `mVCfFNRqm`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Z, {
                                          featured: !1,
                                          height: `100%`,
                                          id: `mVCfFNRqm`,
                                          layoutId: `mVCfFNRqm`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1d89gbg`,
                                    "data-framer-name": `Plan Head`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-dytxiv`,
                                          "data-styles-preset": `nWorYW6j4`,
                                          dir: `auto`,
                                          children: `Free look`,
                                        }),
                                      }),
                                      className: `framer-10nmiwi`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-14vmb6u`,
                                    "data-framer-name": `Price`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-pwepij`,
                                            "data-styles-preset": `gxwEpZXPF`,
                                            dir: `auto`,
                                            children: `$0`,
                                          }),
                                        }),
                                        className: `framer-1o8bzgo`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `to start`,
                                          }),
                                        }),
                                        className: `framer-cgg5ot`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-8jpyzs`,
                                    "data-framer-name": `Plan Text`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-17mh7rp`,
                                          "data-styles-preset": `n2aszMrrn`,
                                          dir: `auto`,
                                          children: `See what’s getting in the way. You leave with a written bottleneck list, even if we never work together.`,
                                        }),
                                      }),
                                      className: `framer-1cppcuv`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(x, {
                                    links: [
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-7w3svl-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `LphsP3c3U`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(P, {
                                            breakpoint: C,
                                            overrides: {
                                              JfBltfY3F: { link: e[2] },
                                              zmB20lsqt: { link: e[1] },
                                            },
                                            children: /*#__PURE__*/ d(U, {
                                              arrow: !1,
                                              fill: !0,
                                              height: `100%`,
                                              id: `LphsP3c3U`,
                                              label: `Find my bottleneck`,
                                              layoutId: `LphsP3c3U`,
                                              link: e[0],
                                              newTab: !1,
                                              style: { width: `100%` },
                                              submit: !1,
                                              surface: `light`,
                                              variant: $(`secondary`),
                                              visual: !1,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-u1o3nr-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `m2Eg3JTBA`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(tt, {
                                        accent: !1,
                                        bullet: 12,
                                        colGap: 24,
                                        columns: `one`,
                                        height: `100%`,
                                        id: `m2Eg3JTBA`,
                                        items: `Walk through your day together
See where work gets stuck
Get your priorities in writing
Keep the list. No obligation.`,
                                        layoutId: `m2Eg3JTBA`,
                                        rowGap: 12,
                                        rule: `top`,
                                        rulePad: 24,
                                        style: { width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-am6mm4`,
                                "data-border": !0,
                                "data-framer-name": `Plan / Team`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-q9wtby`,
                                    "data-framer-name": `Slab`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-chvkgl-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `e263IMBrr`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Z, {
                                          featured: !0,
                                          height: `100%`,
                                          id: `e263IMBrr`,
                                          layoutId: `e263IMBrr`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-1tt75z2`,
                                    "data-framer-name": `Plan Head`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-dytxiv`,
                                            "data-styles-preset": `nWorYW6j4`,
                                            dir: `auto`,
                                            children: `Diagnosis`,
                                          }),
                                        }),
                                        className: `framer-1nqgcbj`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-1ktq1r5`,
                                            "data-styles-preset": `VUk5IiTSi`,
                                            dir: `auto`,
                                            children: `Only if you need it`,
                                          }),
                                        }),
                                        className: `framer-1k4o9cu`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-xbqrwa`,
                                    "data-framer-name": `Price`,
                                    children: [
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-pwepij`,
                                            "data-styles-preset": `gxwEpZXPF`,
                                            dir: `auto`,
                                            children: `Flat`,
                                          }),
                                        }),
                                        className: `framer-19gzsj9`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(N, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(a, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `price agreed upfront`,
                                          }),
                                        }),
                                        className: `framer-ott1d8`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-pfzbtz`,
                                    "data-framer-name": `Plan Text`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-17mh7rp`,
                                          "data-styles-preset": `n2aszMrrn`,
                                          dir: `auto`,
                                          children: `Know exactly what needs fixing, why it matters, and what the build will involve before you commit.`,
                                        }),
                                      }),
                                      className: `framer-1535qjz`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(x, {
                                    links: [
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-g7obti-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `OTWyaGx52`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(P, {
                                            breakpoint: C,
                                            overrides: {
                                              JfBltfY3F: { link: e[2] },
                                              zmB20lsqt: { link: e[1] },
                                            },
                                            children: /*#__PURE__*/ d(U, {
                                              arrow: !0,
                                              fill: !0,
                                              height: `100%`,
                                              id: `OTWyaGx52`,
                                              label: `Plan my fix`,
                                              layoutId: `OTWyaGx52`,
                                              link: e[0],
                                              newTab: !1,
                                              style: { width: `100%` },
                                              submit: !1,
                                              surface: `light`,
                                              variant: $(`primary`),
                                              visual: !1,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-ns75eo-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `kfwWxFd15`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(tt, {
                                        accent: !0,
                                        bullet: 12,
                                        colGap: 24,
                                        columns: `one`,
                                        height: `100%`,
                                        id: `kfwWxFd15`,
                                        items: `See the process, step by step
Know which fix comes first
Approve the scope and price
Agree how we’ll test the result`,
                                        layoutId: `kfwWxFd15`,
                                        rowGap: 12,
                                        rule: `top`,
                                        rulePad: 24,
                                        style: { width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1bynkc3`,
                                "data-border": !0,
                                "data-framer-name": `Plan / Enterprise`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-w42oxv`,
                                    "data-framer-name": `Slab`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-tc8kgi-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `qGATCF42O`,
                                        scopeId: `augiA20Il`,
                                        children: /*#__PURE__*/ d(Z, {
                                          featured: !1,
                                          height: `100%`,
                                          id: `qGATCF42O`,
                                          layoutId: `qGATCF42O`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1e4f25x`,
                                    "data-framer-name": `Plan Head`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-dytxiv`,
                                          "data-styles-preset": `nWorYW6j4`,
                                          dir: `auto`,
                                          children: `Implementation`,
                                        }),
                                      }),
                                      className: `framer-wf62q9`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-uog87v`,
                                    "data-framer-name": `Price`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-pwepij`,
                                          "data-styles-preset": `gxwEpZXPF`,
                                          dir: `auto`,
                                          children: `Scoped`,
                                        }),
                                      }),
                                      className: `framer-1vose8d`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1invyyj`,
                                    "data-framer-name": `Plan Text`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-17mh7rp`,
                                          "data-styles-preset": `n2aszMrrn`,
                                          dir: `auto`,
                                          children: `Get the agreed fix built and tested. Then get the documentation and training to run it without depending on me.`,
                                        }),
                                      }),
                                      className: `framer-9jste9`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ d(x, {
                                    links: [
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                      {
                                        href: { webPageId: `qEy5QSu8Z` },
                                        implicitPathVariables: void 0,
                                      },
                                    ],
                                    children: (e) =>
                                      /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-1pf4278-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `Fuv5gKcK1`,
                                          scopeId: `augiA20Il`,
                                          children: /*#__PURE__*/ d(P, {
                                            breakpoint: C,
                                            overrides: {
                                              JfBltfY3F: { link: e[2] },
                                              zmB20lsqt: { link: e[1] },
                                            },
                                            children: /*#__PURE__*/ d(U, {
                                              arrow: !1,
                                              fill: !0,
                                              height: `100%`,
                                              id: `Fuv5gKcK1`,
                                              label: `Talk about my project`,
                                              layoutId: `Fuv5gKcK1`,
                                              link: e[0],
                                              newTab: !1,
                                              style: { width: `100%` },
                                              submit: !1,
                                              surface: `light`,
                                              variant: $(`secondary`),
                                              visual: !1,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-1p81bw-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `e99cCuHps`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(tt, {
                                        accent: !1,
                                        bullet: 12,
                                        colGap: 24,
                                        columns: `one`,
                                        height: `100%`,
                                        id: `e99cCuHps`,
                                        items: `Get the agreed fix built
Keep your tools and accounts
Learn to run it with your team
Reach the person who built it`,
                                        layoutId: `e99cCuHps`,
                                        rowGap: 12,
                                        rule: `top`,
                                        rulePad: 24,
                                        style: { width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1x1l8ui`,
                      "data-border": !0,
                      "data-framer-name": `FAQ`,
                      layout: M,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-cyvcy5`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-7fazeh`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-1ctw3kn-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `K2LjZWuYL`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `K2LjZWuYL`,
                                  label: `FAQ`,
                                  layoutId: `K2LjZWuYL`,
                                  number: 11,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1r9srtg`,
                            "data-framer-name": `FAQ Row`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-gzd5bw`,
                                "data-framer-name": `FAQ Intro`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-104x6kj-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `vubqNpHS6`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(Y, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `vubqNpHS6`,
                                        label: `Questions`,
                                        layoutId: `vubqNpHS6`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-19j0plu-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `FFXvJK7uA`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `FFXvJK7uA`,
                                        layoutId: `FFXvJK7uA`,
                                        maxCh: 0,
                                        muted: `your time or money.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Before you hand over`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-s1aevv`,
                                "data-framer-name": `FAQ List`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1lcyd4z-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `bzXY6P9VR`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(We, {
                                      height: `100%`,
                                      id: `bzXY6P9VR`,
                                      items: [
                                        {
                                          a: `We walk through how work moves through your business, from the first inquiry to the finished job. You get a written bottleneck list and what I’d fix first. It’s yours even if you don’t hire me.`,
                                          id: `YOUDDpsPS`,
                                          q: `What do I get from the free look?`,
                                        },
                                        {
                                          a: `No. The free look is free. If there’s a bigger problem worth investigating or fixing, you get the scope and price before deciding on the next step.`,
                                          id: `j4aEHuWfU`,
                                          q: `Am I committing to a paid project?`,
                                        },
                                        {
                                          a: `No. You know your business. I handle the setup, explain it in plain English, and train your team to use it. AI is only part of the fix when it earns its place.`,
                                          id: `bzmVxV1lp`,
                                          q: `Do I need to know anything about AI?`,
                                        },
                                        {
                                          a: `That’s where we start. We scope the changes in small, testable steps around your real operation, then check them together before going live.`,
                                          id: `lNvH82rQv`,
                                          q: `Can you build around the way we work?`,
                                        },
                                        {
                                          a: `The setup lives in your accounts. You get documentation and training, so you can run it, change it, or turn it off. You can also call me when you need help.`,
                                          id: `EuLMZUmF7`,
                                          q: `Will I depend on you to keep it running?`,
                                        },
                                      ],
                                      layoutId: `bzXY6P9VR`,
                                      openFirst: !0,
                                      style: { width: `100%` },
                                      topLine: !0,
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
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-13xph58`,
                      "data-border": !0,
                      "data-framer-name": `CTA`,
                      id: pe,
                      layout: M,
                      ref: L,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-1fsio1o`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-uodpye`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-1eum77j-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `OB4b2aPss`,
                                scopeId: `augiA20Il`,
                                children: /*#__PURE__*/ d(G, {
                                  height: `100%`,
                                  id: `OB4b2aPss`,
                                  label: `Start`,
                                  layoutId: `OB4b2aPss`,
                                  number: 12,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-1n1d0zk`,
                            "data-framer-name": `CTA Row`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-pzkqnr`,
                                "data-framer-name": `CTA Copy`,
                                children: [
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-14mbyot-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `qGKtVFx8v`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(Y, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `qGKtVFx8v`,
                                        label: `Your turn`,
                                        layoutId: `qGKtVFx8v`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-usar4d-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `Ai6_drNRv`,
                                      scopeId: `augiA20Il`,
                                      children: /*#__PURE__*/ d(X, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `Ai6_drNRv`,
                                        layoutId: `Ai6_drNRv`,
                                        maxCh: 0,
                                        muted: `Lose the busywork.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Win the work.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1ywo9dr`,
                                    "data-framer-name": `CTA Lead`,
                                    children: /*#__PURE__*/ d(N, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ d(a, {
                                        children: /*#__PURE__*/ d(`p`, {
                                          className: `framer-styles-preset-kfwrcf`,
                                          "data-styles-preset": `KVzea2KJ1`,
                                          dir: `auto`,
                                          children: `Tell me where work gets stuck. I’ll take a free look and give you a written list of what I’d fix first. Keep it. Hire me only if the next step makes sense.`,
                                        }),
                                      }),
                                      className: `framer-p5nf0j`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-gn6jj1`,
                                    "data-framer-name": `Buttons`,
                                    children: [
                                      /*#__PURE__*/ d(x, {
                                        links: [
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `qEy5QSu8Z` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-a5tcvq-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `zRXgwa9Zq`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(P, {
                                                breakpoint: C,
                                                overrides: {
                                                  JfBltfY3F: {
                                                    fill: !0,
                                                    link: e[2],
                                                    style: { width: `100%` },
                                                  },
                                                  zmB20lsqt: { link: e[1] },
                                                },
                                                children: /*#__PURE__*/ d(U, {
                                                  arrow: !0,
                                                  fill: !1,
                                                  height: `100%`,
                                                  id: `zRXgwa9Zq`,
                                                  label: `Find my bottleneck`,
                                                  layoutId: `zRXgwa9Zq`,
                                                  link: e[0],
                                                  newTab: !1,
                                                  submit: !1,
                                                  surface: `light`,
                                                  variant: $(`primary`),
                                                  visual: !1,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ d(x, {
                                        links: [
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                          {
                                            href: { webPageId: `DePNhOh3o` },
                                            implicitPathVariables: void 0,
                                          },
                                        ],
                                        children: (e) =>
                                          /*#__PURE__*/ d(j, {
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-kb4pyr-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `HemetgzP7`,
                                              scopeId: `augiA20Il`,
                                              children: /*#__PURE__*/ d(P, {
                                                breakpoint: C,
                                                overrides: {
                                                  JfBltfY3F: {
                                                    fill: !0,
                                                    link: e[2],
                                                    style: { width: `100%` },
                                                  },
                                                  zmB20lsqt: { link: e[1] },
                                                },
                                                children: /*#__PURE__*/ d(U, {
                                                  arrow: !1,
                                                  fill: !1,
                                                  height: `100%`,
                                                  id: `HemetgzP7`,
                                                  label: `See the process`,
                                                  layoutId: `HemetgzP7`,
                                                  link: e[0],
                                                  newTab: !1,
                                                  submit: !1,
                                                  surface: `light`,
                                                  variant: $(`secondary`),
                                                  visual: !1,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-jyqr66`,
                                "data-framer-name": `Builder`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-971s3g-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `HTR8aGSz4`,
                                    scopeId: `augiA20Il`,
                                    children: /*#__PURE__*/ d(Ct, {
                                      ariaLabel: `Interactive isometric grid. Click a tile to stack a tile.`,
                                      clearLabel: `Clear grid`,
                                      countLabel: `Tiles stacked`,
                                      height: `100%`,
                                      id: `HTR8aGSz4`,
                                      layoutId: `HTR8aGSz4`,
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
                  ],
                }),
                /*#__PURE__*/ d(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Sn = [
        `.framer-RPoZi.framer-lux5qc, .framer-RPoZi .framer-lux5qc { display: block; }`,
        `.framer-RPoZi.framer-72rtr7 { align-content: center; align-items: center; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1280px; }`,
        `.framer-RPoZi .framer-19idhvw { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-RPoZi .framer-c1ns9x { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1kbld8u { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 86vh; justify-content: flex-start; max-height: 768px; min-height: 640px; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1lqqh7b { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; left: 43px; max-width: 640px; padding: 0px; position: absolute; top: 46%; transform: translateY(-50%); width: 42%; z-index: 2; }`,
        `.framer-RPoZi .framer-1l9791f, .framer-RPoZi .framer-il2mou { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-RPoZi .framer-150ixol-container, .framer-RPoZi .framer-vb9pba-container, .framer-RPoZi .framer-1uid892-container, .framer-RPoZi .framer-imuiln-container, .framer-RPoZi .framer-1qv06ru-container, .framer-RPoZi .framer-76vcdi-container, .framer-RPoZi .framer-1r3guz-container, .framer-RPoZi .framer-1t44uc6-container, .framer-RPoZi .framer-j7y9k6-container, .framer-RPoZi .framer-y5hhe7-container, .framer-RPoZi .framer-okgzya-container, .framer-RPoZi .framer-wzzuy3-container, .framer-RPoZi .framer-1vb7umz-container, .framer-RPoZi .framer-1yzrol9-container, .framer-RPoZi .framer-1vgzy94-container, .framer-RPoZi .framer-2ppfot-container, .framer-RPoZi .framer-f0pd9i-container, .framer-RPoZi .framer-1y5zhek-container, .framer-RPoZi .framer-1afb1dx-container, .framer-RPoZi .framer-9gqn1n-container, .framer-RPoZi .framer-uqoia8-container, .framer-RPoZi .framer-1kromzd-container, .framer-RPoZi .framer-104x6kj-container, .framer-RPoZi .framer-14mbyot-container, .framer-RPoZi .framer-a5tcvq-container, .framer-RPoZi .framer-kb4pyr-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-RPoZi .framer-4jkhel-container, .framer-RPoZi .framer-19m8c59-container, .framer-RPoZi .framer-1j7aedu-container, .framer-RPoZi .framer-14y4ewa-container, .framer-RPoZi .framer-1qelh7z-container, .framer-RPoZi .framer-rcxfhy-container, .framer-RPoZi .framer-3qkyk8-container, .framer-RPoZi .framer-1mgboq6-container, .framer-RPoZi .framer-13gv6hn-container, .framer-RPoZi .framer-1pt1lms-container, .framer-RPoZi .framer-16si8ua-container, .framer-RPoZi .framer-1siy6f-container, .framer-RPoZi .framer-aagt32-container, .framer-RPoZi .framer-lgg4gz-container, .framer-RPoZi .framer-1nlsehx-container, .framer-RPoZi .framer-hfuxi-container, .framer-RPoZi .framer-ud9izy-container, .framer-RPoZi .framer-xpnfqq-container, .framer-RPoZi .framer-npju4m-container, .framer-RPoZi .framer-b5ipm-container, .framer-RPoZi .framer-hpx34-container, .framer-RPoZi .framer-visj5k-container, .framer-RPoZi .framer-ymczly-container, .framer-RPoZi .framer-1e1gzwh-container, .framer-RPoZi .framer-ro7v8j-container, .framer-RPoZi .framer-qe4ipg-container, .framer-RPoZi .framer-17947u0-container, .framer-RPoZi .framer-1g4c7wt-container, .framer-RPoZi .framer-1e42pgl-container, .framer-RPoZi .framer-1210x2x-container, .framer-RPoZi .framer-9fxvrp-container, .framer-RPoZi .framer-8sjtco-container, .framer-RPoZi .framer-m3xqlm-container, .framer-RPoZi .framer-1ypf9g2-container, .framer-RPoZi .framer-pow9it-container, .framer-RPoZi .framer-2auwtn-container, .framer-RPoZi .framer-iu7jn9-container, .framer-RPoZi .framer-19ozhel-container, .framer-RPoZi .framer-1f55ve-container, .framer-RPoZi .framer-7w3svl-container, .framer-RPoZi .framer-u1o3nr-container, .framer-RPoZi .framer-g7obti-container, .framer-RPoZi .framer-ns75eo-container, .framer-RPoZi .framer-1pf4278-container, .framer-RPoZi .framer-1p81bw-container, .framer-RPoZi .framer-1ctw3kn-container, .framer-RPoZi .framer-19j0plu-container, .framer-RPoZi .framer-1lcyd4z-container, .framer-RPoZi .framer-1eum77j-container, .framer-RPoZi .framer-usar4d-container, .framer-RPoZi .framer-971s3g-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-ap0290, .framer-RPoZi .framer-iiebrl, .framer-RPoZi .framer-zx0l59, .framer-RPoZi .framer-1h0loax, .framer-RPoZi .framer-p5nf0j { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-RPoZi .framer-18eerih, .framer-RPoZi .framer-gn6jj1 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1l6u4k4 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: center; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; }`,
        `.framer-RPoZi .framer-1p4gqez-container, .framer-RPoZi .framer-u4wdmd-container, .framer-RPoZi .framer-c46mjo-container, .framer-RPoZi .framer-1w6rb3d-container, .framer-RPoZi .framer-191iuau-container, .framer-RPoZi .framer-3hv79v-container, .framer-RPoZi .framer-chvkgl-container, .framer-RPoZi .framer-tc8kgi-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-hpj3bg { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; left: 0px; min-height: 52px; padding: 0px 43px 0px 43px; position: absolute; right: 0px; z-index: 2; }`,
        `.framer-RPoZi .framer-2l3vz0, .framer-RPoZi .framer-1fp2xsu, .framer-RPoZi .framer-inj5ei, .framer-RPoZi .framer-173prbe, .framer-RPoZi .framer-11gly7u, .framer-RPoZi .framer-5gk418, .framer-RPoZi .framer-swr3sg, .framer-RPoZi .framer-1rai8ou, .framer-RPoZi .framer-30nsyt, .framer-RPoZi .framer-1x1l8ui, .framer-RPoZi .framer-13xph58 { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-RPoZi .framer-1f3te6u { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px 40px 0px 40px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1qqchtd, .framer-RPoZi .framer-18wudbm, .framer-RPoZi .framer-vhkyvr, .framer-RPoZi .framer-1o900vh, .framer-RPoZi .framer-5ldgyy, .framer-RPoZi .framer-1hjgnab, .framer-RPoZi .framer-1evan3w, .framer-RPoZi .framer-12bsjec, .framer-RPoZi .framer-2wvz4h, .framer-RPoZi .framer-ilnbtu, .framer-RPoZi .framer-7fazeh, .framer-RPoZi .framer-uodpye { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 2; }`,
        `.framer-RPoZi .framer-1yf018a, .framer-RPoZi .framer-qulqgn, .framer-RPoZi .framer-1drlly6, .framer-RPoZi .framer-y0x9t0, .framer-RPoZi .framer-1fpgfmj, .framer-RPoZi .framer-1bcwmno, .framer-RPoZi .framer-1qg4kba, .framer-RPoZi .framer-cyvcy5 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 40px 88px 40px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1bo38mx, .framer-RPoZi .framer-sxtm03, .framer-RPoZi .framer-16he394, .framer-RPoZi .framer-18iylxe, .framer-RPoZi .framer-hshff1, .framer-RPoZi .framer-1vo1tqt { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 0px 56px 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-j5ew2, .framer-RPoZi .framer-89fqys, .framer-RPoZi .framer-3j4m38, .framer-RPoZi .framer-1xydwab, .framer-RPoZi .framer-1hqh7ph, .framer-RPoZi .framer-j4pbi { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-1082daq, .framer-RPoZi .framer-le53zg, .framer-RPoZi .framer-1d84orf, .framer-RPoZi .framer-1jdod5k, .framer-RPoZi .framer-1i20xyp, .framer-RPoZi .framer-36kr2a { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-jv4ofs { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-ciw8dm, .framer-RPoZi .framer-zkzawt, .framer-RPoZi .framer-1crokn2, .framer-RPoZi .framer-1y1ik6d, .framer-RPoZi .framer-3m8ya2, .framer-RPoZi .framer-1x4324i, .framer-RPoZi .framer-yrsfof, .framer-RPoZi .framer-1jjftkk, .framer-RPoZi .framer-y0rmk0, .framer-RPoZi .framer-1x1dra, .framer-RPoZi .framer-2u36bu, .framer-RPoZi .framer-1k7l7rd { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-y3c8kz, .framer-RPoZi .framer-1g8t7tt, .framer-RPoZi .framer-bah6m0, .framer-RPoZi .framer-1daoh0m, .framer-RPoZi .framer-y58qzh, .framer-RPoZi .framer-6eax4g, .framer-RPoZi .framer-1abvgcq, .framer-RPoZi .framer-15tidrf, .framer-RPoZi .framer-1u8h5ic, .framer-RPoZi .framer-1bho2ya, .framer-RPoZi .framer-p9nnke, .framer-RPoZi .framer-1lf5uo8, .framer-RPoZi .framer-6a6p1v, .framer-RPoZi .framer-uqlr5m, .framer-RPoZi .framer-1j2nnzt, .framer-RPoZi .framer-dj4zx2 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1gnr5hw, .framer-RPoZi .framer-3y9a5t, .framer-RPoZi .framer-1oo298, .framer-RPoZi .framer-1trhiak, .framer-RPoZi .framer-1581bzr, .framer-RPoZi .framer-n9zxfn, .framer-RPoZi .framer-r7uw7f, .framer-RPoZi .framer-bhzc2s, .framer-RPoZi .framer-1f4t63g, .framer-RPoZi .framer-hj2w5h, .framer-RPoZi .framer-ahntcr, .framer-RPoZi .framer-9spwvg { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 28px 28px 32px 28px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-132be18, .framer-RPoZi .framer-13di3pu, .framer-RPoZi .framer-tjsbxk, .framer-RPoZi .framer-tq3o9h, .framer-RPoZi .framer-96jmml, .framer-RPoZi .framer-1hxoacm, .framer-RPoZi .framer-cxnd6y, .framer-RPoZi .framer-ty1sa3, .framer-RPoZi .framer-b1lesr, .framer-RPoZi .framer-72cdu6, .framer-RPoZi .framer-98hfas, .framer-RPoZi .framer-1q2eugm, .framer-RPoZi .framer-1h6dddx, .framer-RPoZi .framer-ietre8, .framer-RPoZi .framer-8a2vnu, .framer-RPoZi .framer-pjfpj9, .framer-RPoZi .framer-keugxp, .framer-RPoZi .framer-1wqytf0, .framer-RPoZi .framer-44fxst, .framer-RPoZi .framer-13ysk6p, .framer-RPoZi .framer-wiq32m, .framer-RPoZi .framer-11j9u6m, .framer-RPoZi .framer-16i9h7m, .framer-RPoZi .framer-tcovjs, .framer-RPoZi .framer-uabpwv, .framer-RPoZi .framer-1mwqs5r, .framer-RPoZi .framer-mbe48g, .framer-RPoZi .framer-oqcmz0, .framer-RPoZi .framer-ol8m0c, .framer-RPoZi .framer-1sjb15v, .framer-RPoZi .framer-cv419h, .framer-RPoZi .framer-1cppcuv, .framer-RPoZi .framer-1535qjz, .framer-RPoZi .framer-9jste9 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-RPoZi .framer-169zmc6, .framer-RPoZi .framer-1i8scxu, .framer-RPoZi .framer-10xv5rw, .framer-RPoZi .framer-1qef2ma, .framer-RPoZi .framer-1457tit, .framer-RPoZi .framer-yrfl4g, .framer-RPoZi .framer-1322xia, .framer-RPoZi .framer-2wr9i0, .framer-RPoZi .framer-1hcamyr, .framer-RPoZi .framer-1l1xjlp, .framer-RPoZi .framer-p5ujjy, .framer-RPoZi .framer-29d54r { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 8px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-6tq8tm, .framer-RPoZi .framer-dpyr7k, .framer-RPoZi .framer-yz83ka, .framer-RPoZi .framer-11m373q, .framer-RPoZi .framer-13bg46u, .framer-RPoZi .framer-10jt4x4, .framer-RPoZi .framer-nusdzq, .framer-RPoZi .framer-j3l05a, .framer-RPoZi .framer-1j4gjm0, .framer-RPoZi .framer-1dltjzd, .framer-RPoZi .framer-12eowix, .framer-RPoZi .framer-vez6k8, .framer-RPoZi .framer-2k19mo, .framer-RPoZi .framer-1e7cahj, .framer-RPoZi .framer-1gtqugj, .framer-RPoZi .framer-11vg9r6, .framer-RPoZi .framer-mwpdbj, .framer-RPoZi .framer-1odwp4j, .framer-RPoZi .framer-1wu8jna, .framer-RPoZi .framer-1keq39g, .framer-RPoZi .framer-1xfw3ta, .framer-RPoZi .framer-1oer8ak, .framer-RPoZi .framer-lcz5fn, .framer-RPoZi .framer-ft3mkw, .framer-RPoZi .framer-1k5qm2c, .framer-RPoZi .framer-1ynglof, .framer-RPoZi .framer-10nmiwi, .framer-RPoZi .framer-1o8bzgo, .framer-RPoZi .framer-cgg5ot, .framer-RPoZi .framer-1nqgcbj, .framer-RPoZi .framer-1k4o9cu, .framer-RPoZi .framer-19gzsj9, .framer-RPoZi .framer-ott1d8, .framer-RPoZi .framer-wf62q9, .framer-RPoZi .framer-1vose8d { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-RPoZi .framer-24rdjw, .framer-RPoZi .framer-1wltxr1 { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-e4atkv, .framer-RPoZi .framer-1fsio1o { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 104px 40px 104px 40px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-qftjmv, .framer-RPoZi .framer-brkjrd, .framer-RPoZi .framer-1r9srtg { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-14amyhj, .framer-RPoZi .framer-13zrrxi { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-nrm7ge, .framer-RPoZi .framer-ychk6c { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 3 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-sjq2cw { --border-bottom-width: 0px; --border-color: var(--token-7e093fe9-b42d-4bca-9f32-ad79ab635c3f, #0b0b0d); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-7e093fe9-b42d-4bca-9f32-ad79ab635c3f, #0b0b0d); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-RPoZi .framer-fki6h { --border-bottom-width: 0px; --border-color: var(--token-0de6e779-1a6f-4578-abb0-22c580804c54, rgba(255, 255, 255, 0.1)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 104px 40px 104px 40px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-ywdmtj, .framer-RPoZi .framer-1n1d0zk { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-2plj45 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-1l8z5lo { --border-bottom-width: 0px; --border-color: var(--token-0de6e779-1a6f-4578-abb0-22c580804c54, rgba(255, 255, 255, 0.1)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1101gry, .framer-RPoZi .framer-c4r8av, .framer-RPoZi .framer-1sdhtt4 { --border-bottom-width: 1px; --border-color: var(--token-0de6e779-1a6f-4578-abb0-22c580804c54, rgba(255, 255, 255, 0.1)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-end; align-items: flex-end; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 20px 0px 20px 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1d7v37m { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.35 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-1xqy7hx { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1vbm3tc, .framer-RPoZi .framer-zjovjw, .framer-RPoZi .framer-1hg66o1, .framer-RPoZi .framer-jdsr7y { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-RPoZi .framer-1slxnlr, .framer-RPoZi .framer-xv6is5, .framer-RPoZi .framer-ohg135, .framer-RPoZi .framer-1v5jla0, .framer-RPoZi .framer-1lin9gg, .framer-RPoZi .framer-q9wtby, .framer-RPoZi .framer-w42oxv { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-RPoZi .framer-1nx5w35, .framer-RPoZi .framer-2u8x6a, .framer-RPoZi .framer-12115bj, .framer-RPoZi .framer-dlwlp { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 20px 20px 24px 20px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-dihc2x, .framer-RPoZi .framer-1s30epa, .framer-RPoZi .framer-2szrz7, .framer-RPoZi .framer-y3vczg { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 8px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-5u32c1, .framer-RPoZi .framer-8jpyzs, .framer-RPoZi .framer-pfzbtz, .framer-RPoZi .framer-1invyyj, .framer-RPoZi .framer-1ywo9dr { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-13q4u20 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 40px 0px 64px 0px; position: relative; width: min-content; }`,
        `.framer-RPoZi .framer-7gdr3m { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-b2e2d002-7086-46e9-99c5-d6f79faefee4, #f5f5f3); border-bottom-left-radius: 50%; border-bottom-right-radius: 50%; border-top-left-radius: 50%; border-top-right-radius: 50%; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 44px; justify-content: center; padding: 0px; position: relative; width: 44px; }`,
        `.framer-RPoZi .framer-vx266b { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-p6c9xb { align-content: flex-start; align-items: flex-start; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: 100%; justify-content: flex-start; justify-self: center; padding: 24px 24px 0px 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-13vgl1q, .framer-RPoZi .framer-2p1gqa { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: 100%; justify-content: flex-start; justify-self: center; padding: 24px 24px 0px 24px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1vckjwa { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-15bwhcu, .framer-RPoZi .framer-am6mm4, .framer-RPoZi .framer-1bynkc3 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 100%; justify-content: flex-start; justify-self: center; padding: 32px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-1d89gbg, .framer-RPoZi .framer-1tt75z2, .framer-RPoZi .framer-1e4f25x { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-14vmb6u, .framer-RPoZi .framer-xbqrwa, .framer-RPoZi .framer-uog87v { align-content: flex-end; align-items: flex-end; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-RPoZi .framer-gzd5bw { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-s1aevv { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-pzkqnr { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-RPoZi .framer-jyqr66 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        ...Re,
        ...we,
        ...Le,
        ...Ce,
        ...qt,
        ...Je,
        ...ut,
        ...vt,
        ...nt,
        ...rt,
        ...mt,
        `.framer-RPoZi[data-border="true"]::after, .framer-RPoZi [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1279.98px) { .framer-RPoZi.framer-72rtr7 { width: 810px; } .framer-RPoZi .framer-19idhvw, .framer-RPoZi .framer-2l3vz0, .framer-RPoZi .framer-1fp2xsu, .framer-RPoZi .framer-inj5ei, .framer-RPoZi .framer-173prbe, .framer-RPoZi .framer-11gly7u, .framer-RPoZi .framer-sjq2cw, .framer-RPoZi .framer-5gk418, .framer-RPoZi .framer-swr3sg, .framer-RPoZi .framer-1rai8ou, .framer-RPoZi .framer-30nsyt, .framer-RPoZi .framer-1x1l8ui, .framer-RPoZi .framer-13xph58 { padding: 0px 23px 0px 23px; } .framer-RPoZi .framer-1kbld8u { height: min-content; max-height: unset; min-height: unset; overflow: visible; } .framer-RPoZi .framer-1lqqh7b { left: unset; max-width: unset; padding: 56px 26px 0px 26px; position: relative; top: unset; transform: unset; width: 100%; } .framer-RPoZi .framer-1l6u4k4 { bottom: unset; height: 560px; left: unset; padding: 16px 0px 0px 0px; position: relative; right: unset; top: unset; width: 100%; } .framer-RPoZi .framer-hpj3bg { bottom: unset; left: unset; padding: 0px 26px 0px 26px; position: relative; right: unset; width: 100%; } .framer-RPoZi .framer-1f3te6u { padding: 0px 26px 0px 26px; } .framer-RPoZi .framer-1yf018a, .framer-RPoZi .framer-qulqgn, .framer-RPoZi .framer-1drlly6, .framer-RPoZi .framer-y0x9t0, .framer-RPoZi .framer-1fpgfmj, .framer-RPoZi .framer-1bcwmno, .framer-RPoZi .framer-1qg4kba, .framer-RPoZi .framer-cyvcy5 { padding: 56px 26px 56px 26px; } .framer-RPoZi .framer-1bo38mx, .framer-RPoZi .framer-sxtm03, .framer-RPoZi .framer-16he394, .framer-RPoZi .framer-18iylxe, .framer-RPoZi .framer-hshff1, .framer-RPoZi .framer-1vo1tqt { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-RPoZi .framer-j5ew2, .framer-RPoZi .framer-89fqys, .framer-RPoZi .framer-3j4m38, .framer-RPoZi .framer-1xydwab, .framer-RPoZi .framer-1hqh7ph, .framer-RPoZi .framer-j4pbi { flex: none; width: 60%; } .framer-RPoZi .framer-1082daq, .framer-RPoZi .framer-le53zg, .framer-RPoZi .framer-1d84orf, .framer-RPoZi .framer-14amyhj, .framer-RPoZi .framer-nrm7ge, .framer-RPoZi .framer-2plj45, .framer-RPoZi .framer-1d7v37m, .framer-RPoZi .framer-1jdod5k, .framer-RPoZi .framer-13zrrxi, .framer-RPoZi .framer-ychk6c, .framer-RPoZi .framer-1i20xyp, .framer-RPoZi .framer-36kr2a, .framer-RPoZi .framer-gzd5bw, .framer-RPoZi .framer-s1aevv, .framer-RPoZi .framer-pzkqnr, .framer-RPoZi .framer-jyqr66 { flex: none; width: 100%; } .framer-RPoZi .framer-jv4ofs { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); } .framer-RPoZi .framer-24rdjw, .framer-RPoZi .framer-1xqy7hx, .framer-RPoZi .framer-1wltxr1 { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } .framer-RPoZi .framer-e4atkv, .framer-RPoZi .framer-fki6h, .framer-RPoZi .framer-1fsio1o { padding: 72px 26px 72px 26px; } .framer-RPoZi .framer-qftjmv, .framer-RPoZi .framer-brkjrd { flex-direction: column; gap: 32px; } .framer-RPoZi .framer-ywdmtj { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 48px; } .framer-RPoZi .framer-1vckjwa { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); } .framer-RPoZi .framer-1r9srtg { flex-direction: column; gap: 48px; } .framer-RPoZi .framer-1n1d0zk { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; }}`,
        `@media (max-width: 809.98px) { .framer-RPoZi.framer-72rtr7 { width: 390px; } .framer-RPoZi .framer-19idhvw, .framer-RPoZi .framer-2l3vz0, .framer-RPoZi .framer-1f3te6u, .framer-RPoZi .framer-1fp2xsu, .framer-RPoZi .framer-inj5ei, .framer-RPoZi .framer-173prbe, .framer-RPoZi .framer-11gly7u, .framer-RPoZi .framer-sjq2cw, .framer-RPoZi .framer-5gk418, .framer-RPoZi .framer-swr3sg, .framer-RPoZi .framer-1rai8ou, .framer-RPoZi .framer-30nsyt, .framer-RPoZi .framer-1x1l8ui, .framer-RPoZi .framer-13xph58 { padding: 0px 16px 0px 16px; } .framer-RPoZi .framer-1kbld8u { height: min-content; max-height: unset; min-height: unset; overflow: visible; } .framer-RPoZi .framer-1lqqh7b { left: unset; max-width: unset; padding: 56px 16px 0px 16px; position: relative; top: unset; transform: unset; width: 100%; } .framer-RPoZi .framer-vb9pba-container, .framer-RPoZi .framer-1uid892-container, .framer-RPoZi .framer-a5tcvq-container, .framer-RPoZi .framer-kb4pyr-container { width: 100%; } .framer-RPoZi .framer-1l6u4k4 { bottom: unset; height: 368px; left: unset; padding: 16px 0px 0px 0px; position: relative; right: unset; top: unset; width: 100%; } .framer-RPoZi .framer-hpj3bg { bottom: unset; left: unset; min-height: 95px; padding: 0px 16px 0px 16px; position: relative; right: unset; width: 100%; } .framer-RPoZi .framer-1yf018a, .framer-RPoZi .framer-qulqgn, .framer-RPoZi .framer-1drlly6, .framer-RPoZi .framer-y0x9t0, .framer-RPoZi .framer-1fpgfmj, .framer-RPoZi .framer-1bcwmno, .framer-RPoZi .framer-1qg4kba, .framer-RPoZi .framer-cyvcy5 { padding: 56px 16px 56px 16px; } .framer-RPoZi .framer-1bo38mx, .framer-RPoZi .framer-sxtm03, .framer-RPoZi .framer-16he394, .framer-RPoZi .framer-18iylxe, .framer-RPoZi .framer-hshff1, .framer-RPoZi .framer-1vo1tqt { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-RPoZi .framer-j5ew2, .framer-RPoZi .framer-89fqys, .framer-RPoZi .framer-3j4m38, .framer-RPoZi .framer-1xydwab, .framer-RPoZi .framer-1hqh7ph, .framer-RPoZi .framer-j4pbi { flex: none; width: 60%; } .framer-RPoZi .framer-1082daq, .framer-RPoZi .framer-le53zg, .framer-RPoZi .framer-1d84orf, .framer-RPoZi .framer-14amyhj, .framer-RPoZi .framer-nrm7ge, .framer-RPoZi .framer-2plj45, .framer-RPoZi .framer-1d7v37m, .framer-RPoZi .framer-1jdod5k, .framer-RPoZi .framer-13zrrxi, .framer-RPoZi .framer-ychk6c, .framer-RPoZi .framer-1i20xyp, .framer-RPoZi .framer-36kr2a, .framer-RPoZi .framer-gzd5bw, .framer-RPoZi .framer-s1aevv, .framer-RPoZi .framer-pzkqnr, .framer-RPoZi .framer-jyqr66 { flex: none; width: 100%; } .framer-RPoZi .framer-jv4ofs { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(6, minmax(0, 1fr)); } .framer-RPoZi .framer-24rdjw, .framer-RPoZi .framer-1wltxr1, .framer-RPoZi .framer-1vckjwa { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); } .framer-RPoZi .framer-e4atkv, .framer-RPoZi .framer-fki6h, .framer-RPoZi .framer-1fsio1o { padding: 64px 16px 64px 16px; } .framer-RPoZi .framer-qftjmv, .framer-RPoZi .framer-brkjrd { flex-direction: column; gap: 32px; } .framer-RPoZi .framer-ywdmtj { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 48px; } .framer-RPoZi .framer-1xqy7hx { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); } .framer-RPoZi .framer-vx266b { gap: 24px; grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); } .framer-RPoZi .framer-13vgl1q, .framer-RPoZi .framer-2p1gqa { --border-left-width: 0px; --border-top-width: 1px; padding: 24px 24px 0px 0px; } .framer-RPoZi .framer-15bwhcu, .framer-RPoZi .framer-am6mm4, .framer-RPoZi .framer-1bynkc3 { padding: 24px; } .framer-RPoZi .framer-1r9srtg { flex-direction: column; gap: 48px; } .framer-RPoZi .framer-1n1d0zk { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; }}`,
      ]),
      (Cn = le(xn, Sn, `framer-RPoZi`)),
      (Cn.displayName = `Home`),
      (Cn.defaultProps = { height: 12926, width: 1280 }),
      ee(
        Cn,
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
          ...Xt,
          ...Zt,
          ...Qt,
          ...$t,
          ...en,
          ...tn,
          ...nn,
          ...rn,
          ...an,
          ...on,
          ...sn,
          ...cn,
          ...ln,
          ...un,
          ...dn,
          ...fn,
          ...w(Be),
          ...w(be),
          ...w(ze),
          ...w(De),
          ...w(Kt),
          ...w(Xe),
          ...w(dt),
          ...w(yt),
          ...w(it),
          ...w(at),
          ...w(ht),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (wn = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FrameraugiA20Il`,
            slots: [],
            annotations: {
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"zmB20lsqt":{"layout":["fixed","auto"]},"JfBltfY3F":{"layout":["fixed","auto"]}}}`,
              framerDisplayContentsDiv: `false`,
              framerAutoSizeImages: `true`,
              framerComponentViewportWidth: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerScrollSections: `{"d12ofaZna":{"pattern":":d12ofaZna","name":"top"},"qSvDV9603":{"pattern":":qSvDV9603","name":"stack"},"G8sUDjI4Z":{"pattern":":G8sUDjI4Z","name":"pricing"},"jLvdiu2gx":{"pattern":":jLvdiu2gx","name":"cta"}}`,
              framerIntrinsicWidth: `1280`,
              framerContractVersion: `1`,
              framerLayoutTemplateFlowEffect: `true`,
              framerIntrinsicHeight: `12926`,
              framerResponsiveScreen: `true`,
              framerImmutableVariables: `true`,
              framerColorSyntax: `true`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Tn();
export { wn as __FramerMetadata__, Cn as default, mn as queryParamNames };
//# sourceMappingURL=Md17ujBudmL0GnTj6X7OnzAWC_-I28uPhspuipWt4a0.CrbKP3hy.mjs.map
