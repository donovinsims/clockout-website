import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  I as r,
  P as i,
  R as a,
  _ as o,
  b as s,
  c,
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
  $ as b,
  A as x,
  C as ee,
  D as S,
  E as C,
  L as w,
  R as T,
  U as E,
  X as D,
  _ as te,
  _t as ne,
  a as O,
  b as re,
  ct as ie,
  dt as ae,
  et as k,
  f as oe,
  ft as se,
  g as ce,
  gt as A,
  ht as le,
  i as j,
  j as M,
  k as N,
  l as ue,
  lt as de,
  mt as fe,
  n as pe,
  o as P,
  pt as me,
  st as he,
  u as ge,
  ut as _e,
  vt as ve,
  w as F,
  x as I,
  yt as L,
  z as ye,
} from "./framer.DYtsuU-a.mjs";
import {
  C as R,
  K as be,
  L as z,
  O as B,
  _ as V,
  b as xe,
  d as Se,
  f as Ce,
  g as we,
  h as Te,
  i as Ee,
  k as H,
  l as De,
  m as Oe,
  p as ke,
  r as Ae,
  u as je,
  v as Me,
  w as U,
  y as W,
  z as Ne,
} from "./toplevel-deps.D3eTI5LP.mjs";
import { n as Pe, t as G } from "./CityArt.BygugYbj.mjs";
import {
  a as Fe,
  c as Ie,
  i as Le,
  l as K,
  n as Re,
  o as ze,
  r as Be,
  s as Ve,
  t as He,
  u as Ue,
} from "./n2aszMrrn.BykFs_fu.mjs";
import { n as We, t as q } from "./shared-lib.CNmyRR9D.mjs";
import { n as Ge, t as Ke } from "./SlabHover.C4JPvLJc.mjs";
import { i as qe, n as Je, r as Ye, t as Xe } from "./rfpt0NIX_.n6y_wGg-.mjs";
import { i as Ze, n as Qe, r as $e, t as et } from "./VUk5IiTSi.Bd13NCtN.mjs";
import { i as tt, n as nt, r as rt, t as it } from "./wlcrRFIeU.BFz_I8w6.mjs";
import { n as at, t as ot } from "./IsoGrid.pSJxiJ6Y.mjs";
import { i as st, n as ct, r as lt, t as ut } from "./TepdACu8s.p4CW1H9Z.mjs";
import { i as dt, t as ft } from "./J5l2RhWJj.CPTjDpP0.mjs";
import { n as pt, t as mt } from "./xgTjoPRTV.DjB4MjVO.mjs";
import { i as ht, n as gt, r as _t, t as vt } from "./H7D8CUR_D.B69pOlLD.mjs";
import { n as yt, t as bt } from "./pAtil6Ro3.BPvjG1eC.mjs";
import { a as xt, i as St } from "./BKKnr2pbk.D2DuemnB.mjs";
function Ct(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var wt, Tt, Et, Dt, Ot, kt, At, jt, Mt, Nt, J;
function Pt() {
  return (Pt = e(() => {
    (p(),
      E(),
      y(),
      m(),
      Oe(),
      Ze(),
      (wt = { c105E6r2O: { hover: !0 } }),
      (Tt = `framer-BWo0Q`),
      (Et = { c105E6r2O: `framer-v-16uay0o` }),
      (Dt = { delay: 0, duration: 0.4, ease: [0.25, 0.1, 0.25, 1], type: `tween` }),
      (Ot = ({ value: e, children: n }) => {
        let r = t(_),
          i = e ?? r.transition,
          a = l(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ d(_.Provider, { value: a, children: n });
      }),
      (kt = g.create(i)),
      (At = ({ height: e, id: t, label: n, link: r, width: i, ...a }) => ({
        ...a,
        B09Li8G5L: r ?? a.B09Li8G5L,
        Xixt9opy_: n ?? a.Xixt9opy_ ?? `Blog`,
      })),
      (jt = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (Mt = /*#__PURE__*/ f(function (e, t) {
        let r = s(null),
          a = t ?? r,
          o = n(),
          { activeLocale: c, setLocale: l } = me();
        he();
        let {
            style: u,
            className: f,
            layoutId: p,
            variant: m,
            B09Li8G5L: h,
            Xixt9opy_: _,
            ...y
          } = At(e),
          {
            baseVariant: b,
            classNames: x,
            clearLoadingGesture: ee,
            gestureHandlers: S,
            gestureVariant: C,
            isLoading: w,
            setGestureState: T,
            setVariant: E,
            variants: D,
          } = ve({
            defaultVariant: `c105E6r2O`,
            enabledGestures: wt,
            ref: a,
            variant: m,
            variantClassNames: Et,
          }),
          te = jt(e, D),
          ne = N(Tt, Se, et);
        return /*#__PURE__*/ d(v, {
          id: p ?? o,
          children: /*#__PURE__*/ d(kt, {
            animate: D,
            initial: !1,
            children: /*#__PURE__*/ d(Ot, {
              value: Dt,
              children: /*#__PURE__*/ d(ce, {
                href: h,
                motionChild: !0,
                nodeId: `c105E6r2O`,
                openInNewTab: !1,
                scopeId: `K3ttzXzj3`,
                children: /*#__PURE__*/ d(g.a, {
                  ...y,
                  ...S,
                  className: `${N(ne, `framer-16uay0o`, f, x)} framer-44og5g`,
                  "data-framer-name": `Default`,
                  layoutDependency: te,
                  layoutId: `c105E6r2O`,
                  ref: a,
                  style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...u },
                  ...Ct({ "c105E6r2O-hover": { "data-framer-name": void 0 } }, b, C),
                  children: /*#__PURE__*/ d(F, {
                    __fromCanvasComponent: !0,
                    children: /*#__PURE__*/ d(i, {
                      children: /*#__PURE__*/ d(g.p, {
                        className: `framer-styles-preset-191z4x6`,
                        "data-styles-preset": `M6U_K5mci`,
                        dir: `auto`,
                        children: `Blog`,
                      }),
                    }),
                    className: `framer-tnzs62`,
                    "data-framer-name": `Back Label`,
                    fonts: [`Inter`],
                    layoutDependency: te,
                    layoutId: `ZYDtMAz7J`,
                    text: _,
                    verticalAlignment: `top`,
                    withExternalLayout: !0,
                    ...Ct(
                      {
                        "c105E6r2O-hover": {
                          children: /*#__PURE__*/ d(i, {
                            children: /*#__PURE__*/ d(g.p, {
                              className: `framer-styles-preset-1ktq1r5`,
                              "data-styles-preset": `VUk5IiTSi`,
                              dir: `auto`,
                              children: `Blog`,
                            }),
                          }),
                        },
                      },
                      b,
                      C
                    ),
                  }),
                }),
              }),
            }),
          }),
        });
      })),
      (Nt = [
        `.framer-BWo0Q.framer-44og5g, .framer-BWo0Q .framer-44og5g { display: block; }`,
        `.framer-BWo0Q.framer-16uay0o { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`,
        `.framer-BWo0Q .framer-tnzs62 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        ...Ce,
        ...Qe,
      ]),
      (J = L(Mt, Nt, `framer-BWo0Q`)),
      (J.displayName = `Back Link`),
      (J.defaultProps = { height: 15.5, width: 30.5 }),
      S(J, {
        B09Li8G5L: { title: `Link`, type: P.Link },
        Xixt9opy_: { defaultValue: `Blog`, displayTextArea: !1, title: `Label`, type: P.String },
        onXixt9opy_Change: { changes: `Xixt9opy_`, type: P.ChangeHandler },
      }),
      C(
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
          ...T(ke),
          ...T($e),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
function Ft(e) {
  let t = (e || ``).trim();
  if (t) {
    let e = Array.from(document.querySelectorAll(`[data-framer-name]`)).find(
      (e) => e.dataset.framerName === t
    );
    if (e) return e;
  }
  let n = Array.from(document.querySelectorAll(`[data-framer-component-type="RichTextContainer"]`));
  return n.find((e) => e.querySelector(`h2`)) || n[0] || null;
}
function Y({ target: e = `Article`, offset: t = 64, style: n }) {
  let r = Ne(),
    i = be(),
    [s, c] = o(r ? Lt : []),
    [l, f] = o(r ? Lt[0].id : ``);
  (h(() => {
    if (r) return;
    let t = null,
      n,
      i = (e) => {
        let t = /* @__PURE__ */ new Set(),
          n = Array.from(e.querySelectorAll(`h2`)).map((e) => {
            let n = (e.textContent || ``).trim();
            if (!e.id) {
              let r = X(n),
                i = 2;
              for (; t.has(r) || (document.getElementById(r) && document.getElementById(r) !== e);)
                r = `${X(n)}-${i++}`;
              e.id = r;
            }
            return (t.add(e.id), { id: e.id, text: n });
          });
        c((e) => (JSON.stringify(e) === JSON.stringify(n) ? e : n));
      },
      a = () => {
        let t = Ft(e);
        t && i(t);
      };
    a();
    let o = [300, 1e3, 2500].map((e) => setTimeout(a, e));
    return (
      (t = new MutationObserver(() => {
        (clearTimeout(n), (n = setTimeout(a, 80)));
      })),
      t.observe(document.body, { childList: !0, subtree: !0, characterData: !0 }),
      () => {
        (clearTimeout(n), o.forEach(clearTimeout), t?.disconnect());
      }
    );
  }, [e, r]),
    h(() => {
      if (r || !s.length) return;
      let e = 0,
        n = () => {
          e = 0;
          let n = t + Math.min(160, a.innerHeight * 0.25),
            r = ``;
          for (let e of s) {
            let t = document.getElementById(e.id);
            t && t.getBoundingClientRect().top <= n && (r = e.id);
          }
          (a.innerHeight + a.scrollY >= document.documentElement.scrollHeight - 2 &&
            (r = s[s.length - 1].id),
            f((e) => (e === r ? e : r)));
        },
        i = () => {
          e ||= requestAnimationFrame(n);
        };
      return (
        n(),
        a.addEventListener(`scroll`, i, { passive: !0 }),
        a.addEventListener(`resize`, i),
        () => {
          (cancelAnimationFrame(e),
            a.removeEventListener(`scroll`, i),
            a.removeEventListener(`resize`, i));
        }
      );
    }, [s, t, r]));
  let p = (e, n) => {
    let o = document.getElementById(n);
    if (!o || r) return;
    e.preventDefault();
    let s = o.getBoundingClientRect().top + a.scrollY - t;
    (a.scrollTo({ top: Math.max(0, s), behavior: i ? `auto` : `smooth` }),
      history.replaceState(null, ``, `#${n}`));
  };
  return /*#__PURE__*/ u(`nav`, {
    className: `tsl-toc`,
    "aria-label": `On this page`,
    style: n,
    children: [
      z(),
      /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: It } }),
      /*#__PURE__*/ d(`ol`, {
        className: `tsl-toc_list`,
        children: s.map((e, t) =>
          /*#__PURE__*/ d(
            `li`,
            {
              children: /*#__PURE__*/ u(`a`, {
                className: e.id === l ? `tsl-toc_link is-active` : `tsl-toc_link`,
                href: `#${e.id}`,
                "aria-current": e.id === l ? `location` : void 0,
                onClick: (t) => p(t, e.id),
                children: [
                  /*#__PURE__*/ d(`span`, {
                    className: `tsl-toc_n`,
                    "aria-hidden": `true`,
                    children: Rt(t + 1),
                  }),
                  e.text,
                ],
              }),
            },
            e.id
          )
        ),
      }),
    ],
  });
}
var It, Lt, X, Rt;
function zt() {
  return (zt = e(() => {
    (r(),
      p(),
      m(),
      E(),
      R(),
      (It = `
.tsl-toc{font-family:${B.body}}
.tsl-toc_list{list-style:none;margin:0;padding:0;display:grid;border-top:1px solid ${U.line}}
.tsl-toc_link{display:flex;gap:.875rem;padding-block:.75rem;border-bottom:1px solid ${U.line};font-size:.9375rem;line-height:140%;color:${U.ink2};text-decoration:none;transition:color .2s}
.tsl-toc_link:hover{color:${U.accent}}
.tsl-toc_link.is-active{color:${U.accent}}
.tsl-toc_link.is-active .tsl-toc_n{color:${U.accent}}
.tsl-toc_n{transition:color .2s}
.tsl-toc_link:focus-visible{outline:2px solid ${U.accent};outline-offset:2px}
.tsl-toc_n{font-family:${B.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H};color:${U.muted};padding-top:.15em;flex:none}
@media (prefers-reduced-motion:reduce){.tsl-toc_link,.tsl-toc_n{transition:none}}
`),
      (Lt = [
        `What a trace holds`,
        `Writing without slowing the run`,
        `Typed payloads as columns`,
        `Opening a trace in 200 ms`,
        `What comes next`,
      ].map((e, t) => ({ id: `h` + t, text: e }))),
      (X = (e) =>
        e
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, `-`)
          .replace(/^-|-$/g, ``) || `section`),
      (Rt = (e) => String(e).padStart(2, `0`)),
      (Y.displayName = `Article TOC`),
      S(Y, {
        target: {
          type: P.String,
          title: `Target`,
          defaultValue: `Article`,
          description: `Layer name of the article's Formatted Text. Empty = first Formatted Text on the page.`,
        },
        offset: {
          type: P.Number,
          title: `Offset`,
          defaultValue: 64,
          min: 0,
          max: 200,
          step: 1,
          unit: `px`,
          description: `Space kept above a heading after the jump (sticky nav height).`,
        },
      }));
  }))();
}
function Z({
  xLabel: e,
  linkedinLabel: t,
  emailLabel: n,
  title: r,
  siteName: i = `Clockout`,
  newTab: s = !0,
  style: l,
}) {
  let [f, p] = o(null);
  h(() => {
    let e = i ? RegExp(`\\s*[—–|\xb7-]\\s*${Vt(i)}\\s*$`, `i`) : null,
      t = (r || ``).trim() || (e ? document.title.replace(e, ``) : document.title).trim();
    p({ url: a.location.href.split(`#`)[0], title: t });
  }, [r, i]);
  let m = f ? encodeURIComponent(f.url) : ``,
    g = f ? encodeURIComponent(f.title) : ``,
    _ = [
      {
        label: e,
        href: f ? `https://x.com/intent/post?url=${m}&text=${g}` : `https://x.com`,
        ext: !0,
      },
      {
        label: t,
        href: f
          ? `https://www.linkedin.com/sharing/share-offsite/?url=${m}`
          : `https://www.linkedin.com`,
        ext: !0,
      },
      { label: n, href: f ? `mailto:?subject=${g}&body=${m}` : `mailto:`, ext: !1 },
    ].filter((e) => e.label);
  return /*#__PURE__*/ u(c, {
    children: [
      z(),
      /*#__PURE__*/ d(`style`, { dangerouslySetInnerHTML: { __html: Bt } }),
      /*#__PURE__*/ d(`ul`, {
        className: `tsl-share`,
        style: l,
        children: _.map((e) =>
          /*#__PURE__*/ d(
            `li`,
            {
              children: /*#__PURE__*/ d(`a`, {
                className: `tsl-share_link`,
                href: e.href,
                ...(e.ext && s ? { target: `_blank`, rel: `noopener noreferrer` } : {}),
                children: e.label,
              }),
            },
            e.label
          )
        ),
      }),
    ],
  });
}
var Bt, Vt;
function Ht() {
  return (Ht = e(() => {
    (r(),
      p(),
      m(),
      E(),
      R(),
      (Bt = `
.tsl-share{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:.5rem 1.25rem}
.tsl-share_link{font-family:${B.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${H};color:${U.ink2};text-decoration:none;display:inline-block;border-bottom:1px solid ${U.line2};padding-bottom:.125rem;transition:color .2s,border-color .2s}
.tsl-share_link:hover{color:${U.accent};border-color:${U.accent}}
.tsl-share_link:focus-visible{outline:2px solid ${U.accent};outline-offset:2px}
@media (prefers-reduced-motion:reduce){.tsl-share_link{transition:none}}
`),
      (Vt = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, `\\$&`)),
      (Z.displayName = `Share Links`),
      S(Z, {
        xLabel: { type: P.String, title: `X label`, defaultValue: `X` },
        linkedinLabel: { type: P.String, title: `LinkedIn label`, defaultValue: `LinkedIn` },
        emailLabel: { type: P.String, title: `Email label`, defaultValue: `Email` },
        title: {
          type: P.String,
          title: `Title`,
          defaultValue: ``,
          description: `Shared title. Empty = page title. Bind to the post's Title on CMS pages.`,
        },
        siteName: {
          type: P.String,
          title: `Site name`,
          defaultValue: `Clockout`,
          description: `Removed from the end of the page title.`,
        },
        newTab: {
          type: P.Boolean,
          title: `New tab`,
          defaultValue: !0,
          description: `Open X and LinkedIn in a new tab.`,
        },
      }));
  }))();
}
var Ut, Wt, Gt;
function Kt() {
  return (Kt = e(() => {
    (E(),
      x.loadFonts([
        `GF;Inter Tight-500`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-500italic`,
      ]),
      (Ut = [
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
      (Wt = [
        `.framer-5Czrr .framer-styles-preset-18twawo:not(.rich-text-wrapper), .framer-5Czrr .framer-styles-preset-18twawo.rich-text-wrapper h3 { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 22px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (Gt = `framer-5Czrr`));
  }))();
}
var qt, Jt, Yt;
function Xt() {
  return (Xt = e(() => {
    (E(),
      x.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (qt = [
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
      (Jt = [
        `.framer-UfkpS .framer-styles-preset-5sz11l:not(.rich-text-wrapper), .framer-UfkpS .framer-styles-preset-5sz11l.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-1cba82b8-1aa6-457f-8e2f-35457645dfec, #47474e); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (Yt = `framer-UfkpS`));
  }))();
}
var Zt, Qt, $t, en;
function tn() {
  return (tn = e(() => {
    (E(),
      x.loadFonts([
        `GF;Fraunces-variable-regular`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
      ]),
      (Zt = [
        { defaultValue: 9, maxValue: 144, minValue: 9, name: `Optical Size`, tag: `opsz` },
        { defaultValue: 900, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 0, maxValue: 100, minValue: 0, name: `Softness`, tag: `SOFT` },
        { defaultValue: 1, maxValue: 1, minValue: 0, name: `Wonky`, tag: `WONK` },
      ]),
      (Qt = [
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
              variationAxes: Zt,
              weight: `400`,
            },
          ],
        },
      ]),
      ($t = [
        `.framer-CTpTz .framer-styles-preset-1grkz0y:not(.rich-text-wrapper), .framer-CTpTz .framer-styles-preset-1grkz0y.rich-text-wrapper h2 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`,
      ]),
      (en = `framer-CTpTz`));
  }))();
}
var nn, rn, an, on;
function sn() {
  return (sn = e(() => {
    (E(),
      x.loadFonts([
        `GF;Fraunces-variable-regular`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
      ]),
      (nn = [
        { defaultValue: 9, maxValue: 144, minValue: 9, name: `Optical Size`, tag: `opsz` },
        { defaultValue: 900, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 0, maxValue: 100, minValue: 0, name: `Softness`, tag: `SOFT` },
        { defaultValue: 1, maxValue: 1, minValue: 0, name: `Wonky`, tag: `WONK` },
      ]),
      (rn = [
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
              variationAxes: nn,
              weight: `400`,
            },
          ],
        },
      ]),
      (an = [
        `.framer-2M4Ob .framer-styles-preset-3wxbl3:not(.rich-text-wrapper), .framer-2M4Ob .framer-styles-preset-3wxbl3.rich-text-wrapper h1 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 72px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`,
        `@media (max-width: 1439px) and (min-width: 1200px) { .framer-2M4Ob .framer-styles-preset-3wxbl3:not(.rich-text-wrapper), .framer-2M4Ob .framer-styles-preset-3wxbl3.rich-text-wrapper h1 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 62px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`,
        `@media (max-width: 1199px) and (min-width: 992px) { .framer-2M4Ob .framer-styles-preset-3wxbl3:not(.rich-text-wrapper), .framer-2M4Ob .framer-styles-preset-3wxbl3.rich-text-wrapper h1 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 52px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`,
        `@media (max-width: 991px) and (min-width: 0px) { .framer-2M4Ob .framer-styles-preset-3wxbl3:not(.rich-text-wrapper), .framer-2M4Ob .framer-styles-preset-3wxbl3.rich-text-wrapper h1 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 44px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.1em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`,
      ]),
      (on = `framer-2M4Ob`));
  }))();
}
var cn,
  ln,
  un,
  dn,
  fn,
  pn,
  mn,
  hn,
  gn,
  _n,
  vn,
  yn,
  bn,
  xn,
  Sn,
  Cn,
  wn,
  Tn,
  En,
  Dn,
  On,
  Q,
  kn,
  An,
  jn,
  Mn,
  Nn,
  Pn,
  Fn,
  In,
  Ln,
  $,
  Rn;
function zn() {
  return (zn = e(() => {
    (p(),
      E(),
      y(),
      m(),
      Ee(),
      Pt(),
      yt(),
      zt(),
      je(),
      Pe(),
      Ue(),
      We(),
      at(),
      xe(),
      Ht(),
      Ge(),
      dt(),
      pt(),
      Kt(),
      Xt(),
      Me(),
      ht(),
      Ie(),
      Oe(),
      Le(),
      tn(),
      qe(),
      sn(),
      st(),
      tt(),
      St(),
      (cn = w(ot)),
      (ln = w(J)),
      (un = w(K)),
      (dn = w(q)),
      (fn = w(G)),
      (pn = w(W)),
      (mn = w(Y)),
      (hn = w(Z)),
      (gn = w(bt)),
      (_n = w(De)),
      (vn = w(Ke)),
      (yn = w(Ae)),
      (bn = {
        A2u9AIIKh: `(max-width: 809.98px)`,
        bQnFtwxnz: `(min-width: 1280px)`,
        jkIPwhb0N: `(min-width: 810px) and (max-width: 1279.98px)`,
      }),
      (xn = []),
      (Sn = `framer-7T6ae`),
      (Cn = {
        A2u9AIIKh: `framer-v-16a3exb`,
        bQnFtwxnz: `framer-v-20up84`,
        jkIPwhb0N: `framer-v-1ecaoz3`,
      }),
      (wn = (e, t, n) => (e && t ? `position` : n)),
      (Tn = (e, t, n) => {
        if (typeof e != `string`) return ``;
        let r = new Date(e);
        if (isNaN(r.getTime())) return ``;
        let i = `en-US`;
        try {
          return r.toLocaleString(n || i, t);
        } catch {
          return r.toLocaleString(i, t);
        }
      }),
      (En = { dateStyle: `long`, timeZone: `UTC` }),
      (Dn = (e, t) => Tn(e, En, t)),
      (On = (e) => (typeof e == `string` ? e : String(e))),
      (Q = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (kn = (e) => ({
        from: {
          constraint: {
            left: { collection: `WDWZDEWrA`, name: `dTVpH1Em6`, type: `Identifier` },
            operator: `==`,
            right: { collection: `dTVpH1Em6`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: { alias: `WDWZDEWrA`, data: ft, type: `Collection` },
          right: { alias: `dTVpH1Em6`, data: mt, type: `Collection` },
          type: `LeftJoin`,
        },
        limit: { type: `LiteralValue`, value: 3 },
        orderBy: [
          {
            arguments: [
              { type: `LiteralValue`, value: e },
              { collection: `WDWZDEWrA`, name: `id`, type: `Identifier` },
            ],
            direction: `asc`,
            functionName: `INDEX_OF`,
            type: `FunctionCall`,
          },
        ],
        select: [
          { collection: `WDWZDEWrA`, name: `AJk3paAHO`, type: `Identifier` },
          { collection: `WDWZDEWrA`, name: `rcn52YV98`, type: `Identifier` },
          {
            alias: `dTVpH1Em6.qCkd8NpJS`,
            collection: `dTVpH1Em6`,
            name: `qCkd8NpJS`,
            type: `Identifier`,
          },
          { collection: `WDWZDEWrA`, name: `gzpYpat7h`, type: `Identifier` },
          { collection: `WDWZDEWrA`, name: `G1HJN6g_c`, type: `Identifier` },
          { collection: `WDWZDEWrA`, name: `QfkKNzS04`, type: `Identifier` },
          { collection: `WDWZDEWrA`, name: `QeMLv24w3`, type: `Identifier` },
          { collection: `WDWZDEWrA`, name: `id`, type: `Identifier` },
        ],
        where: {
          left: { collection: `WDWZDEWrA`, name: `id`, type: `Identifier` },
          operator: `in`,
          right: { type: `LiteralValue`, value: e },
          type: `BinaryOperation`,
        },
      })),
      (An = ({ query: e, pageSize: t, children: n }) => n(le(e))),
      (jn = (e, t, n) => {
        switch (e.state) {
          case `success`:
            return t.success ?? n;
          case `pending`:
            return t.pending ?? n;
          case `error`:
            return t.error ?? n;
          case `incomplete`:
            return t.incomplete ?? n;
          default:
            return n;
        }
      }),
      (Mn = { Desktop: `bQnFtwxnz`, Phone: `A2u9AIIKh`, Tablet: `jkIPwhb0N` }),
      (Nn = ({ value: e }) =>
        ae()
          ? null
          : /*#__PURE__*/ d(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Pn = (e) => ({
        from: {
          constraint: {
            left: { collection: `BKKnr2pbk`, name: `dTVpH1Em6`, type: `Identifier` },
            operator: `==`,
            right: { collection: `dTVpH1Em6`, name: `id`, type: `Identifier` },
            type: `BinaryOperation`,
          },
          left: { alias: `BKKnr2pbk`, data: ft, type: `Collection` },
          right: { alias: `dTVpH1Em6`, data: mt, type: `Collection` },
          type: `LeftJoin`,
        },
        select: [
          { collection: `BKKnr2pbk`, name: `G1HJN6g_c`, type: `Identifier` },
          {
            alias: `dTVpH1Em6.qCkd8NpJS`,
            collection: `dTVpH1Em6`,
            name: `qCkd8NpJS`,
            type: `Identifier`,
          },
          { collection: `BKKnr2pbk`, name: `QeMLv24w3`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `QfkKNzS04`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `rcn52YV98`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `zIEGKeUbL`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `HYwhvBO2X`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `g9e7WIne_`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `vSIh4h7m2`, type: `Identifier` },
          { collection: `BKKnr2pbk`, name: `DJvZbmRZM`, type: `Identifier` },
          {
            alias: `kcrAdkLKd`,
            arguments: [
              {
                from: { alias: `kcrAdkLKd`, data: ft, type: `Collection` },
                orderBy: [
                  {
                    arguments: [
                      { collection: `BKKnr2pbk`, name: `kcrAdkLKd`, type: `Identifier` },
                      { collection: `kcrAdkLKd`, name: `id`, type: `Identifier` },
                    ],
                    functionName: `INDEX_OF`,
                    type: `FunctionCall`,
                  },
                ],
                select: [{ collection: `kcrAdkLKd`, name: `id`, type: `Identifier` }],
                type: `Select`,
                where: {
                  left: { collection: `kcrAdkLKd`, name: `id`, type: `Identifier` },
                  operator: `in`,
                  right: { collection: `BKKnr2pbk`, name: `kcrAdkLKd`, type: `Identifier` },
                  type: `BinaryOperation`,
                },
              },
            ],
            functionName: `FLAT_ARRAY`,
            type: `FunctionCall`,
          },
          { collection: `BKKnr2pbk`, name: `gzpYpat7h`, type: `Identifier` },
        ],
        where: e,
      })),
      (Fn = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Mn[r.variant] ?? r.variant ?? `bQnFtwxnz`,
      })),
      (In = /*#__PURE__*/ f(function (e, r) {
        let a = s(null),
          o = r ?? a;
        n();
        let { activeLocale: f, contentLocale: p, setLocale: m } = me();
        he();
        let h = ie()?.pathVariables,
          [y] = le(Pn(ye(h, `BKKnr2pbk`)));
        if (!y) throw new te(`No data matches path variables: ${JSON.stringify(h)}`);
        let {
            style: b,
            className: x,
            layoutId: S,
            variant: C,
            G1HJN6g_c: w = y.G1HJN6g_c ?? ``,
            dTVpH1Em6_qCkd8NpJS: T = y[`dTVpH1Em6.qCkd8NpJS`] ?? ``,
            QeMLv24w3: E = y.QeMLv24w3,
            QfkKNzS04: D = y.QfkKNzS04 ?? ``,
            rcn52YV98: ae = y.rcn52YV98 ?? 0,
            zIEGKeUbL: k = y.zIEGKeUbL ?? ``,
            HYwhvBO2X: M = y.HYwhvBO2X ?? ``,
            g9e7WIne_: P = y.g9e7WIne_ ?? ``,
            vSIh4h7m2: ve = y.vSIh4h7m2 ?? ``,
            DJvZbmRZM: L = y.DJvZbmRZM ?? ``,
            kcrAdkLKd: R = y.kcrAdkLKd,
            gzpYpat7h: be = y.gzpYpat7h ?? 0,
            ...z
          } = Fn(e),
          B = l(() => xt({ G1HJN6g_c: w }, p), [w, p]);
        fe(B);
        let [V, xe] = _e(C, bn, !1),
          Ce = N(Sn, Se, ut, Fe, Xe, it, on, en, Gt, Yt, vt, He, Te),
          we = t(oe)?.isLayoutTemplate,
          Ee = !!t(_)?.transition?.layout,
          H = wn(we, Ee),
          Oe = A(`OTEhE2i5B`),
          ke = s(null);
        ne();
        let je = se(),
          Me = Dn(E, je),
          U = On(be),
          Ne = A(`U57nupNqe`),
          Pe = s(null),
          Ie = A(`gN519FHd6`),
          Le = s(null),
          Re = A(`LKB63vM7n`),
          ze = s(null);
        return (
          de({}),
          /*#__PURE__*/ d(oe.Provider, {
            value: {
              activeVariantId: V,
              humanReadableVariantMap: Mn,
              primaryVariantId: `bQnFtwxnz`,
              variantClassNames: Cn,
            },
            children: /*#__PURE__*/ u(v, {
              id: S ?? `BKKnr2pbk`,
              children: [
                /*#__PURE__*/ d(Nn, {
                  value: `html body { background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ u(g.div, {
                  ...z,
                  className: N(Ce, `framer-20up84`, x),
                  ref: o,
                  style: { ...b },
                  children: [
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-10y8851`,
                      "data-framer-name": `Hero`,
                      id: Oe,
                      layout: H,
                      ref: ke,
                      children: /*#__PURE__*/ d(`div`, {
                        className: `framer-983sy2`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ u(`div`, {
                          className: `framer-1uhujjy`,
                          "data-border": !0,
                          "data-framer-name": `Hero Frame`,
                          children: [
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-1l1jtnk`,
                              "data-framer-name": `Hero Grid Bg`,
                              children: /*#__PURE__*/ d(j, {
                                children: /*#__PURE__*/ d(O, {
                                  className: `framer-1rhpkh7-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  nodeId: `hMfWxJTwN`,
                                  scopeId: `BKKnr2pbk`,
                                  children: /*#__PURE__*/ d(ot, {
                                    fill: !1,
                                    height: `100%`,
                                    id: `hMfWxJTwN`,
                                    layoutId: `hMfWxJTwN`,
                                    mask: `top-right`,
                                    pitch: 32,
                                    style: { height: `100%`, width: `100%` },
                                    surface: `light`,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ u(`div`, {
                              className: `framer-x73ucb`,
                              "data-framer-name": `Hero Grid`,
                              children: [
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-1t5a0lj`,
                                  "data-framer-name": `Aside`,
                                  children: [
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-vuamk`,
                                      "data-framer-name": `Breadcrumb`,
                                      children: [
                                        /*#__PURE__*/ d(ee, {
                                          links: [
                                            {
                                              href: { webPageId: `OovQgLAR0` },
                                              implicitPathVariables: void 0,
                                            },
                                            {
                                              href: { webPageId: `OovQgLAR0` },
                                              implicitPathVariables: void 0,
                                            },
                                            {
                                              href: { webPageId: `OovQgLAR0` },
                                              implicitPathVariables: void 0,
                                            },
                                          ],
                                          children: (e) =>
                                            /*#__PURE__*/ d(j, {
                                              height: 15,
                                              children: /*#__PURE__*/ d(O, {
                                                className: `framer-1fgoizx-container`,
                                                nodeId: `cHkVJqF7f`,
                                                scopeId: `BKKnr2pbk`,
                                                children: /*#__PURE__*/ d(I, {
                                                  breakpoint: V,
                                                  overrides: {
                                                    A2u9AIIKh: { B09Li8G5L: e[2] },
                                                    jkIPwhb0N: { B09Li8G5L: e[1] },
                                                  },
                                                  children: /*#__PURE__*/ d(J, {
                                                    B09Li8G5L: e[0],
                                                    height: `100%`,
                                                    id: `cHkVJqF7f`,
                                                    layoutId: `cHkVJqF7f`,
                                                    width: `100%`,
                                                    Xixt9opy_: `Blog`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        }),
                                        /*#__PURE__*/ d(F, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `/`,
                                            }),
                                          }),
                                          className: `framer-1y44ylz`,
                                          "data-framer-name": `Separator`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ d(F, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `How we trace two billion runs a month`,
                                            }),
                                          }),
                                          className: `framer-1j6jhpt`,
                                          "data-framer-name": `Title`,
                                          fonts: [`Inter`],
                                          text: w,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ d(`div`, {
                                      className: `framer-1khaw1m`,
                                      "data-framer-name": `Eyebrow`,
                                      children: /*#__PURE__*/ d(j, {
                                        children: /*#__PURE__*/ d(O, {
                                          className: `framer-12gkahh-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `MHtYc8yK9`,
                                          scopeId: `BKKnr2pbk`,
                                          children: /*#__PURE__*/ d(K, {
                                            arrow: !1,
                                            cube: !0,
                                            dot: !1,
                                            height: `100%`,
                                            id: `MHtYc8yK9`,
                                            label: T,
                                            layoutId: `MHtYc8yK9`,
                                            surface: `light`,
                                            tone: `ink`,
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-1psd8qd`,
                                      "data-framer-name": `Post Facts`,
                                      children: [
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-1ikbsyi`,
                                          "data-border": !0,
                                          "data-framer-name": `Fact Published`,
                                          children: [
                                            /*#__PURE__*/ d(F, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-ibe48y`,
                                                  "data-styles-preset": `TepdACu8s`,
                                                  dir: `auto`,
                                                  children: `Published`,
                                                }),
                                              }),
                                              className: `framer-1pa0p3p`,
                                              "data-framer-name": `Published Label`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ d(F, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-ibe48y`,
                                                  "data-styles-preset": `TepdACu8s`,
                                                  dir: `auto`,
                                                  children: `September 24, 2026`,
                                                }),
                                              }),
                                              className: `framer-s4serh`,
                                              "data-framer-name": `Date`,
                                              fonts: [`Inter`],
                                              text: /*#__PURE__*/ d(`time`, {
                                                dateTime: E,
                                                children: Me,
                                              }),
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          ],
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-1lqi7k1`,
                                          "data-border": !0,
                                          "data-framer-name": `Fact Read Time`,
                                          children: [
                                            /*#__PURE__*/ d(F, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ d(i, {
                                                children: /*#__PURE__*/ d(`p`, {
                                                  className: `framer-styles-preset-ibe48y`,
                                                  "data-styles-preset": `TepdACu8s`,
                                                  dir: `auto`,
                                                  children: `Read time`,
                                                }),
                                              }),
                                              className: `framer-sked12`,
                                              "data-framer-name": `Read Time Label`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                            /*#__PURE__*/ u(`div`, {
                                              className: `framer-1elxy7z`,
                                              "data-framer-name": `Read Time Group`,
                                              children: [
                                                /*#__PURE__*/ d(F, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ d(i, {
                                                    children: /*#__PURE__*/ d(`p`, {
                                                      className: `framer-styles-preset-ibe48y`,
                                                      "data-styles-preset": `TepdACu8s`,
                                                      dir: `auto`,
                                                      children: `9`,
                                                    }),
                                                  }),
                                                  className: `framer-1o281mr`,
                                                  "data-framer-name": `Read time`,
                                                  fonts: [`Inter`],
                                                  text: U,
                                                  verticalAlignment: `top`,
                                                  withExternalLayout: !0,
                                                }),
                                                /*#__PURE__*/ d(F, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ d(i, {
                                                    children: /*#__PURE__*/ d(`p`, {
                                                      className: `framer-styles-preset-ibe48y`,
                                                      "data-styles-preset": `TepdACu8s`,
                                                      dir: `auto`,
                                                      children: `min`,
                                                    }),
                                                  }),
                                                  className: `framer-on4k8q`,
                                                  "data-framer-name": `Read Time Unit`,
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
                                /*#__PURE__*/ u(`div`, {
                                  className: `framer-5rtby3`,
                                  "data-framer-name": `Body`,
                                  children: [
                                    /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-d6ntdm-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `oO7x8s6Q_`,
                                        scopeId: `BKKnr2pbk`,
                                        children: /*#__PURE__*/ d(q, {
                                          align: `left`,
                                          delay: 0,
                                          height: `100%`,
                                          id: `oO7x8s6Q_`,
                                          layoutId: `oO7x8s6Q_`,
                                          maxCh: 20,
                                          muted: ``,
                                          reveal: `load`,
                                          size: `h1`,
                                          style: { width: `100%` },
                                          surface: `light`,
                                          tag: `h1`,
                                          text: w,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ u(`div`, {
                                      className: `framer-1a0h2r0`,
                                      "data-framer-name": `Lead Row`,
                                      children: [
                                        /*#__PURE__*/ d(F, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-kfwrcf`,
                                              "data-styles-preset": `KVzea2KJ1`,
                                              dir: `auto`,
                                              children: `Inside the pipeline that stores inputs, outputs and timings for every block, and opens a 30-day trace in under 200 ms.`,
                                            }),
                                          }),
                                          className: `framer-1y77unv`,
                                          "data-framer-name": `Excerpt`,
                                          fonts: [`Inter`],
                                          text: D,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ u(`div`, {
                                          className: `framer-3c82ez`,
                                          "data-framer-name": `Author`,
                                          children: [
                                            /*#__PURE__*/ d(`div`, {
                                              className: `framer-1jviq84`,
                                              "data-border": !0,
                                              "data-framer-name": `Avatar`,
                                              children: /*#__PURE__*/ d(F, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ d(i, {
                                                  children: /*#__PURE__*/ d(`p`, {
                                                    className: `framer-styles-preset-9upbe2`,
                                                    "data-styles-preset": `rfpt0NIX_`,
                                                    dir: `auto`,
                                                    children: `MW`,
                                                  }),
                                                }),
                                                className: `framer-1o1qmdk`,
                                                "data-framer-name": `Author initials`,
                                                fonts: [`Inter`],
                                                text: P,
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            }),
                                            /*#__PURE__*/ u(`div`, {
                                              className: `framer-17i4kve`,
                                              "data-framer-name": `Author Text`,
                                              children: [
                                                /*#__PURE__*/ d(F, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ d(i, {
                                                    children: /*#__PURE__*/ d(`p`, {
                                                      className: `framer-styles-preset-3xj0m6`,
                                                      "data-styles-preset": `wlcrRFIeU`,
                                                      dir: `auto`,
                                                      children: `Maarten de Wit`,
                                                    }),
                                                  }),
                                                  className: `framer-9c6lrg`,
                                                  "data-framer-name": `Author name`,
                                                  fonts: [`Inter`],
                                                  text: k,
                                                  verticalAlignment: `top`,
                                                  withExternalLayout: !0,
                                                }),
                                                /*#__PURE__*/ d(F, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ d(i, {
                                                    children: /*#__PURE__*/ d(`p`, {
                                                      className: `framer-styles-preset-191z4x6`,
                                                      "data-styles-preset": `M6U_K5mci`,
                                                      dir: `auto`,
                                                      children: `Engineering lead, Tracing`,
                                                    }),
                                                  }),
                                                  className: `framer-18gvrup`,
                                                  "data-framer-name": `Author role`,
                                                  fonts: [`Inter`],
                                                  text: M,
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
                            /*#__PURE__*/ d(`div`, {
                              className: `framer-ds1v95`,
                              "data-framer-name": `Cover Row`,
                              children: /*#__PURE__*/ d(`div`, {
                                className: `framer-2wmt0u`,
                                "data-border": !0,
                                "data-framer-name": `Cover (CityArt seed ← Cover seed)`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1trqxde-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `ZBWew2_Pj`,
                                    scopeId: `BKKnr2pbk`,
                                    children: /*#__PURE__*/ d(I, {
                                      breakpoint: V,
                                      overrides: {
                                        A2u9AIIKh: { maxSize: 0, ratio: `4:3`, scale: 62 },
                                      },
                                      children: /*#__PURE__*/ d(G, {
                                        background: !0,
                                        height: `100%`,
                                        id: `ZBWew2_Pj`,
                                        layoutId: `ZBWew2_Pj`,
                                        lift: 0,
                                        maxSize: 352,
                                        ratio: `21:9`,
                                        scale: 36,
                                        seed: ae,
                                        style: { width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                              }),
                            }),
                          ],
                        }),
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-1p48i32`,
                      "data-border": !0,
                      "data-framer-name": `Post Body`,
                      id: Ne,
                      layout: H,
                      ref: Pe,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-hzncue`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-10wshlq`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-125mbq9-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `EtHHYIgZH`,
                                scopeId: `BKKnr2pbk`,
                                children: /*#__PURE__*/ d(W, {
                                  height: `100%`,
                                  id: `EtHHYIgZH`,
                                  label: `Article`,
                                  layoutId: `EtHHYIgZH`,
                                  number: 1,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ u(`div`, {
                            className: `framer-16puj1k`,
                            "data-framer-name": `Split`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-6rbfsg`,
                                "data-framer-name": `Side`,
                                children: [
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-f0bt59`,
                                    "data-framer-name": `TOC`,
                                    children: [
                                      /*#__PURE__*/ d(F, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `On this page`,
                                          }),
                                        }),
                                        className: `framer-10hqnrs`,
                                        "data-framer-name": `TOC Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1a8ron6`,
                                        "data-framer-name": `Toc Holder`,
                                        children: /*#__PURE__*/ d(j, {
                                          children: /*#__PURE__*/ d(O, {
                                            className: `framer-12cktvo-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `zw_XsE9oL`,
                                            scopeId: `BKKnr2pbk`,
                                            children: /*#__PURE__*/ d(Y, {
                                              height: `100%`,
                                              id: `zw_XsE9oL`,
                                              layoutId: `zw_XsE9oL`,
                                              offset: 64,
                                              style: { width: `100%` },
                                              target: `Article`,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-2d45c6`,
                                    "data-framer-name": `Share`,
                                    children: [
                                      /*#__PURE__*/ d(F, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ d(i, {
                                          children: /*#__PURE__*/ d(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Share`,
                                          }),
                                        }),
                                        className: `framer-15ubcqm`,
                                        "data-framer-name": `Share Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-164uhxw`,
                                        "data-framer-name": `Share Holder`,
                                        children: /*#__PURE__*/ d(j, {
                                          children: /*#__PURE__*/ d(O, {
                                            className: `framer-1j8aqj5-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `HdFLc81kj`,
                                            scopeId: `BKKnr2pbk`,
                                            children: /*#__PURE__*/ d(Z, {
                                              emailLabel: `Email`,
                                              height: `100%`,
                                              id: `HdFLc81kj`,
                                              layoutId: `HdFLc81kj`,
                                              linkedinLabel: `LinkedIn`,
                                              newTab: !0,
                                              siteName: `Clockout`,
                                              title: w,
                                              width: `100%`,
                                              xLabel: `X`,
                                            }),
                                          }),
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1ipxlb5`,
                                "data-framer-name": `Main`,
                                children: [
                                  /*#__PURE__*/ d(F, {
                                    __fromCanvasComponent: !0,
                                    children: L,
                                    className: `framer-rpey63`,
                                    "data-framer-name": `Article`,
                                    fonts: [`Inter`],
                                    stylesPresetsClassNames: {
                                      a: `framer-styles-preset-1qvcccl`,
                                      h1: `framer-styles-preset-3wxbl3`,
                                      h2: `framer-styles-preset-1grkz0y`,
                                      h3: `framer-styles-preset-18twawo`,
                                      p: `framer-styles-preset-5sz11l`,
                                    },
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ u(`div`, {
                                    className: `framer-zr0n5s`,
                                    "data-border": !0,
                                    "data-framer-name": `Author Bio Box`,
                                    children: [
                                      /*#__PURE__*/ d(`div`, {
                                        className: `framer-1894miq`,
                                        "data-border": !0,
                                        "data-framer-name": `Avatar`,
                                        children: /*#__PURE__*/ d(F, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ d(i, {
                                            children: /*#__PURE__*/ d(`p`, {
                                              className: `framer-styles-preset-9upbe2`,
                                              "data-styles-preset": `rfpt0NIX_`,
                                              dir: `auto`,
                                              children: `MW`,
                                            }),
                                          }),
                                          className: `framer-1bxmomh`,
                                          "data-framer-name": `Author initials`,
                                          fonts: [`Inter`],
                                          text: P,
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ u(`div`, {
                                        className: `framer-1r3ewuj`,
                                        "data-framer-name": `Bio Body`,
                                        children: [
                                          /*#__PURE__*/ u(`div`, {
                                            className: `framer-n5wlpa`,
                                            "data-framer-name": `Name Role`,
                                            children: [
                                              /*#__PURE__*/ d(F, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ d(i, {
                                                  children: /*#__PURE__*/ d(`p`, {
                                                    className: `framer-styles-preset-3xj0m6`,
                                                    "data-styles-preset": `wlcrRFIeU`,
                                                    dir: `auto`,
                                                    children: `Maarten de Wit`,
                                                  }),
                                                }),
                                                className: `framer-jsfvp4`,
                                                "data-framer-name": `Author name`,
                                                fonts: [`Inter`],
                                                text: k,
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                              /*#__PURE__*/ d(F, {
                                                __fromCanvasComponent: !0,
                                                children: /*#__PURE__*/ d(i, {
                                                  children: /*#__PURE__*/ d(`p`, {
                                                    className: `framer-styles-preset-191z4x6`,
                                                    "data-styles-preset": `M6U_K5mci`,
                                                    dir: `auto`,
                                                    children: `Engineering lead, Tracing`,
                                                  }),
                                                }),
                                                className: `framer-10cufy8`,
                                                "data-framer-name": `Author role`,
                                                fonts: [`Inter`],
                                                text: M,
                                                verticalAlignment: `top`,
                                                withExternalLayout: !0,
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ d(F, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ d(i, {
                                              children: /*#__PURE__*/ d(`p`, {
                                                className: `framer-styles-preset-17mh7rp`,
                                                "data-styles-preset": `n2aszMrrn`,
                                                dir: `auto`,
                                                children: `Maarten leads the team that owns traces, replay and the run inspector. Before Tessel he worked on payment ledgers at a Dutch bank, which is where he learned to keep every record.`,
                                              }),
                                            }),
                                            className: `framer-jxgzai`,
                                            "data-framer-name": `Author bio`,
                                            fonts: [`Inter`],
                                            text: ve,
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          /*#__PURE__*/ d(ee, {
                                            links: [
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                              {
                                                href: { webPageId: `OovQgLAR0` },
                                                implicitPathVariables: void 0,
                                              },
                                            ],
                                            children: (e) =>
                                              /*#__PURE__*/ d(j, {
                                                height: 26,
                                                children: /*#__PURE__*/ d(O, {
                                                  className: `framer-1npivib-container`,
                                                  nodeId: `VY2pd3PAt`,
                                                  scopeId: `BKKnr2pbk`,
                                                  children: /*#__PURE__*/ d(I, {
                                                    breakpoint: V,
                                                    overrides: {
                                                      A2u9AIIKh: { gZJGtUYMZ: e[2] },
                                                      jkIPwhb0N: { gZJGtUYMZ: e[1] },
                                                    },
                                                    children: /*#__PURE__*/ d(bt, {
                                                      ffq4RosAL: !0,
                                                      Gc9K2AriI: !1,
                                                      gZJGtUYMZ: e[0],
                                                      height: `100%`,
                                                      id: `VY2pd3PAt`,
                                                      layoutId: `VY2pd3PAt`,
                                                      Mgx_7qFMr: `More practical fixes`,
                                                      variant: Q(`QU2yJRmVf`),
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
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-u57fuz`,
                      "data-framer-name": `Post CTA`,
                      layout: H,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-18axjc3`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(F, {
                            __fromCanvasComponent: !0,
                            children: /*#__PURE__*/ d(i, {
                              children: /*#__PURE__*/ d(`p`, {
                                className: `framer-styles-preset-kfwrcf`,
                                "data-styles-preset": `KVzea2KJ1`,
                                dir: `auto`,
                                children: `Ready when you are. Start with the free look — one hour, a written list, no pitch.`,
                              }),
                            }),
                            className: `framer-1kmqhqf`,
                            fonts: [`Inter`],
                            verticalAlignment: `top`,
                            withExternalLayout: !0,
                          }),
                          /*#__PURE__*/ d(ee, {
                            links: [
                              { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                              { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                            ],
                            children: (e) =>
                              /*#__PURE__*/ d(j, {
                                children: /*#__PURE__*/ d(O, {
                                  className: `framer-izl6g1-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  nodeId: `WffsJNlmv`,
                                  scopeId: `BKKnr2pbk`,
                                  children: /*#__PURE__*/ d(I, {
                                    breakpoint: V,
                                    overrides: {
                                      A2u9AIIKh: { link: e[2] },
                                      jkIPwhb0N: { link: e[1] },
                                    },
                                    children: /*#__PURE__*/ d(De, {
                                      arrow: !1,
                                      fill: !1,
                                      height: `100%`,
                                      id: `WffsJNlmv`,
                                      label: `Find my bottleneck`,
                                      layoutId: `WffsJNlmv`,
                                      link: e[0],
                                      newTab: !1,
                                      submit: !1,
                                      surface: `light`,
                                      variant: Q(`primary`),
                                      visual: !1,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-dbx686`,
                      "data-border": !0,
                      "data-framer-name": `Keep Reading`,
                      id: Ie,
                      layout: H,
                      ref: Le,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-ulygas`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1ceqq0v`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-1bmk1j8-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `M2Pxbii07`,
                                scopeId: `BKKnr2pbk`,
                                children: /*#__PURE__*/ d(W, {
                                  height: `100%`,
                                  id: `M2Pxbii07`,
                                  label: `Keep reading`,
                                  layoutId: `M2Pxbii07`,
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
                            className: `framer-jk5l5y`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-1iogoab`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-1ezl346-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `jL1153q6m`,
                                    scopeId: `BKKnr2pbk`,
                                    children: /*#__PURE__*/ d(K, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `jL1153q6m`,
                                      label: `Keep reading`,
                                      layoutId: `jL1153q6m`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ d(`div`, {
                                className: `framer-mgc8vs`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ d(j, {
                                  children: /*#__PURE__*/ d(O, {
                                    className: `framer-xzzlzw-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `uIMvcnHr1`,
                                    scopeId: `BKKnr2pbk`,
                                    children: /*#__PURE__*/ d(q, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `uIMvcnHr1`,
                                      layoutId: `uIMvcnHr1`,
                                      maxCh: 0,
                                      muted: `the next bottleneck.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Keep solving`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-1re2k4f`,
                            "data-framer-name": `Related Posts [cards]`,
                            children: /*#__PURE__*/ d(pe, {
                              children: /*#__PURE__*/ d(An, {
                                query: kn(R),
                                children: (e, t, n) =>
                                  /*#__PURE__*/ d(c, {
                                    children: e?.map(
                                      (
                                        {
                                          "dTVpH1Em6.qCkd8NpJS": e,
                                          AJk3paAHO: t,
                                          G1HJN6g_c: n,
                                          gzpYpat7h: r,
                                          id: a,
                                          QeMLv24w3: o,
                                          QfkKNzS04: s,
                                          rcn52YV98: c,
                                        },
                                        l
                                      ) => {
                                        ((t ??= ``),
                                          (c ??= 0),
                                          (e ??= ``),
                                          (r ??= 0),
                                          (n ??= ``),
                                          (s ??= ``));
                                        let f = On(r),
                                          p = Dn(o, je);
                                        return /*#__PURE__*/ d(
                                          v,
                                          {
                                            id: `WDWZDEWrA-${a}`,
                                            children: /*#__PURE__*/ d(re.Provider, {
                                              value: { AJk3paAHO: t },
                                              children: /*#__PURE__*/ d(ce, {
                                                href: {
                                                  pathVariables: { AJk3paAHO: t },
                                                  webPageId: `BKKnr2pbk`,
                                                },
                                                motionChild: !0,
                                                nodeId: `i8IUg1uuF`,
                                                scopeId: `BKKnr2pbk`,
                                                children: /*#__PURE__*/ d(g.a, {
                                                  className: `framer-crnqdu framer-jo9qqy`,
                                                  children: /*#__PURE__*/ u(`div`, {
                                                    className: `framer-20xdbt`,
                                                    "data-border": !0,
                                                    "data-framer-name": `Post Template`,
                                                    children: [
                                                      /*#__PURE__*/ d(`div`, {
                                                        className: `framer-ppckk1`,
                                                        "data-framer-name": `Slab`,
                                                        children: /*#__PURE__*/ d(j, {
                                                          children: /*#__PURE__*/ d(O, {
                                                            className: `framer-1wc0cdp-container`,
                                                            "data-code-component-plugin-id": `mcp001`,
                                                            isAuthoredByUser: !0,
                                                            nodeId: `aDQNhLjHf`,
                                                            scopeId: `BKKnr2pbk`,
                                                            children: /*#__PURE__*/ d(Ke, {
                                                              featured: !1,
                                                              height: `100%`,
                                                              id: `aDQNhLjHf`,
                                                              layoutId: `aDQNhLjHf`,
                                                              style: {
                                                                height: `100%`,
                                                                width: `100%`,
                                                              },
                                                              width: `100%`,
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                      /*#__PURE__*/ d(`div`, {
                                                        className: `framer-1f9jco7`,
                                                        "data-border": !0,
                                                        "data-framer-name": `Art`,
                                                        children: /*#__PURE__*/ d(j, {
                                                          children: /*#__PURE__*/ d(O, {
                                                            className: `framer-1cpklvh-container`,
                                                            "data-code-component-plugin-id": `mcp001`,
                                                            isAuthoredByUser: !0,
                                                            nodeId: `avvdMBDW4`,
                                                            scopeId: `BKKnr2pbk`,
                                                            children: /*#__PURE__*/ d(G, {
                                                              background: !0,
                                                              height: `100%`,
                                                              id: `avvdMBDW4`,
                                                              layoutId: `avvdMBDW4`,
                                                              lift: 6,
                                                              maxSize: 0,
                                                              ratio: `16:10`,
                                                              scale: 58,
                                                              seed: c,
                                                              style: { width: `100%` },
                                                              width: `100%`,
                                                            }),
                                                          }),
                                                        }),
                                                      }),
                                                      /*#__PURE__*/ u(`div`, {
                                                        className: `framer-1fcqted`,
                                                        "data-framer-name": `Card Body`,
                                                        children: [
                                                          /*#__PURE__*/ u(`div`, {
                                                            className: `framer-1vo71yp`,
                                                            "data-framer-name": `Meta`,
                                                            children: [
                                                              /*#__PURE__*/ d(F, {
                                                                __fromCanvasComponent: !0,
                                                                children: /*#__PURE__*/ d(i, {
                                                                  children: /*#__PURE__*/ d(`p`, {
                                                                    className: `framer-styles-preset-191z4x6`,
                                                                    "data-styles-preset": `M6U_K5mci`,
                                                                    dir: `auto`,
                                                                    children: `Engineering`,
                                                                  }),
                                                                }),
                                                                className: `framer-y9rk6n`,
                                                                "data-framer-name": `Category`,
                                                                fonts: [`Inter`],
                                                                text: e,
                                                                verticalAlignment: `top`,
                                                                withExternalLayout: !0,
                                                              }),
                                                              /*#__PURE__*/ u(`div`, {
                                                                className: `framer-123sfj9`,
                                                                "data-framer-name": `Read Time Group`,
                                                                children: [
                                                                  /*#__PURE__*/ d(F, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: /*#__PURE__*/ d(i, {
                                                                      children: /*#__PURE__*/ d(
                                                                        `p`,
                                                                        {
                                                                          className: `framer-styles-preset-191z4x6`,
                                                                          "data-styles-preset": `M6U_K5mci`,
                                                                          dir: `auto`,
                                                                          children: `5`,
                                                                        }
                                                                      ),
                                                                    }),
                                                                    className: `framer-syiw8q`,
                                                                    "data-framer-name": `Read time`,
                                                                    fonts: [`Inter`],
                                                                    text: f,
                                                                    verticalAlignment: `top`,
                                                                    withExternalLayout: !0,
                                                                  }),
                                                                  /*#__PURE__*/ d(F, {
                                                                    __fromCanvasComponent: !0,
                                                                    children: /*#__PURE__*/ d(i, {
                                                                      children: /*#__PURE__*/ d(
                                                                        `p`,
                                                                        {
                                                                          className: `framer-styles-preset-191z4x6`,
                                                                          "data-styles-preset": `M6U_K5mci`,
                                                                          dir: `auto`,
                                                                          children: `min read`,
                                                                        }
                                                                      ),
                                                                    }),
                                                                    className: `framer-1yrnjgr`,
                                                                    "data-framer-name": `Read Time Unit`,
                                                                    fonts: [`Inter`],
                                                                    verticalAlignment: `top`,
                                                                    withExternalLayout: !0,
                                                                  }),
                                                                ],
                                                              }),
                                                            ],
                                                          }),
                                                          /*#__PURE__*/ d(F, {
                                                            __fromCanvasComponent: !0,
                                                            children: /*#__PURE__*/ d(i, {
                                                              children: /*#__PURE__*/ d(`h3`, {
                                                                className: `framer-styles-preset-wbw1g8`,
                                                                "data-styles-preset": `d_Tik348W`,
                                                                dir: `auto`,
                                                                children: `Replaying last week before you ship`,
                                                              }),
                                                            }),
                                                            className: `framer-fsp8es`,
                                                            "data-framer-name": `Title`,
                                                            fonts: [`Inter`],
                                                            text: n,
                                                            verticalAlignment: `top`,
                                                            withExternalLayout: !0,
                                                          }),
                                                          /*#__PURE__*/ d(F, {
                                                            __fromCanvasComponent: !0,
                                                            children: /*#__PURE__*/ d(i, {
                                                              children: /*#__PURE__*/ d(`p`, {
                                                                className: `framer-styles-preset-17mh7rp`,
                                                                "data-styles-preset": `n2aszMrrn`,
                                                                dir: `auto`,
                                                                children: `How replay runs a draft workflow against seven days of real events and shows the diff before anything reaches production.`,
                                                              }),
                                                            }),
                                                            className: `framer-1e2gsj8`,
                                                            "data-framer-name": `Excerpt`,
                                                            fonts: [`Inter`],
                                                            text: s,
                                                            verticalAlignment: `top`,
                                                            withExternalLayout: !0,
                                                          }),
                                                          /*#__PURE__*/ d(F, {
                                                            __fromCanvasComponent: !0,
                                                            children: /*#__PURE__*/ d(i, {
                                                              children: /*#__PURE__*/ d(`p`, {
                                                                className: `framer-styles-preset-191z4x6`,
                                                                "data-styles-preset": `M6U_K5mci`,
                                                                dir: `auto`,
                                                                children: `August 14, 2026`,
                                                              }),
                                                            }),
                                                            className: `framer-cl2pui`,
                                                            "data-framer-name": `Date`,
                                                            fonts: [`Inter`],
                                                            text: /*#__PURE__*/ d(`time`, {
                                                              dateTime: o,
                                                              children: p,
                                                            }),
                                                            verticalAlignment: `top`,
                                                            withExternalLayout: !0,
                                                          }),
                                                        ],
                                                      }),
                                                    ],
                                                  }),
                                                }),
                                              }),
                                            }),
                                          },
                                          a
                                        );
                                      }
                                    ),
                                  }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ d(g.div, {
                      className: `framer-wqdg4n`,
                      "data-border": !0,
                      "data-framer-name": `Newsletter`,
                      id: Re,
                      layout: H,
                      ref: ze,
                      children: /*#__PURE__*/ u(`div`, {
                        className: `framer-jf7y3w`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ d(`div`, {
                            className: `framer-74v9wn`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ d(j, {
                              children: /*#__PURE__*/ d(O, {
                                className: `framer-1atjmjb-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `ztdzHStLi`,
                                scopeId: `BKKnr2pbk`,
                                children: /*#__PURE__*/ d(W, {
                                  height: `100%`,
                                  id: `ztdzHStLi`,
                                  label: `Newsletter`,
                                  layoutId: `ztdzHStLi`,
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
                            className: `framer-4xl6d3`,
                            "data-framer-name": `Newsletter Grid`,
                            children: [
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-1ub32dr`,
                                "data-framer-name": `News Copy`,
                                children: [
                                  /*#__PURE__*/ d(`div`, {
                                    className: `framer-1nimucf`,
                                    "data-framer-name": `Head Aside [reveal]`,
                                    children: /*#__PURE__*/ d(j, {
                                      children: /*#__PURE__*/ d(O, {
                                        className: `framer-131sthy-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `ax0ktwbcr`,
                                        scopeId: `BKKnr2pbk`,
                                        children: /*#__PURE__*/ d(K, {
                                          arrow: !1,
                                          cube: !0,
                                          dot: !1,
                                          height: `100%`,
                                          id: `ax0ktwbcr`,
                                          label: `Newsletter`,
                                          layoutId: `ax0ktwbcr`,
                                          surface: `light`,
                                          tone: `ink`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ d(j, {
                                    children: /*#__PURE__*/ d(O, {
                                      className: `framer-1jgugkv-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `cXXVG2izq`,
                                      scopeId: `BKKnr2pbk`,
                                      children: /*#__PURE__*/ d(q, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `cXXVG2izq`,
                                        layoutId: `cXXVG2izq`,
                                        maxCh: 0,
                                        muted: `Less hype. Less busywork.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `One useful note a month.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ u(`div`, {
                                className: `framer-15z5wip`,
                                "data-framer-name": `News Form`,
                                children: [
                                  /*#__PURE__*/ d(ue, {
                                    className: `framer-10eteq2`,
                                    "data-framer-name": `Newsletter Form`,
                                    nodeId: `wY7rMEf9A`,
                                    children: (e) =>
                                      /*#__PURE__*/ u(c, {
                                        children: [
                                          /*#__PURE__*/ u(`label`, {
                                            className: `framer-okxru`,
                                            "data-framer-name": `Email Field`,
                                            children: [
                                              /*#__PURE__*/ d(ge, {
                                                className: `framer-vs5hnn`,
                                                inputName: `email`,
                                                placeholder: `you@company.com`,
                                                required: !0,
                                                type: `email`,
                                              }),
                                              /*#__PURE__*/ d(`div`, {
                                                className: `framer-1m146tx`,
                                                "data-framer-name": `Screen Reader Label`,
                                                children: /*#__PURE__*/ d(F, {
                                                  __fromCanvasComponent: !0,
                                                  children: /*#__PURE__*/ d(i, {
                                                    children: /*#__PURE__*/ d(`p`, {
                                                      className: `framer-styles-preset-191z4x6`,
                                                      "data-styles-preset": `M6U_K5mci`,
                                                      dir: `auto`,
                                                      children: `Email address`,
                                                    }),
                                                  }),
                                                  className: `framer-1x0w3by`,
                                                  fonts: [`Inter`],
                                                  verticalAlignment: `top`,
                                                  withExternalLayout: !0,
                                                }),
                                              }),
                                            ],
                                          }),
                                          /*#__PURE__*/ d(j, {
                                            height: 50,
                                            children: /*#__PURE__*/ d(O, {
                                              className: `framer-1g1dlxo-container`,
                                              nodeId: `SIVV37XlQ`,
                                              scopeId: `BKKnr2pbk`,
                                              children: /*#__PURE__*/ d(Ae, {
                                                co7q_5_Rb: `You’re on the list.`,
                                                FrZgqalyU: `Send me the notes`,
                                                height: `100%`,
                                                id: `SIVV37XlQ`,
                                                layoutId: `SIVV37XlQ`,
                                                OSVkVBBaq: !1,
                                                OvNTNz99o: !1,
                                                SCakkarQz: `Look for the next monthly note in your inbox.`,
                                                type: `submit`,
                                                variant: jn(
                                                  e,
                                                  {
                                                    error: `hspU4LX80`,
                                                    pending: `OLNPAcn2B`,
                                                    success: `VKN56e7jR`,
                                                  },
                                                  Q(`OAeGgQMx2`)
                                                ),
                                                width: `100%`,
                                              }),
                                            }),
                                          }),
                                        ],
                                      }),
                                  }),
                                  /*#__PURE__*/ d(F, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ d(i, {
                                      children: /*#__PURE__*/ d(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `One useful email a month · Leave in one click`,
                                      }),
                                    }),
                                    className: `framer-1uk1v38`,
                                    "data-framer-name": `Note`,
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
                    }),
                  ],
                }),
                /*#__PURE__*/ d(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Ln = [
        `.framer-7T6ae.framer-jo9qqy, .framer-7T6ae .framer-jo9qqy { display: block; }`,
        `.framer-7T6ae.framer-20up84 { align-content: center; align-items: center; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1280px; }`,
        `.framer-7T6ae .framer-10y8851 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-7T6ae .framer-983sy2 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1uhujjy { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 96px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1l1jtnk { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; max-width: 736px; padding: 0px; position: absolute; right: 0px; top: 0px; width: 62%; }`,
        `.framer-7T6ae .framer-1rhpkh7-container, .framer-7T6ae .framer-1wc0cdp-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-x73ucb { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 52px; height: min-content; justify-content: flex-start; padding: 0px 43px 80px 43px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-7T6ae .framer-1t5a0lj { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-vuamk { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-7T6ae .framer-1fgoizx-container, .framer-7T6ae .framer-12gkahh-container, .framer-7T6ae .framer-1npivib-container, .framer-7T6ae .framer-izl6g1-container, .framer-7T6ae .framer-1ezl346-container, .framer-7T6ae .framer-131sthy-container, .framer-7T6ae .framer-1g1dlxo-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-7T6ae .framer-1y44ylz, .framer-7T6ae .framer-1j6jhpt, .framer-7T6ae .framer-1pa0p3p, .framer-7T6ae .framer-s4serh, .framer-7T6ae .framer-sked12, .framer-7T6ae .framer-1o281mr, .framer-7T6ae .framer-on4k8q, .framer-7T6ae .framer-1o1qmdk, .framer-7T6ae .framer-9c6lrg, .framer-7T6ae .framer-18gvrup, .framer-7T6ae .framer-10hqnrs, .framer-7T6ae .framer-15ubcqm, .framer-7T6ae .framer-1bxmomh, .framer-7T6ae .framer-jsfvp4, .framer-7T6ae .framer-10cufy8, .framer-7T6ae .framer-y9rk6n, .framer-7T6ae .framer-syiw8q, .framer-7T6ae .framer-1yrnjgr, .framer-7T6ae .framer-cl2pui, .framer-7T6ae .framer-1x0w3by { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-7T6ae .framer-1khaw1m { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-7T6ae .framer-1psd8qd { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 288px; padding: 0px; position: relative; width: 224px; }`,
        `.framer-7T6ae .framer-1ikbsyi { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 12px 0px 12px 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1lqi7k1 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 12px 0px 12px 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1elxy7z, .framer-7T6ae .framer-123sfj9 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-7T6ae .framer-5rtby3 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-d6ntdm-container, .framer-7T6ae .framer-1trqxde-container, .framer-7T6ae .framer-125mbq9-container, .framer-7T6ae .framer-12cktvo-container, .framer-7T6ae .framer-1j8aqj5-container, .framer-7T6ae .framer-1bmk1j8-container, .framer-7T6ae .framer-xzzlzw-container, .framer-7T6ae .framer-1cpklvh-container, .framer-7T6ae .framer-1atjmjb-container, .framer-7T6ae .framer-1jgugkv-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1a0h2r0 { align-content: flex-end; align-items: flex-end; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1y77unv { flex: 1 0 0px; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7T6ae .framer-3c82ez { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-7T6ae .framer-1jviq84, .framer-7T6ae .framer-1894miq { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: var(--token-b2e2d002-7086-46e9-99c5-d6f79faefee4, #f5f5f3); border-bottom-left-radius: 50%; border-bottom-right-radius: 50%; border-top-left-radius: 50%; border-top-right-radius: 50%; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 44px; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 44px; will-change: var(--framer-will-change-override, transform); }`,
        `.framer-7T6ae .framer-17i4kve { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-7T6ae .framer-ds1v95 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 80px 43px 80px 43px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-2wmt0u { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1p48i32, .framer-7T6ae .framer-dbx686, .framer-7T6ae .framer-wqdg4n { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-7T6ae .framer-hzncue, .framer-7T6ae .framer-ulygas, .framer-7T6ae .framer-jf7y3w { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 40px 88px 40px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-10wshlq, .framer-7T6ae .framer-1ceqq0v, .framer-7T6ae .framer-74v9wn { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 2; }`,
        `.framer-7T6ae .framer-16puj1k { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-6rbfsg { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 40px; height: min-content; justify-content: flex-start; padding: 0px; position: sticky; top: 96px; width: 1px; }`,
        `.framer-7T6ae .framer-f0bt59, .framer-7T6ae .framer-2d45c6 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1a8ron6, .framer-7T6ae .framer-164uhxw, .framer-7T6ae .framer-1nimucf { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1ipxlb5 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-rpey63 { flex: none; height: auto; max-width: 672px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7T6ae .framer-zr0n5s { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; max-width: 672px; padding: 28px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1r3ewuj, .framer-7T6ae .framer-15z5wip { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-n5wlpa { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 2px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-jxgzai, .framer-7T6ae .framer-fsp8es, .framer-7T6ae .framer-1e2gsj8, .framer-7T6ae .framer-1uk1v38 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7T6ae .framer-u57fuz { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-18axjc3 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 20px; height: min-content; justify-content: flex-start; padding: 72px 40px 110px 40px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1kmqhqf { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: auto; word-break: break-word; word-wrap: break-word; }`,
        `.framer-7T6ae .framer-jk5l5y { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 0px 56px 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1iogoab { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-mgc8vs { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-1re2k4f { display: grid; flex: none; gap: 20px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-crnqdu { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; text-decoration: none; width: 100%; }`,
        `.framer-7T6ae .framer-20xdbt { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-ppckk1 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-7T6ae .framer-1f9jco7 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1fcqted { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 24px 24px 28px 24px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1vo71yp { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-4xl6d3 { align-content: flex-end; align-items: flex-end; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1ub32dr { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-10eteq2 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px; height: min-content; justify-content: flex-start; overflow: visible; padding: 12px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-okxru { align-content: flex-start; align-items: flex-start; display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 192px; padding: 0px; position: relative; width: 1px; }`,
        `.framer-7T6ae .framer-vs5hnn { --framer-input-background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); --framer-input-border-bottom-width: 1px; --framer-input-border-color: var(--token-8aa00a9d-5421-47e3-b168-a986f9632f46, rgba(11, 11, 13, 0.22)); --framer-input-border-left-width: 1px; --framer-input-border-right-width: 1px; --framer-input-border-style: solid; --framer-input-border-top-width: 1px; --framer-input-focused-border-color: var(--token-8f801016-5282-4f81-bf29-e1074c931887, #2337ff); --framer-input-focused-border-style: solid; --framer-input-focused-border-width: 2px; --framer-input-font-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-input-font-family: "Inter"; --framer-input-font-letter-spacing: 0em; --framer-input-font-line-height: 1.2em; --framer-input-font-size: 16px; --framer-input-font-weight: 400; --framer-input-icon-mask-image: none; --framer-input-padding: 14px; --framer-input-placeholder-color: var(--token-0749bdf3-01c4-4e8d-98f9-d517d7a449e6, #8d8d95); flex: none; height: 44px; position: relative; width: 100%; }`,
        `.framer-7T6ae .framer-1m146tx { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 1px; justify-content: flex-start; left: 0px; opacity: 0; overflow: var(--overflow-clip-fallback, clip); padding: 0px; position: absolute; top: 0px; width: 1px; }`,
        ...Ce,
        ...ct,
        ...ze,
        ...Je,
        ...nt,
        ...an,
        ...$t,
        ...Wt,
        ...Jt,
        ...gt,
        ...Re,
        ...we,
        `.framer-7T6ae[data-border="true"]::after, .framer-7T6ae [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1279.98px) { .framer-7T6ae.framer-20up84 { width: 810px; } .framer-7T6ae .framer-10y8851, .framer-7T6ae .framer-1p48i32, .framer-7T6ae .framer-dbx686, .framer-7T6ae .framer-wqdg4n { padding: 0px 23px 0px 23px; } .framer-7T6ae .framer-1uhujjy { padding: 57px 0px 0px 0px; } .framer-7T6ae .framer-x73ucb { gap: 32px; padding: 0px 26px 49px 26px; } .framer-7T6ae .framer-1a0h2r0 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; justify-content: flex-start; } .framer-7T6ae .framer-1y77unv, .framer-7T6ae .framer-1ipxlb5, .framer-7T6ae .framer-mgc8vs { flex: none; width: 100%; } .framer-7T6ae .framer-ds1v95 { padding: 49px 26px 49px 26px; } .framer-7T6ae .framer-hzncue, .framer-7T6ae .framer-ulygas, .framer-7T6ae .framer-jf7y3w { padding: 56px 26px 56px 26px; } .framer-7T6ae .framer-16puj1k { flex-direction: column; gap: 32px; } .framer-7T6ae .framer-6rbfsg { flex: none; position: relative; top: unset; width: 100%; } .framer-7T6ae .framer-18axjc3 { padding: 64px 24px 88px 24px; } .framer-7T6ae .framer-1kmqhqf { width: 100%; } .framer-7T6ae .framer-jk5l5y { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-7T6ae .framer-1iogoab { flex: none; width: 60%; } .framer-7T6ae .framer-1re2k4f { grid-template-columns: repeat(2, minmax(50px, 1fr)); }}`,
        `@media (max-width: 809.98px) { .framer-7T6ae.framer-20up84 { width: 390px; } .framer-7T6ae .framer-10y8851, .framer-7T6ae .framer-1p48i32, .framer-7T6ae .framer-dbx686, .framer-7T6ae .framer-wqdg4n { padding: 0px 16px 0px 16px; } .framer-7T6ae .framer-1uhujjy { padding: 56px 0px 0px 0px; } .framer-7T6ae .framer-x73ucb { gap: 32px; padding: 0px 16px 48px 16px; } .framer-7T6ae .framer-1t5a0lj { align-content: flex-start; align-items: flex-start; flex-direction: column; flex-wrap: nowrap; gap: 16px; justify-content: flex-start; } .framer-7T6ae .framer-vuamk { flex-wrap: wrap; width: 100%; } .framer-7T6ae .framer-1j6jhpt { flex: 1 0 0px; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; } .framer-7T6ae .framer-1psd8qd, .framer-7T6ae .framer-1kmqhqf { width: 100%; } .framer-7T6ae .framer-1a0h2r0 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; justify-content: flex-start; } .framer-7T6ae .framer-1y77unv, .framer-7T6ae .framer-1ipxlb5, .framer-7T6ae .framer-1r3ewuj, .framer-7T6ae .framer-mgc8vs, .framer-7T6ae .framer-1ub32dr, .framer-7T6ae .framer-15z5wip { flex: none; width: 100%; } .framer-7T6ae .framer-ds1v95 { padding: 48px 16px 48px 16px; } .framer-7T6ae .framer-hzncue, .framer-7T6ae .framer-ulygas, .framer-7T6ae .framer-jf7y3w { padding: 56px 16px 56px 16px; } .framer-7T6ae .framer-16puj1k { flex-direction: column; gap: 32px; } .framer-7T6ae .framer-6rbfsg { flex: none; position: relative; top: unset; width: 100%; } .framer-7T6ae .framer-zr0n5s { flex-direction: column; padding: 20px; } .framer-7T6ae .framer-18axjc3 { padding: 56px 16px 80px 16px; } .framer-7T6ae .framer-jk5l5y { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-7T6ae .framer-1iogoab { flex: none; width: 60%; } .framer-7T6ae .framer-1re2k4f { grid-template-columns: repeat(1, minmax(50px, 1fr)); } .framer-7T6ae .framer-4xl6d3 { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; }}`,
      ]),
      ($ = L(In, Ln, `framer-7T6ae`)),
      ($.displayName = `Blog post`),
      ($.defaultProps = { height: 6687, width: 1280 }),
      C(
        $,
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
          ...cn,
          ...ln,
          ...un,
          ...dn,
          ...fn,
          ...pn,
          ...mn,
          ...hn,
          ...gn,
          ..._n,
          ...vn,
          ...yn,
          ...T(ke),
          ...T(lt),
          ...T(Ve),
          ...T(Ye),
          ...T(rt),
          ...T(rn),
          ...T(Qt),
          ...T(Ut),
          ...T(qt),
          ...T(_t),
          ...T(Be),
          ...T(V),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = {
        load: (e, t) => {
          let n = t.locale,
            r = t.priority,
            i = k(() => D.get(Pn(ye(t.pathVariables, `BKKnr2pbk`)), n, r).readMaybeAsync(), t);
          return b(
            [
              async () => {
                let [e] = (await i) ?? [];
                return k(() => D.get(kn(e?.kcrAdkLKd), n, r).preload(), t);
              },
              () => M(J, {}, t),
              () => M(bt, {}, t),
              () => M(Ae, {}, t),
            ],
            t
          );
        },
      }),
      (Rn = {
        exports: {
          default: {
            type: `reactComponent`,
            name: `FramerBKKnr2pbk`,
            slots: [],
            annotations: {
              framerLayoutTemplateFlowEffect: `true`,
              framerImmutableVariables: `true`,
              framerDisplayContentsDiv: `false`,
              framerAutoSizeImages: `true`,
              framerComponentViewportWidth: `true`,
              framerResponsiveScreen: `true`,
              framerContractVersion: `1`,
              framerIntrinsicWidth: `1280`,
              framerIntrinsicHeight: `6687`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"jkIPwhb0N":{"layout":["fixed","auto"]},"A2u9AIIKh":{"layout":["fixed","auto"]}}}`,
              framerColorSyntax: `true`,
              framerScrollSections: `{"OTEhE2i5B":{"pattern":":OTEhE2i5B","name":"top"},"U57nupNqe":{"pattern":":U57nupNqe","name":"article"},"gN519FHd6":{"pattern":":gN519FHd6","name":"more"},"LKB63vM7n":{"pattern":":LKB63vM7n","name":"newsletter"}}`,
              framerAcceptsLayoutTemplate: `true`,
            },
          },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
zn();
export { Rn as __FramerMetadata__, $ as default, xn as queryParamNames };
//# sourceMappingURL=4OdOu7-Lk1ZkhoM4oF0WT44jATONanL0qbVwH2LIqRs.Dhxrhgt6.mjs.map
