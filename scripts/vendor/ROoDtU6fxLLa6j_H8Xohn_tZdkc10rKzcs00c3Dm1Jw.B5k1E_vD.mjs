import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  b as i,
  j as a,
  l as o,
  o as s,
  p as c,
  s as l,
  w as u,
} from "./react.Dxe_2v0O.mjs";
import { S as d, a as f, r as ee, t as te } from "./motion.CD3k2nee.mjs";
import {
  $ as p,
  A as m,
  C as h,
  D as g,
  E as _,
  L as v,
  R as y,
  T as b,
  U as x,
  _t as ne,
  a as S,
  dt as C,
  f as w,
  gt as T,
  i as E,
  j as D,
  k as O,
  lt as re,
  mt as k,
  o as A,
  pt as ie,
  st as ae,
  ut as oe,
  vt as se,
  w as j,
  x as M,
  yt as N,
} from "./framer.DYtsuU-a.mjs";
import {
  b as ce,
  d as le,
  f as P,
  l as F,
  m as I,
  p as L,
  u as R,
  y as z,
} from "./toplevel-deps.D3eTI5LP.mjs";
import { n as ue, t as B } from "./Counter.BbI8zMzE.mjs";
import {
  a as de,
  c as fe,
  i as pe,
  l as V,
  n as me,
  o as he,
  r as ge,
  s as _e,
  t as ve,
  u as ye,
} from "./n2aszMrrn.BykFs_fu.mjs";
import { n as be, t as xe } from "./FAQ.DRbUlsfY.mjs";
import { n as Se, t as H } from "./shared-lib.CNmyRR9D.mjs";
import {
  a as Ce,
  c as we,
  i as Te,
  l as U,
  n as Ee,
  o as De,
  r as Oe,
  s as ke,
  t as Ae,
  u as je,
} from "./nWorYW6j4.B1gEYL9Y.mjs";
import { n as Me, t as W } from "./SlabHover.C4JPvLJc.mjs";
import { i as Ne, n as Pe, r as Fe, t as Ie } from "./VUk5IiTSi.Bd13NCtN.mjs";
import { n as Le, t as G } from "./CellCoord.DpxkSP3P.mjs";
import { n as Re, t as ze } from "./IsoGrid.pSJxiJ6Y.mjs";
import { n as Be, t as K } from "./IsoIcon.BlJNUMNh.mjs";
import { i as Ve, n as He, r as Ue, t as We } from "./TepdACu8s.p4CW1H9Z.mjs";
import { n as Ge, r as Ke } from "./AUuHNP92i.CTRD7dfG.mjs";
function q(e, ...t) {
  let n = {};
  return (t?.forEach((t) => t && Object.assign(n, e[t])), n);
}
var qe, Je, Ye, Xe, Ze, Qe, $e, J, et, tt, nt, rt, it, at, ot, Y;
function st() {
  return (st = e(() => {
    (l(),
      x(),
      te(),
      u(),
      R(),
      je(),
      Me(),
      we(),
      I(),
      pe(),
      Te(),
      Ne(),
      (qe = v(W)),
      (Je = v(F)),
      (Ye = v(U)),
      (Xe = [`AvTPbMiqk`, `Rbjy0KYwb`, `Z35cyW5mC`, `qlCB6WOiH`, `liHNtAvuO`, `BRneiEEhv`]),
      (Ze = `framer-HfdvW`),
      (Qe = {
        AvTPbMiqk: `framer-v-1fuvdd7`,
        BRneiEEhv: `framer-v-1jgdye4`,
        liHNtAvuO: `framer-v-i3ei1b`,
        qlCB6WOiH: `framer-v-189e47h`,
        Rbjy0KYwb: `framer-v-1vu7ef9`,
        Z35cyW5mC: `framer-v-hyvktt`,
      }),
      ($e = { duration: 0, type: `tween` }),
      (J = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (et = ({ value: e, children: n }) => {
        let r = t(f),
          i = e ?? r.transition,
          o = a(() => ({ ...r, transition: i }), [JSON.stringify(i)]);
        return /*#__PURE__*/ s(f.Provider, { value: o, children: n });
      }),
      (tt = {
        "Annual Phone": `BRneiEEhv`,
        "Annual Tablet": `qlCB6WOiH`,
        "Monthly Phone": `liHNtAvuO`,
        "Monthly Tablet": `Z35cyW5mC`,
        Annual: `Rbjy0KYwb`,
        Monthly: `AvTPbMiqk`,
      }),
      (nt = d.create(r)),
      (rt = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: tt[r.variant] ?? r.variant ?? `AvTPbMiqk`,
      })),
      (it = (e, t) => (e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`))),
      (at = /*#__PURE__*/ c(function (e, t) {
        let a = i(null),
          c = t ?? a,
          l = n(),
          { activeLocale: u, contentLocale: f, setLocale: te } = ie();
        ae();
        let { style: p, className: m, layoutId: g, variant: _, ...v } = rt(e),
          {
            baseVariant: y,
            classNames: x,
            clearLoadingGesture: S,
            gestureHandlers: C,
            gestureVariant: w,
            isLoading: T,
            setGestureState: D,
            setVariant: re,
            variants: k,
          } = se({
            cycleOrder: Xe,
            defaultVariant: `AvTPbMiqk`,
            ref: c,
            variant: _,
            variantClassNames: Qe,
          }),
          A = it(e, k),
          oe = O(Ze, Ae, Ce, le, ve, Ie);
        return (
          ne(),
          /*#__PURE__*/ s(ee, {
            id: g ?? l,
            children: /*#__PURE__*/ s(nt, {
              animate: k,
              initial: !1,
              children: /*#__PURE__*/ s(et, {
                value: $e,
                children: /*#__PURE__*/ o(d.div, {
                  ...v,
                  ...C,
                  className: O(oe, `framer-1fuvdd7`, m, x),
                  "data-framer-name": `Monthly`,
                  layoutDependency: A,
                  layoutId: `AvTPbMiqk`,
                  ref: c,
                  style: { backgroundColor: `rgba(0, 0, 0, 0)`, ...p },
                  ...q(
                    {
                      BRneiEEhv: { "data-framer-name": `Annual Phone` },
                      liHNtAvuO: { "data-framer-name": `Monthly Phone` },
                      qlCB6WOiH: { "data-framer-name": `Annual Tablet` },
                      Rbjy0KYwb: { "data-framer-name": `Annual` },
                      Z35cyW5mC: { "data-framer-name": `Monthly Tablet` },
                    },
                    y,
                    w
                  ),
                  children: [
                    /*#__PURE__*/ o(d.div, {
                      className: `framer-19mh199`,
                      "data-framer-name": `Plans`,
                      layoutDependency: A,
                      layoutId: `P6kyJZN9L`,
                      style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                      children: [
                        /*#__PURE__*/ o(d.div, {
                          className: `framer-pbbd8g`,
                          "data-border": !0,
                          "data-framer-name": `Plan Starter`,
                          layoutDependency: A,
                          layoutId: `t1v4Ml7KL`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                          },
                          children: [
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-14jm7l3`,
                              "data-framer-name": `Slab`,
                              layoutDependency: A,
                              layoutId: `Aj0o3q434`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(E, {
                                children: /*#__PURE__*/ s(b, {
                                  className: `framer-1yttnlk-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  layoutDependency: A,
                                  layoutId: `XohB9bHcS-container`,
                                  nodeId: `XohB9bHcS`,
                                  rendersWithMotion: !0,
                                  scopeId: `aTLEE41kx`,
                                  children: /*#__PURE__*/ s(W, {
                                    featured: !1,
                                    height: `100%`,
                                    id: `XohB9bHcS`,
                                    layoutId: `XohB9bHcS`,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-1ggxbhb`,
                              "data-framer-name": `Plan Head`,
                              layoutDependency: A,
                              layoutId: `um5GvFMvy`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(j, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(d.p, {
                                    className: `framer-styles-preset-dytxiv`,
                                    "data-styles-preset": `nWorYW6j4`,
                                    dir: `auto`,
                                    children: `Free look`,
                                  }),
                                }),
                                className: `framer-1qcwzox`,
                                "data-framer-name": `Name`,
                                fonts: [`Inter`],
                                layoutDependency: A,
                                layoutId: `LfC0ei9lT`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                            /*#__PURE__*/ o(d.div, {
                              className: `framer-cklg63`,
                              "data-framer-name": `Price`,
                              layoutDependency: A,
                              layoutId: `h6h51Y0P7`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: [
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-pwepij`,
                                      "data-styles-preset": `gxwEpZXPF`,
                                      dir: `auto`,
                                      children: `$0`,
                                    }),
                                  }),
                                  className: `framer-lb1dqf`,
                                  "data-framer-name": `Number`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `KcpOyBXpT`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-191z4x6`,
                                      "data-styles-preset": `M6U_K5mci`,
                                      dir: `auto`,
                                      children: `to start`,
                                    }),
                                  }),
                                  className: `framer-1lxrx0c`,
                                  "data-framer-name": `Unit`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `sq93rfiuO`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s(j, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(d.p, {
                                  className: `framer-styles-preset-17mh7rp`,
                                  "data-styles-preset": `n2aszMrrn`,
                                  dir: `auto`,
                                  children: `A look at how your business actually runs, and where it leaks.`,
                                }),
                              }),
                              className: `framer-1aotvv9`,
                              "data-framer-name": `Description`,
                              fonts: [`Inter`],
                              layoutDependency: A,
                              layoutId: `PB01CRJeN`,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(h, {
                              links: [
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(b, {
                                    className: `framer-1eugggu-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    layoutDependency: A,
                                    layoutId: `iD1oqY5RD-container`,
                                    nodeId: `iD1oqY5RD`,
                                    rendersWithMotion: !0,
                                    scopeId: `aTLEE41kx`,
                                    children: /*#__PURE__*/ s(F, {
                                      arrow: !1,
                                      fill: !0,
                                      height: `100%`,
                                      id: `iD1oqY5RD`,
                                      label: `Find my bottleneck`,
                                      layoutId: `iD1oqY5RD`,
                                      link: e[0],
                                      newTab: !1,
                                      style: { width: `100%` },
                                      submit: !1,
                                      surface: `light`,
                                      variant: J(`secondary`),
                                      visual: !1,
                                      width: `100%`,
                                      ...q(
                                        {
                                          BRneiEEhv: { link: e[5] },
                                          liHNtAvuO: { link: e[4] },
                                          qlCB6WOiH: { link: e[3] },
                                          Rbjy0KYwb: { link: e[1] },
                                          Z35cyW5mC: { link: e[2] },
                                        },
                                        y,
                                        w
                                      ),
                                    }),
                                  }),
                                }),
                            }),
                            /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(b, {
                                className: `framer-16pcnm5-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                layoutDependency: A,
                                layoutId: `DtaFh8rBt-container`,
                                nodeId: `DtaFh8rBt`,
                                rendersWithMotion: !0,
                                scopeId: `aTLEE41kx`,
                                children: /*#__PURE__*/ s(U, {
                                  accent: !1,
                                  bullet: 12,
                                  colGap: 24,
                                  columns: `one`,
                                  height: `100%`,
                                  id: `DtaFh8rBt`,
                                  items: `We walk your workflow together
You get the bottleneck list
Plain-English summary
No obligation to hire me`,
                                  layoutId: `DtaFh8rBt`,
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
                        /*#__PURE__*/ o(d.div, {
                          className: `framer-jyf23n`,
                          "data-border": !0,
                          "data-framer-name": `Plan Team`,
                          layoutDependency: A,
                          layoutId: `qAl77qN3V`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                          },
                          children: [
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-14hr9zv`,
                              "data-framer-name": `Slab`,
                              layoutDependency: A,
                              layoutId: `D8OdehOHY`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(E, {
                                children: /*#__PURE__*/ s(b, {
                                  className: `framer-1pu6u89-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  layoutDependency: A,
                                  layoutId: `oV8d4BBVY-container`,
                                  nodeId: `oV8d4BBVY`,
                                  rendersWithMotion: !0,
                                  scopeId: `aTLEE41kx`,
                                  children: /*#__PURE__*/ s(W, {
                                    featured: !0,
                                    height: `100%`,
                                    id: `oV8d4BBVY`,
                                    layoutId: `oV8d4BBVY`,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ o(d.div, {
                              className: `framer-nlx81e`,
                              "data-framer-name": `Plan Head`,
                              layoutDependency: A,
                              layoutId: `cFiKHAQCz`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: [
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-dytxiv`,
                                      "data-styles-preset": `nWorYW6j4`,
                                      dir: `auto`,
                                      children: `Diagnosis`,
                                    }),
                                  }),
                                  className: `framer-f2dqi0`,
                                  "data-framer-name": `Name`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `hsLptlm7i`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                }),
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-1ktq1r5`,
                                      "data-styles-preset": `VUk5IiTSi`,
                                      dir: `auto`,
                                      children: `When it is worth it`,
                                    }),
                                  }),
                                  className: `framer-eybc6b`,
                                  "data-framer-name": `Badge`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `VObwMIp7l`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...q(
                                    {
                                      BRneiEEhv: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-1ktq1r5`,
                                            "data-styles-preset": `VUk5IiTSi`,
                                            dir: `auto`,
                                            children: `2 months free`,
                                          }),
                                        }),
                                      },
                                      qlCB6WOiH: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-1ktq1r5`,
                                            "data-styles-preset": `VUk5IiTSi`,
                                            dir: `auto`,
                                            children: `2 months free`,
                                          }),
                                        }),
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(d.div, {
                              className: `framer-49yxj9`,
                              "data-framer-name": `Price`,
                              layoutDependency: A,
                              layoutId: `s9aN7qKQm`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: [
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-pwepij`,
                                      "data-styles-preset": `gxwEpZXPF`,
                                      dir: `auto`,
                                      children: `Flat`,
                                    }),
                                  }),
                                  className: `framer-2wo6fd`,
                                  "data-framer-name": `Number`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `zYFH02tFl`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...q(
                                    {
                                      BRneiEEhv: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-pwepij`,
                                            "data-styles-preset": `gxwEpZXPF`,
                                            dir: `auto`,
                                            children: `$32`,
                                          }),
                                        }),
                                      },
                                      qlCB6WOiH: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-pwepij`,
                                            "data-styles-preset": `gxwEpZXPF`,
                                            dir: `auto`,
                                            children: `$32`,
                                          }),
                                        }),
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                }),
                                /*#__PURE__*/ s(j, {
                                  __fromCanvasComponent: !0,
                                  children: /*#__PURE__*/ s(r, {
                                    children: /*#__PURE__*/ s(d.p, {
                                      className: `framer-styles-preset-191z4x6`,
                                      "data-styles-preset": `M6U_K5mci`,
                                      dir: `auto`,
                                      children: `quoted before we start`,
                                    }),
                                  }),
                                  className: `framer-1k88kc2`,
                                  "data-framer-name": `Unit`,
                                  fonts: [`Inter`],
                                  layoutDependency: A,
                                  layoutId: `amljNJkbA`,
                                  verticalAlignment: `top`,
                                  withExternalLayout: !0,
                                  ...q(
                                    {
                                      BRneiEEhv: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `per builder / month, billed yearly`,
                                          }),
                                        }),
                                      },
                                      qlCB6WOiH: {
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(d.p, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `per builder / month, billed yearly`,
                                          }),
                                        }),
                                      },
                                    },
                                    y,
                                    w
                                  ),
                                }),
                              ],
                            }),
                            /*#__PURE__*/ s(j, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(d.p, {
                                  className: `framer-styles-preset-17mh7rp`,
                                  "data-styles-preset": `n2aszMrrn`,
                                  dir: `auto`,
                                  children: `A deeper paid diagnosis when the free look finds something worth fixing properly.`,
                                }),
                              }),
                              className: `framer-1g61wa9`,
                              "data-framer-name": `Description`,
                              fonts: [`Inter`],
                              layoutDependency: A,
                              layoutId: `daS_HiBCr`,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(h, {
                              links: [
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(b, {
                                    className: `framer-r4lp8d-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    layoutDependency: A,
                                    layoutId: `NHNtnfTlW-container`,
                                    nodeId: `NHNtnfTlW`,
                                    rendersWithMotion: !0,
                                    scopeId: `aTLEE41kx`,
                                    children: /*#__PURE__*/ s(F, {
                                      arrow: !0,
                                      fill: !0,
                                      height: `100%`,
                                      id: `NHNtnfTlW`,
                                      label: `Plan my fix`,
                                      layoutId: `NHNtnfTlW`,
                                      link: e[0],
                                      newTab: !1,
                                      style: { width: `100%` },
                                      submit: !1,
                                      surface: `light`,
                                      variant: J(`primary`),
                                      visual: !1,
                                      width: `100%`,
                                      ...q(
                                        {
                                          BRneiEEhv: { link: e[5] },
                                          liHNtAvuO: { link: e[4] },
                                          qlCB6WOiH: { link: e[3] },
                                          Rbjy0KYwb: { link: e[1] },
                                          Z35cyW5mC: { link: e[2] },
                                        },
                                        y,
                                        w
                                      ),
                                    }),
                                  }),
                                }),
                            }),
                            /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(b, {
                                className: `framer-63b4j1-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                layoutDependency: A,
                                layoutId: `GiI3cgnEo-container`,
                                nodeId: `GiI3cgnEo`,
                                rendersWithMotion: !0,
                                scopeId: `aTLEE41kx`,
                                children: /*#__PURE__*/ s(U, {
                                  accent: !0,
                                  bullet: 12,
                                  colGap: 24,
                                  columns: `one`,
                                  height: `100%`,
                                  id: `GiI3cgnEo`,
                                  items: `A map of the problem process
What to fix first, and why
Bounded scope and price
Acceptance checks agreed upfront`,
                                  layoutId: `GiI3cgnEo`,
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
                        /*#__PURE__*/ o(d.div, {
                          className: `framer-d9z9de`,
                          "data-border": !0,
                          "data-framer-name": `Plan Enterprise`,
                          layoutDependency: A,
                          layoutId: `X7_5N7HdC`,
                          style: {
                            "--border-bottom-width": `1px`,
                            "--border-color": `var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09))`,
                            "--border-left-width": `1px`,
                            "--border-right-width": `1px`,
                            "--border-style": `solid`,
                            "--border-top-width": `1px`,
                            backgroundColor: `var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255))`,
                          },
                          children: [
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-wqema4`,
                              "data-framer-name": `Slab`,
                              layoutDependency: A,
                              layoutId: `cWmEC11jW`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(E, {
                                children: /*#__PURE__*/ s(b, {
                                  className: `framer-1q9qdvn-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  layoutDependency: A,
                                  layoutId: `k8XrYddrj-container`,
                                  nodeId: `k8XrYddrj`,
                                  rendersWithMotion: !0,
                                  scopeId: `aTLEE41kx`,
                                  children: /*#__PURE__*/ s(W, {
                                    featured: !1,
                                    height: `100%`,
                                    id: `k8XrYddrj`,
                                    layoutId: `k8XrYddrj`,
                                    style: { height: `100%`, width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-qszuv9`,
                              "data-framer-name": `Plan Head`,
                              layoutDependency: A,
                              layoutId: `lWv9kfpFh`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(j, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(d.p, {
                                    className: `framer-styles-preset-dytxiv`,
                                    "data-styles-preset": `nWorYW6j4`,
                                    dir: `auto`,
                                    children: `Implementation`,
                                  }),
                                }),
                                className: `framer-9amt5o`,
                                "data-framer-name": `Name`,
                                fonts: [`Inter`],
                                layoutDependency: A,
                                layoutId: `A7sQ9pYdq`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                            /*#__PURE__*/ s(d.div, {
                              className: `framer-6l6p39`,
                              "data-framer-name": `Price`,
                              layoutDependency: A,
                              layoutId: `DsKryXQrw`,
                              style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                              children: /*#__PURE__*/ s(j, {
                                __fromCanvasComponent: !0,
                                children: /*#__PURE__*/ s(r, {
                                  children: /*#__PURE__*/ s(d.p, {
                                    className: `framer-styles-preset-pwepij`,
                                    "data-styles-preset": `gxwEpZXPF`,
                                    dir: `auto`,
                                    children: `Scoped`,
                                  }),
                                }),
                                className: `framer-1bst229`,
                                "data-framer-name": `Number`,
                                fonts: [`Inter`],
                                layoutDependency: A,
                                layoutId: `s8kBlMkCu`,
                                verticalAlignment: `top`,
                                withExternalLayout: !0,
                              }),
                            }),
                            /*#__PURE__*/ s(j, {
                              __fromCanvasComponent: !0,
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(d.p, {
                                  className: `framer-styles-preset-17mh7rp`,
                                  "data-styles-preset": `n2aszMrrn`,
                                  dir: `auto`,
                                  children: `Hands-on building, installed in your business and handed over to your team.`,
                                }),
                              }),
                              className: `framer-zujmf5`,
                              "data-framer-name": `Description`,
                              fonts: [`Inter`],
                              layoutDependency: A,
                              layoutId: `hxrBrmiWz`,
                              verticalAlignment: `top`,
                              withExternalLayout: !0,
                            }),
                            /*#__PURE__*/ s(h, {
                              links: [
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                                { href: { webPageId: `qEy5QSu8Z` }, implicitPathVariables: void 0 },
                              ],
                              children: (e) =>
                                /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(b, {
                                    className: `framer-181nzth-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    layoutDependency: A,
                                    layoutId: `FDVwi7XQc-container`,
                                    nodeId: `FDVwi7XQc`,
                                    rendersWithMotion: !0,
                                    scopeId: `aTLEE41kx`,
                                    children: /*#__PURE__*/ s(F, {
                                      arrow: !1,
                                      fill: !0,
                                      height: `100%`,
                                      id: `FDVwi7XQc`,
                                      label: `Talk about my project`,
                                      layoutId: `FDVwi7XQc`,
                                      link: e[0],
                                      newTab: !1,
                                      style: { width: `100%` },
                                      submit: !1,
                                      surface: `light`,
                                      variant: J(`secondary`),
                                      visual: !1,
                                      width: `100%`,
                                      ...q(
                                        {
                                          BRneiEEhv: { link: e[5] },
                                          liHNtAvuO: { link: e[4] },
                                          qlCB6WOiH: { link: e[3] },
                                          Rbjy0KYwb: { link: e[1] },
                                          Z35cyW5mC: { link: e[2] },
                                        },
                                        y,
                                        w
                                      ),
                                    }),
                                  }),
                                }),
                            }),
                            /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(b, {
                                className: `framer-1cjrt0q-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                layoutDependency: A,
                                layoutId: `lZUcKKQTv-container`,
                                nodeId: `lZUcKKQTv`,
                                rendersWithMotion: !0,
                                scopeId: `aTLEE41kx`,
                                children: /*#__PURE__*/ s(U, {
                                  accent: !1,
                                  bullet: 12,
                                  colGap: 24,
                                  columns: `one`,
                                  height: `100%`,
                                  id: `lZUcKKQTv`,
                                  items: `Websites, systems and automations
Built with tools you can keep
Training and clear handoff
A person to call when it breaks`,
                                  layoutId: `lZUcKKQTv`,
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
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-1g3hbnq`,
                      "data-framer-name": `Note`,
                      layoutDependency: A,
                      layoutId: `I8VNbQeAA`,
                      style: { backgroundColor: `rgba(0, 0, 0, 0)` },
                      children: /*#__PURE__*/ s(j, {
                        __fromCanvasComponent: !0,
                        children: /*#__PURE__*/ s(r, {
                          children: /*#__PURE__*/ s(d.p, {
                            className: `framer-styles-preset-191z4x6`,
                            "data-styles-preset": `M6U_K5mci`,
                            dir: `auto`,
                            children: `Every step is quoted and approved before it starts.`,
                          }),
                        }),
                        className: `framer-unyflp`,
                        "data-framer-name": `Note Text`,
                        fonts: [`Inter`],
                        layoutDependency: A,
                        layoutId: `HKO6gS9da`,
                        verticalAlignment: `top`,
                        withExternalLayout: !0,
                        ...q(
                          {
                            BRneiEEhv: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(d.p, {
                                  className: `framer-styles-preset-191z4x6`,
                                  "data-styles-preset": `M6U_K5mci`,
                                  dir: `auto`,
                                  children: `Prices in USD, excluding VAT · Billed once a year`,
                                }),
                              }),
                            },
                            qlCB6WOiH: {
                              children: /*#__PURE__*/ s(r, {
                                children: /*#__PURE__*/ s(d.p, {
                                  className: `framer-styles-preset-191z4x6`,
                                  "data-styles-preset": `M6U_K5mci`,
                                  dir: `auto`,
                                  children: `Prices in USD, excluding VAT · Billed once a year`,
                                }),
                              }),
                            },
                          },
                          y,
                          w
                        ),
                      }),
                    }),
                  ],
                }),
              }),
            }),
          })
        );
      })),
      (ot = [
        `.framer-HfdvW.framer-12lfgxk, .framer-HfdvW .framer-12lfgxk { display: block; }`,
        `.framer-HfdvW.framer-1fuvdd7 { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1120px; }`,
        `.framer-HfdvW .framer-19mh199 { display: grid; flex: none; gap: 16px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-pbbd8g, .framer-HfdvW .framer-jyf23n, .framer-HfdvW .framer-d9z9de { align-content: flex-start; align-items: flex-start; align-self: start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: 100%; justify-content: flex-start; justify-self: center; padding: 32px; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-14jm7l3, .framer-HfdvW .framer-14hr9zv, .framer-HfdvW .framer-wqema4 { align-content: center; align-items: center; bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 1; }`,
        `.framer-HfdvW .framer-1yttnlk-container, .framer-HfdvW .framer-1pu6u89-container, .framer-HfdvW .framer-1q9qdvn-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-1ggxbhb, .framer-HfdvW .framer-nlx81e, .framer-HfdvW .framer-qszuv9 { align-content: center; align-items: center; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-1qcwzox, .framer-HfdvW .framer-lb1dqf, .framer-HfdvW .framer-1lxrx0c, .framer-HfdvW .framer-f2dqi0, .framer-HfdvW .framer-eybc6b, .framer-HfdvW .framer-2wo6fd, .framer-HfdvW .framer-9amt5o, .framer-HfdvW .framer-1bst229 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-HfdvW .framer-cklg63, .framer-HfdvW .framer-49yxj9, .framer-HfdvW .framer-6l6p39 { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-1aotvv9, .framer-HfdvW .framer-1g61wa9, .framer-HfdvW .framer-zujmf5, .framer-HfdvW .framer-unyflp { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-HfdvW .framer-1eugggu-container, .framer-HfdvW .framer-16pcnm5-container, .framer-HfdvW .framer-r4lp8d-container, .framer-HfdvW .framer-63b4j1-container, .framer-HfdvW .framer-181nzth-container, .framer-HfdvW .framer-1cjrt0q-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-HfdvW .framer-1k88kc2 { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-HfdvW .framer-1g3hbnq { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 28px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-HfdvW.framer-v-hyvktt.framer-1fuvdd7, .framer-HfdvW.framer-v-189e47h.framer-1fuvdd7 { width: 716px; }`,
        `.framer-HfdvW.framer-v-hyvktt .framer-19mh199, .framer-HfdvW.framer-v-189e47h .framer-19mh199, .framer-HfdvW.framer-v-i3ei1b .framer-19mh199, .framer-HfdvW.framer-v-1jgdye4 .framer-19mh199 { grid-template-columns: repeat(1, minmax(50px, 1fr)); }`,
        `.framer-HfdvW.framer-v-i3ei1b.framer-1fuvdd7, .framer-HfdvW.framer-v-1jgdye4.framer-1fuvdd7 { width: 358px; }`,
        `.framer-HfdvW.framer-v-i3ei1b .framer-pbbd8g, .framer-HfdvW.framer-v-i3ei1b .framer-jyf23n, .framer-HfdvW.framer-v-i3ei1b .framer-d9z9de, .framer-HfdvW.framer-v-1jgdye4 .framer-pbbd8g, .framer-HfdvW.framer-v-1jgdye4 .framer-jyf23n, .framer-HfdvW.framer-v-1jgdye4 .framer-d9z9de { padding: 24px; }`,
        ...Ee,
        ...De,
        ...P,
        ...me,
        ...Pe,
        `.framer-HfdvW[data-border="true"]::after, .framer-HfdvW [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
      ]),
      (Y = N(at, ot, `framer-HfdvW`)),
      (Y.displayName = `Pricing Tabs`),
      (Y.defaultProps = { height: 601, width: 1120 }),
      g(Y, {
        variant: {
          options: [`AvTPbMiqk`, `Rbjy0KYwb`, `Z35cyW5mC`, `qlCB6WOiH`, `liHNtAvuO`, `BRneiEEhv`],
          optionTitles: [
            `Monthly`,
            `Annual`,
            `Monthly Tablet`,
            `Annual Tablet`,
            `Monthly Phone`,
            `Annual Phone`,
          ],
          title: `Variant`,
          type: A.Enum,
        },
      }),
      _(
        Y,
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
          ...qe,
          ...Je,
          ...Ye,
          ...y(Oe),
          ...y(ke),
          ...y(L),
          ...y(ge),
          ...y(Fe),
        ],
        { supportsExplicitInterCodegen: !0 }
      ));
  }))();
}
var ct, lt, ut;
function dt() {
  return (dt = e(() => {
    (x(),
      m.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (ct = [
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
      (lt = [
        `.framer-xysgb .framer-styles-preset-15sxnc4:not(.rich-text-wrapper), .framer-xysgb .framer-styles-preset-15sxnc4.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: center; --framer-text-color: var(--token-1cba82b8-1aa6-457f-8e2f-35457645dfec, #47474e); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (ut = `framer-xysgb`));
  }))();
}
var ft, pt, mt;
function ht() {
  return (ht = e(() => {
    (x(),
      m.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (ft = [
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
      (pt = [
        `.framer-x5vO7 .framer-styles-preset-fgwapb:not(.rich-text-wrapper), .framer-x5vO7 .framer-styles-preset-fgwapb.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: center; --framer-text-color: var(--token-0749bdf3-01c4-4e8d-98f9-d517d7a449e6, #8d8d95); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (mt = `framer-x5vO7`));
  }))();
}
var gt, _t, vt;
function yt() {
  return (yt = e(() => {
    (x(),
      m.loadFonts([
        `GF;Inter Tight-500`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-500italic`,
      ]),
      (gt = [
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
      (_t = [
        `.framer-qRBQ8 .framer-styles-preset-66vu75:not(.rich-text-wrapper), .framer-qRBQ8 .framer-styles-preset-66vu75.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: center; --framer-text-color: var(--token-8f801016-5282-4f81-bf29-e1074c931887, #2337ff); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (vt = `framer-qRBQ8`));
  }))();
}
var bt, xt, St;
function Ct() {
  return (Ct = e(() => {
    (x(),
      m.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (bt = [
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
      (xt = [
        `.framer-6XjW9 .framer-styles-preset-erte4d:not(.rich-text-wrapper), .framer-6XjW9 .framer-styles-preset-erte4d.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-1cba82b8-1aa6-457f-8e2f-35457645dfec, #47474e); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (St = `framer-6XjW9`));
  }))();
}
var wt, Tt, Et;
function Dt() {
  return (Dt = e(() => {
    (x(),
      m.loadFonts([
        `GF;Inter Tight-regular`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-italic`,
      ]),
      (wt = [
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
      (Tt = [
        `.framer-eHFhR .framer-styles-preset-onlg9r:not(.rich-text-wrapper), .framer-eHFhR .framer-styles-preset-onlg9r.rich-text-wrapper p { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 15px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (Et = `framer-eHFhR`));
  }))();
}
var Ot, kt, At, jt, Mt, Nt, Pt, Ft, It, X, Lt, Rt, zt, Bt, Vt, Z, Q, Ht, Ut, Wt, Gt, $, Kt;
function qt() {
  return (qt = e(() => {
    (l(),
      x(),
      te(),
      u(),
      st(),
      R(),
      Le(),
      ue(),
      ye(),
      be(),
      Se(),
      Re(),
      Be(),
      ce(),
      dt(),
      ht(),
      yt(),
      fe(),
      I(),
      Ct(),
      Te(),
      Dt(),
      Ve(),
      Ge(),
      (Ot = v(ze)),
      (kt = v(V)),
      (At = v(H)),
      (jt = v(F)),
      (Mt = v(z)),
      (Nt = v(Y)),
      (Pt = v(G)),
      (Ft = v(K)),
      (It = v(B)),
      (X = v(xe)),
      (Lt = {
        bOii1Va5B: `(min-width: 810px) and (max-width: 1279.98px)`,
        gQPyCpSvo: `(max-width: 809.98px)`,
        SlM2ep1b_: `(min-width: 1280px)`,
      }),
      (Rt = []),
      (zt = `framer-mYKyR`),
      (Bt = {
        bOii1Va5B: `framer-v-13iza87`,
        gQPyCpSvo: `framer-v-jomyl0`,
        SlM2ep1b_: `framer-v-1tuetrd`,
      }),
      (Vt = (e, t, n) => (e && t ? `position` : n)),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `SlM2ep1b_`, Phone: `gQPyCpSvo`, Tablet: `bOii1Va5B` }),
      (Ht = ({ value: e }) =>
        C()
          ? null
          : /*#__PURE__*/ s(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (Ut = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `SlM2ep1b_`,
      })),
      (Wt = /*#__PURE__*/ c(function (e, c) {
        let l = i(null),
          u = c ?? l;
        n();
        let { activeLocale: te, contentLocale: p, setLocale: m } = ie(),
          g = ae(),
          { style: _, className: v, layoutId: y, variant: b, ...x } = Ut(e),
          C = a(() => Ke({}, p), [p]);
        k(C);
        let [D, A] = oe(b, Lt, !1),
          se = O(zt, de, We, le, Ae, Et, ut, vt, mt, St),
          N = t(w)?.isLayoutTemplate,
          ce = !!t(f)?.transition?.layout,
          P = Vt(N, ce),
          I = T(`OX93EzpNU`),
          L = i(null);
        ne();
        let R = T(`tC5JB8IhC`),
          ue = i(null),
          fe = T(`eds2ZLtDo`),
          pe = i(null),
          me = T(`NM9xtrJOT`),
          he = i(null),
          ge = T(`RsA67XWdg`),
          _e = i(null),
          ve = T(`UNv56kied`),
          ye = i(null);
        return (
          re({}),
          /*#__PURE__*/ s(w.Provider, {
            value: {
              activeVariantId: D,
              humanReadableVariantMap: Q,
              primaryVariantId: `SlM2ep1b_`,
              variantClassNames: Bt,
            },
            children: /*#__PURE__*/ o(ee, {
              id: y ?? `AUuHNP92i`,
              children: [
                /*#__PURE__*/ s(Ht, {
                  value: `html body { background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ o(d.div, {
                  ...x,
                  className: O(se, `framer-1tuetrd`, v),
                  ref: u,
                  style: { ..._ },
                  children: [
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-8vxw11`,
                      "data-framer-name": `Hero`,
                      id: I,
                      layout: P,
                      ref: L,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1ih7k7f`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ o(`div`, {
                          className: `framer-1mhwayh`,
                          "data-border": !0,
                          "data-framer-name": `Hero Frame`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1deigoh`,
                              "data-framer-name": `Hero Grid BG`,
                              children: /*#__PURE__*/ s(E, {
                                children: /*#__PURE__*/ s(S, {
                                  className: `framer-1w2902p-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  nodeId: `wEn5BMKl7`,
                                  scopeId: `AUuHNP92i`,
                                  children: /*#__PURE__*/ s(ze, {
                                    fill: !1,
                                    height: `100%`,
                                    id: `wEn5BMKl7`,
                                    layoutId: `wEn5BMKl7`,
                                    mask: `top-right`,
                                    pitch: 32,
                                    style: { height: `100%`, width: `100%` },
                                    surface: `light`,
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-di665f`,
                              "data-framer-name": `Hero Grid`,
                              children: [
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-9936ux`,
                                  "data-framer-name": `Aside`,
                                  children: /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-bp3gbr-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `zU2TuN9OC`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(V, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `zU2TuN9OC`,
                                        label: `How it works`,
                                        layoutId: `zU2TuN9OC`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-16wzz8k`,
                                  "data-framer-name": `Body`,
                                  children: [
                                    /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-1fad775-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `ugyDw92oV`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(H, {
                                          align: `left`,
                                          delay: 0,
                                          height: `100%`,
                                          id: `ugyDw92oV`,
                                          layoutId: `ugyDw92oV`,
                                          maxCh: 20,
                                          muted: `Choose the next step.`,
                                          reveal: `load`,
                                          size: `h1`,
                                          style: { width: `100%` },
                                          surface: `light`,
                                          tag: `h1`,
                                          text: `Start with a free look.`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-15hihk4`,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(j, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ s(r, {
                                            children: /*#__PURE__*/ s(`p`, {
                                              className: `framer-styles-preset-kfwrcf`,
                                              "data-styles-preset": `KVzea2KJ1`,
                                              dir: `auto`,
                                              children: `You shouldn’t have to buy a project to find out what’s wrong. We start by walking through your business. You get a written bottleneck list. Any paid diagnosis or build comes with a scope and price you approve first.`,
                                            }),
                                          }),
                                          className: `framer-vl5oet`,
                                          "data-framer-name": `Lead`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ o(`div`, {
                                          className: `framer-1s9ofsz`,
                                          "data-framer-name": `Buttons`,
                                          children: [
                                            /*#__PURE__*/ s(h, {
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
                                                /*#__PURE__*/ s(E, {
                                                  children: /*#__PURE__*/ s(S, {
                                                    className: `framer-yl3sa2-container`,
                                                    "data-code-component-plugin-id": `mcp001`,
                                                    isAuthoredByUser: !0,
                                                    nodeId: `pLHLicoAq`,
                                                    scopeId: `AUuHNP92i`,
                                                    children: /*#__PURE__*/ s(M, {
                                                      breakpoint: D,
                                                      overrides: {
                                                        bOii1Va5B: { link: e[1] },
                                                        gQPyCpSvo: {
                                                          fill: !0,
                                                          link: e[2],
                                                          style: { width: `100%` },
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ s(F, {
                                                        arrow: !0,
                                                        fill: !1,
                                                        height: `100%`,
                                                        id: `pLHLicoAq`,
                                                        label: `Find my bottleneck`,
                                                        layoutId: `pLHLicoAq`,
                                                        link: e[0],
                                                        newTab: !1,
                                                        submit: !1,
                                                        surface: `light`,
                                                        variant: Z(`primary`),
                                                        visual: !1,
                                                        width: `100%`,
                                                      }),
                                                    }),
                                                  }),
                                                }),
                                            }),
                                            /*#__PURE__*/ s(h, {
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
                                                /*#__PURE__*/ s(E, {
                                                  children: /*#__PURE__*/ s(S, {
                                                    className: `framer-o734r6-container`,
                                                    "data-code-component-plugin-id": `mcp001`,
                                                    isAuthoredByUser: !0,
                                                    nodeId: `CtLyPe_8N`,
                                                    scopeId: `AUuHNP92i`,
                                                    children: /*#__PURE__*/ s(M, {
                                                      breakpoint: D,
                                                      overrides: {
                                                        bOii1Va5B: { link: e[1] },
                                                        gQPyCpSvo: {
                                                          fill: !0,
                                                          link: e[2],
                                                          style: { width: `100%` },
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ s(F, {
                                                        arrow: !1,
                                                        fill: !1,
                                                        height: `100%`,
                                                        id: `CtLyPe_8N`,
                                                        label: `See the services`,
                                                        layoutId: `CtLyPe_8N`,
                                                        link: e[0],
                                                        newTab: !1,
                                                        submit: !1,
                                                        surface: `light`,
                                                        variant: Z(`secondary`),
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
                                  ],
                                }),
                              ],
                            }),
                            /*#__PURE__*/ o(`div`, {
                              className: `framer-16ibmre`,
                              "data-border": !0,
                              "data-framer-name": `Facts`,
                              children: [
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1ekb4a7`,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `The first step`,
                                        }),
                                      }),
                                      className: `framer-obdy24`,
                                      "data-framer-name": `Fact Label`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Is free`,
                                        }),
                                      }),
                                      className: `framer-1espl7b`,
                                      "data-framer-name": `Fact Value`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-ds7goo`,
                                  "data-border": !0,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `Every price`,
                                        }),
                                      }),
                                      className: `framer-1nucmfa`,
                                      "data-framer-name": `Fact Label`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Quoted before work starts`,
                                        }),
                                      }),
                                      className: `framer-1e2hbn6`,
                                      "data-framer-name": `Fact Value`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-t6ss6`,
                                  "data-border": !0,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `You own`,
                                        }),
                                      }),
                                      className: `framer-jzln36`,
                                      "data-framer-name": `Fact Label`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Everything I build`,
                                        }),
                                      }),
                                      className: `framer-8fspzg`,
                                      "data-framer-name": `Fact Value`,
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
                    }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-s5ykkf`,
                      "data-border": !0,
                      "data-framer-name": `Plans`,
                      id: R,
                      layout: P,
                      ref: ue,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-wczhyl`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-et4me3`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(S, {
                                className: `framer-8p02xg-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `JFkChIMGX`,
                                scopeId: `AUuHNP92i`,
                                children: /*#__PURE__*/ s(z, {
                                  height: `100%`,
                                  id: `JFkChIMGX`,
                                  label: `Steps`,
                                  layoutId: `JFkChIMGX`,
                                  number: 1,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-vf520a`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-p7n1is`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(S, {
                                    className: `framer-1je8h72-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `bHCJgnAZp`,
                                    scopeId: `AUuHNP92i`,
                                    children: /*#__PURE__*/ s(V, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `bHCJgnAZp`,
                                      label: `Steps`,
                                      layoutId: `bHCJgnAZp`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-xten0d`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(S, {
                                    className: `framer-kgeojg-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `d_J6tkYxW`,
                                    scopeId: `AUuHNP92i`,
                                    children: /*#__PURE__*/ s(H, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `d_J6tkYxW`,
                                      layoutId: `d_J6tkYxW`,
                                      maxCh: 0,
                                      muted: `No commitment to all three.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Three steps.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1k071d6`,
                            "data-framer-name": `Pricing Tabs [reveal]`,
                            children: /*#__PURE__*/ s(M, {
                              breakpoint: D,
                              overrides: {
                                bOii1Va5B: {
                                  width: `calc(min(${g?.width || `100vw`} - 46px, 1312px) - 52px)`,
                                },
                                gQPyCpSvo: {
                                  width: `calc(min(${g?.width || `100vw`} - 32px, 1312px) - 32px)`,
                                },
                              },
                              children: /*#__PURE__*/ s(E, {
                                height: 601,
                                width: `calc(min(${g?.width || `100vw`} - 74px, 1312px) - 80px)`,
                                children: /*#__PURE__*/ s(S, {
                                  className: `framer-1fwhrux-container`,
                                  nodeId: `RB47fPYXY`,
                                  scopeId: `AUuHNP92i`,
                                  children: /*#__PURE__*/ s(M, {
                                    breakpoint: D,
                                    overrides: {
                                      bOii1Va5B: { variant: Z(`Z35cyW5mC`) },
                                      gQPyCpSvo: { variant: Z(`liHNtAvuO`) },
                                    },
                                    children: /*#__PURE__*/ s(Y, {
                                      height: `100%`,
                                      id: `RB47fPYXY`,
                                      layoutId: `RB47fPYXY`,
                                      style: { width: `100%` },
                                      variant: Z(`AvTPbMiqk`),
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
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-g6qi2m`,
                      "data-border": !0,
                      "data-framer-name": `Compare`,
                      id: fe,
                      layout: P,
                      ref: pe,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-1sxszbe`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1712t65`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(S, {
                                className: `framer-1dagbif-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `gd9lvAbBl`,
                                scopeId: `AUuHNP92i`,
                                children: /*#__PURE__*/ s(z, {
                                  height: `100%`,
                                  id: `gd9lvAbBl`,
                                  label: `Included`,
                                  layoutId: `gd9lvAbBl`,
                                  number: 2,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1lpyysr`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1o73wv`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(S, {
                                    className: `framer-1y8bmlu-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `w5qq8xdwW`,
                                    scopeId: `AUuHNP92i`,
                                    children: /*#__PURE__*/ s(V, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `w5qq8xdwW`,
                                      label: `Included`,
                                      layoutId: `w5qq8xdwW`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1eofouh`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-1r0iqt9-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `lTVoQvODj`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(H, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `lTVoQvODj`,
                                        layoutId: `lTVoQvODj`,
                                        maxCh: 0,
                                        muted: `Before you say yes.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Know what you’re getting.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `Compare the free look, diagnosis, and build. See what each includes before you choose your next step.`,
                                      }),
                                    }),
                                    className: `framer-suwnw`,
                                    "data-framer-name": `Lead`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1qrigo8`,
                            "data-border": !0,
                            "data-framer-name": `Table [reveal]`,
                            children: /*#__PURE__*/ o(`div`, {
                              className: `framer-yf2ody`,
                              "data-framer-name": `Table Inner`,
                              children: [
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1lnarw3`,
                                  "data-border": !0,
                                  "data-framer-name": `Head Row`,
                                  children: [
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-pb3htt`,
                                      "data-framer-name": `Cell Label`,
                                      children: /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-dytxiv`,
                                            "data-styles-preset": `nWorYW6j4`,
                                            dir: `auto`,
                                            children: `Step includes`,
                                          }),
                                        }),
                                        className: `framer-1adyroa`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-11mwryd`,
                                      "data-border": !0,
                                      "data-framer-name": `Cell`,
                                      children: /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-ibe48y`,
                                            "data-styles-preset": `TepdACu8s`,
                                            dir: `auto`,
                                            children: `Free look`,
                                          }),
                                        }),
                                        className: `framer-1uas05g`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-ateqtf`,
                                      "data-border": !0,
                                      "data-framer-name": `Cell`,
                                      children: /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-ibe48y`,
                                            "data-styles-preset": `TepdACu8s`,
                                            dir: `auto`,
                                            children: `Diagnosis`,
                                          }),
                                        }),
                                        className: `framer-y5g783`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-13kac1v`,
                                      "data-border": !0,
                                      "data-framer-name": `Cell`,
                                      children: /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-ibe48y`,
                                            "data-styles-preset": `TepdACu8s`,
                                            dir: `auto`,
                                            children: `Implementation`,
                                          }),
                                        }),
                                        className: `framer-51tx75`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-3qmg0e`,
                                  "data-border": !0,
                                  "data-framer-name": `Group Row`,
                                  children: /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `The work`,
                                      }),
                                    }),
                                    className: `framer-y7nv5s`,
                                    "data-framer-name": `Group Label`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1qegyc0`,
                                  "data-framer-name": `Group Body`,
                                  children: [
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1fmf5v1`,
                                      "data-framer-name": `Column Lines`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-cb1r0q`,
                                          "data-framer-name": `Spacer`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-yz7sxy`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-spq2b0`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-u91oti`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1sywtxu`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-11meur1`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `What gets looked at`,
                                              }),
                                            }),
                                            className: `framer-m81bz2`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-9917f0`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: Whole business`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `Whole business`,
                                                }),
                                              }),
                                              className: `framer-1baseut`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1h03uu6`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: One process`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `One process`,
                                                }),
                                              }),
                                              className: `framer-nh6nh7`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-29kjq3`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: The agreed scope`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `The agreed scope`,
                                                }),
                                              }),
                                              className: `framer-1tla78e`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1yhx1pv`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-khojn9`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Tools reviewed`,
                                              }),
                                            }),
                                            className: `framer-sipwsb`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ghtl1k`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: Yours`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `Yours`,
                                                }),
                                              }),
                                              className: `framer-1nbhhbe`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1az9iz0`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: Yours`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `Yours`,
                                                }),
                                              }),
                                              className: `framer-1saoyee`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-4a1q7d`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: Yours + new`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `Yours + new`,
                                                }),
                                              }),
                                              className: `framer-1tzbtsz`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1xtx09u`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-18z69mx`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Plain-English report`,
                                              }),
                                            }),
                                            className: `framer-t4m5on`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1om84rf`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-tjm1ln`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-y9abrj`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-9ttuuo`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1b5ih2c`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-qazpi4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-bexlde`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-zj9t8e`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Disruption to your day`,
                                              }),
                                            }),
                                            className: `framer-1bls2rw`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-5zf7vs`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: None`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `None`,
                                                }),
                                              }),
                                              className: `framer-13bvlfr`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1wyk7rq`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: One session`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `One session`,
                                                }),
                                              }),
                                              className: `framer-eh6gyt`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-10f4hgv`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: Planned with you`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `Planned with you`,
                                                }),
                                              }),
                                              className: `framer-1pwd7u1`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-8uc7ez`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1u5xgxj`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Bottleneck list`,
                                              }),
                                            }),
                                            className: `framer-u1hb7t`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-awinju`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-adlym8`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-dusmsn`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-vo0llw`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-gagslx`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1inieab`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-5l4vvz`,
                                  "data-border": !0,
                                  "data-framer-name": `Group Row`,
                                  children: /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `What you get`,
                                      }),
                                    }),
                                    className: `framer-xv5y8k`,
                                    "data-framer-name": `Group Label`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1k0b0cr`,
                                  "data-framer-name": `Group Body`,
                                  children: [
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-wziynj`,
                                      "data-framer-name": `Column Lines`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1v5clu8`,
                                          "data-framer-name": `Spacer`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1i1nxy2`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-qx0ye4`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1mqp0cn`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-zogwzy`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-19nd5wb`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Main bottleneck, named`,
                                              }),
                                            }),
                                            className: `framer-4routo`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-131q532`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-7ffofj`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ybspi1`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-d5otf2`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1hs1ydg`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-68d15y`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-18s0cml`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-15lmhty`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Process map`,
                                              }),
                                            }),
                                            className: `framer-yrsqz`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-jg4ofu`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-i9entd`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ah2bat`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1b6zex2`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-k7born`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1fq8g1m`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-v6m4ta`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1vdp70c`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Fix-first recommendation`,
                                              }),
                                            }),
                                            className: `framer-n8xbuq`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-3wisd6`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1tlolyv`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ixmm0j`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-u32x2u`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-eiv42x`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1t9ebab`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1i2tox5`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1cdqesk`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Bounded quote`,
                                              }),
                                            }),
                                            className: `framer-b782nm`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-kscfwy`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-bb972x`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-q0a7v`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-43tgai`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-tjfh8g`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1j7hma0`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1idieai`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-14ht8fz`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Acceptance checks`,
                                              }),
                                            }),
                                            className: `framer-1gvvrlv`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-11s0d06`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-5mxppb`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1u5czve`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-g8m8z3`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-n5unjv`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-ho81vp`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-cg9yp3`,
                                  "data-border": !0,
                                  "data-framer-name": `Group Row`,
                                  children: /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `The build`,
                                      }),
                                    }),
                                    className: `framer-ic7i0t`,
                                    "data-framer-name": `Group Label`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1c3shj5`,
                                  "data-framer-name": `Group Body`,
                                  children: [
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-17rxnrp`,
                                      "data-framer-name": `Column Lines`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1kjrkme`,
                                          "data-framer-name": `Spacer`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1hcghr2`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-hdxjjm`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1amgcy4`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1qfifqu`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-78pr2p`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Websites and systems built`,
                                              }),
                                            }),
                                            className: `framer-2v88l5`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ocq9r4`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-m1f3bl`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1d7ybxs`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-nfz44j`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1xf6hk1`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-375ji7`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1tol2sf`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-736i8a`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Automations with limits`,
                                              }),
                                            }),
                                            className: `framer-biegov`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1fd3bxa`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-3x3rdo`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-149sc`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-cr8bbv`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1bxamh7`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-jdxkrf`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-17pcz1j`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-eqxtf2`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `A person approves AI output`,
                                              }),
                                            }),
                                            className: `framer-17vj12z`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1jxc8z0`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-mjduj7`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-qpbybz`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-o6rxee`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1aejqjt`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1sof2ia`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-8c6yp`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1xbb1lz`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Training for your team`,
                                              }),
                                            }),
                                            className: `framer-up7xld`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-lnbg34`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-18vmjz6`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1pfpd1j`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-nrk66y`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-kr31d8`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-17x3pvt`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-8azj98`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-ws171v`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Documentation and handoff`,
                                              }),
                                            }),
                                            className: `framer-7s2gqs`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-jk6g6o`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-143pa48`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1q3dw9u`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-x5dqgl`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-nov62u`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1hfdz90`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-gl6xds`,
                                  "data-border": !0,
                                  "data-framer-name": `Group Row`,
                                  children: /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Ownership`,
                                      }),
                                    }),
                                    className: `framer-h9okfw`,
                                    "data-framer-name": `Group Label`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-mrr92i`,
                                  "data-framer-name": `Group Body`,
                                  children: [
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-qr1g92`,
                                      "data-framer-name": `Column Lines`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-4i65ag`,
                                          "data-framer-name": `Spacer`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1c3cmwx`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-13o5z6f`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-7hrk65`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1pp1crf`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-umj8qz`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Built in your accounts`,
                                              }),
                                            }),
                                            className: `framer-1oyadop`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-11qyhf5`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1ev0by4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-w5vufk`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1y48qdt`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-w8vxag`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-e2u1tp`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-az26b1`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1c5wl1y`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Access you can revoke`,
                                              }),
                                            }),
                                            className: `framer-q8zv67`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-2ffqsi`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-6s2l0c`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-i9i4u3`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-jsm8wr`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-2ugp35`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-z3bbbh`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1eml9vq`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-j51sj1`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Record of all work`,
                                              }),
                                            }),
                                            className: `framer-h64pwm`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-79ra06`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1xg8e8g`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1e7ktms`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1s0echg`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-7t9ns0`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-7acvxf`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-8zjklw`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-w0h56r`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Based in Illinois`,
                                              }),
                                            }),
                                            className: `framer-7h2uov`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-aa6mg0`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-d10l8k`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1tbl41x`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1o80ozu`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1j3i359`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-ovgxe4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-4ynp0j`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-dx94h8`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `No invented claims`,
                                              }),
                                            }),
                                            className: `framer-ozrv1y`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-em4j92`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-pypcjf`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-6opmt3`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1aztqa4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-l4a2hn`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-s33d9v`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-ywo306`,
                                  "data-border": !0,
                                  "data-framer-name": `Group Row`,
                                  children: /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Afterwards`,
                                      }),
                                    }),
                                    className: `framer-17kh20w`,
                                    "data-framer-name": `Group Label`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ o(`div`, {
                                  className: `framer-1d8wzb8`,
                                  "data-framer-name": `Group Body`,
                                  children: [
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-tl0ufd`,
                                      "data-framer-name": `Column Lines`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-pa5y99`,
                                          "data-framer-name": `Spacer`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1sesz9d`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1dbleht`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-15x8c25`,
                                          "data-border": !0,
                                          "data-framer-name": `Line`,
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-xh70ak`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ysqmt9`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `A person to call`,
                                              }),
                                            }),
                                            className: `framer-g0jqte`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-j4gcy4`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1gc9mo8`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1gipx3x`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1ppommu`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1uv6qkn`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1sv7k8h`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-7l4kia`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-v7k1a1`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Direct line to the builder`,
                                              }),
                                            }),
                                            className: `framer-m5vdcc`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-kmwsqb`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-1xlwdx4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-18ksu4d`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-80hzf1`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-12xenqm`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-24vvr9`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-1s0zfkj`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-14yfxgx`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Fixes if it breaks`,
                                              }),
                                            }),
                                            className: `framer-1s5vwc3`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1ug19v5`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-sbxh4t`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1nufnq6`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-1wbkg9f`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1lzk5pd`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-50ovn9`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-10439n8`,
                                      "data-border": !0,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1bggpqi`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `Team training sessions`,
                                              }),
                                            }),
                                            className: `framer-15xwids`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-12espmg`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-42axuw`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1enxinv`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: —`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `—`,
                                                }),
                                              }),
                                              className: `framer-1da9qvg`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-10hrmbo`,
                                          "data-framer-name": `Cell`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-15sxnc4`,
                                                    "data-styles-preset": `cllrKcI7F`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-15sxnc4`,
                                                  "data-styles-preset": `cllrKcI7F`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1wxd1z4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ o(`div`, {
                                      className: `framer-y6pe2u`,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-a0e98b`,
                                          "data-framer-name": `Cell Label`,
                                          children: /*#__PURE__*/ s(j, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ s(r, {
                                              children: /*#__PURE__*/ s(`p`, {
                                                className: `framer-styles-preset-onlg9r`,
                                                "data-styles-preset": `qhZccq2T0`,
                                                dir: `auto`,
                                                children: `The same person throughout`,
                                              }),
                                            }),
                                            className: `framer-1oojkip`,
                                            "data-framer-name": `Text`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-1579ewn`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Free look: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-1i1s6q`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-16dw4pr`,
                                          "data-framer-name": `Cell No`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-fgwapb`,
                                                    "data-styles-preset": `fBXkYUGGe`,
                                                    dir: `auto`,
                                                    children: `Diagnosis: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-fgwapb`,
                                                  "data-styles-preset": `fBXkYUGGe`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-15h0a6c`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
                                            }),
                                          }),
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-vhqzuc`,
                                          "data-framer-name": `Cell Yes`,
                                          children: /*#__PURE__*/ s(M, {
                                            breakpoint: D,
                                            overrides: {
                                              gQPyCpSvo: {
                                                children: /*#__PURE__*/ s(r, {
                                                  children: /*#__PURE__*/ s(`p`, {
                                                    className: `framer-styles-preset-66vu75`,
                                                    "data-styles-preset": `KKyiZYQIS`,
                                                    dir: `auto`,
                                                    children: `Implementation: ✓`,
                                                  }),
                                                }),
                                              },
                                            },
                                            children: /*#__PURE__*/ s(j, {
                                              __fromCanvasComponent: !0,
                                              children: /*#__PURE__*/ s(r, {
                                                children: /*#__PURE__*/ s(`p`, {
                                                  className: `framer-styles-preset-66vu75`,
                                                  "data-styles-preset": `KKyiZYQIS`,
                                                  dir: `auto`,
                                                  children: `✓`,
                                                }),
                                              }),
                                              className: `framer-q4g2j4`,
                                              "data-framer-name": `Text`,
                                              fonts: [`Inter`],
                                              verticalAlignment: `top`,
                                              withExternalLayout: !0,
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
                    }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-1vo4zmg`,
                      "data-border": !0,
                      "data-framer-name": `Usage`,
                      id: me,
                      layout: P,
                      ref: he,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-1rdpz6a`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1solqzg`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(S, {
                                className: `framer-9bl83u-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `l7V_Utbui`,
                                scopeId: `AUuHNP92i`,
                                children: /*#__PURE__*/ s(z, {
                                  height: `100%`,
                                  id: `l7V_Utbui`,
                                  label: `Costs`,
                                  layoutId: `l7V_Utbui`,
                                  number: 3,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-57hsqf`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1t0b9qt`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(S, {
                                    className: `framer-133i89q-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `xn7YuG1y2`,
                                    scopeId: `AUuHNP92i`,
                                    children: /*#__PURE__*/ s(V, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `xn7YuG1y2`,
                                      label: `Costs, plainly`,
                                      layoutId: `xn7YuG1y2`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1lshoaj`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-2dvzgf-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `xT29PDGT9`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(H, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `xT29PDGT9`,
                                        layoutId: `xT29PDGT9`,
                                        maxCh: 0,
                                        muted: `You approve them first.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Tool costs stay separate.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(j, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ s(r, {
                                      children: /*#__PURE__*/ s(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `If the fix needs a paid tool, you’ll see the expected cost before signing up. The account is yours, and you pay the provider directly.`,
                                      }),
                                    }),
                                    className: `framer-19yf30a`,
                                    "data-framer-name": `Lead`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1ufhq7h`,
                            "data-border": !0,
                            "data-framer-name": `Cells [cards]`,
                            children: [
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-u0cumc`,
                                "data-framer-name": `Cell A1`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-126e9cf`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-14fat8n-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `b0CTBFtct`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(G, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `b0CTBFtct`,
                                          label: `A1`,
                                          layoutId: `b0CTBFtct`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-17kah0q`,
                                    "data-framer-name": `Icon`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-10zu3is-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `W4I8XbJIL`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(K, {
                                          height: `100%`,
                                          id: `W4I8XbJIL`,
                                          kind: `runs`,
                                          layoutId: `W4I8XbJIL`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-15ymlt4`,
                                    "data-framer-name": `Copy`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-1xhad14`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ s(E, {
                                          children: /*#__PURE__*/ s(S, {
                                            className: `framer-v5a0to-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `QMFEUtjQ0`,
                                            scopeId: `AUuHNP92i`,
                                            children: /*#__PURE__*/ s(B, {
                                              comma: !1,
                                              decimals: 0,
                                              height: `100%`,
                                              id: `QMFEUtjQ0`,
                                              layoutId: `QMFEUtjQ0`,
                                              prefix: ``,
                                              size: `cell`,
                                              suffix: ``,
                                              surface: `light`,
                                              text: `$0`,
                                              to: 0,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `My markup on tools`,
                                          }),
                                        }),
                                        className: `framer-1d7ievf`,
                                        "data-framer-name": `Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-erte4d`,
                                            "data-styles-preset": `Mlh3qp0EP`,
                                            dir: `auto`,
                                            children: `Pay the provider directly in your own account. I don’t add a markup.`,
                                          }),
                                        }),
                                        className: `framer-14pdpgt`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1pfl0mi`,
                                "data-framer-name": `Cell B1`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-7jug15`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-ndtftc-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `RG9Ibzpzh`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(G, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `RG9Ibzpzh`,
                                          label: `B1`,
                                          layoutId: `RG9Ibzpzh`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1oyjs7`,
                                    "data-framer-name": `Icon`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-1hzfhbb-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `focNjvonf`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(K, {
                                          height: `100%`,
                                          id: `focNjvonf`,
                                          kind: `stack`,
                                          layoutId: `focNjvonf`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-z9bd07`,
                                    "data-framer-name": `Copy`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-1xs5ejf`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ s(E, {
                                          children: /*#__PURE__*/ s(S, {
                                            className: `framer-15zv9i5-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `h5toceB7h`,
                                            scopeId: `AUuHNP92i`,
                                            children: /*#__PURE__*/ s(B, {
                                              comma: !1,
                                              decimals: 0,
                                              height: `100%`,
                                              id: `h5toceB7h`,
                                              layoutId: `h5toceB7h`,
                                              prefix: ``,
                                              size: `cell`,
                                              suffix: ``,
                                              surface: `light`,
                                              text: `You`,
                                              to: 0,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Who owns the accounts`,
                                          }),
                                        }),
                                        className: `framer-1yli0mv`,
                                        "data-framer-name": `Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-erte4d`,
                                            "data-styles-preset": `Mlh3qp0EP`,
                                            dir: `auto`,
                                            children: `Your domains, tools, and accounts stay in your name. You keep access whether we keep working together or not.`,
                                          }),
                                        }),
                                        className: `framer-1u1q3ui`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1uvwxw2`,
                                "data-framer-name": `Cell C1`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-5lauqi`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-hvrb6q-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `ekbHj3WJs`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(G, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `ekbHj3WJs`,
                                          label: `C1`,
                                          layoutId: `ekbHj3WJs`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-eyfqm`,
                                    "data-framer-name": `Icon`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-vumgtn-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `ZiTLeyOc7`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(K, {
                                          height: `100%`,
                                          id: `ZiTLeyOc7`,
                                          kind: `cube`,
                                          layoutId: `ZiTLeyOc7`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-179i2to`,
                                    "data-framer-name": `Copy`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-1imibl0`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ s(E, {
                                          children: /*#__PURE__*/ s(S, {
                                            className: `framer-1bfev2b-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `pWWQuv54g`,
                                            scopeId: `AUuHNP92i`,
                                            children: /*#__PURE__*/ s(B, {
                                              comma: !1,
                                              decimals: 0,
                                              height: `100%`,
                                              id: `pWWQuv54g`,
                                              layoutId: `pWWQuv54g`,
                                              prefix: ``,
                                              size: `cell`,
                                              suffix: ``,
                                              surface: `light`,
                                              text: `At cost`,
                                              to: 0,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `AI usage costs`,
                                          }),
                                        }),
                                        className: `framer-1hro1pv`,
                                        "data-framer-name": `Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-erte4d`,
                                            "data-styles-preset": `Mlh3qp0EP`,
                                            dir: `auto`,
                                            children: `We estimate paid AI usage upfront and agree on limits. You know what recurring costs to expect.`,
                                          }),
                                        }),
                                        className: `framer-z1fvs4`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-1off2vg`,
                                "data-framer-name": `Cell D1`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-hhslke`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-udq75n-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `TzcrlmPQO`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(G, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `TzcrlmPQO`,
                                          label: `D1`,
                                          layoutId: `TzcrlmPQO`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-xem5oo`,
                                    "data-framer-name": `Icon`,
                                    children: /*#__PURE__*/ s(E, {
                                      children: /*#__PURE__*/ s(S, {
                                        className: `framer-4vygr5-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `s3c9E6CZe`,
                                        scopeId: `AUuHNP92i`,
                                        children: /*#__PURE__*/ s(K, {
                                          height: `100%`,
                                          id: `s3c9E6CZe`,
                                          kind: `regions`,
                                          layoutId: `s3c9E6CZe`,
                                          style: { height: `100%`, width: `100%` },
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-8ciiyt`,
                                    "data-framer-name": `Copy`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-mpisww`,
                                        "data-framer-name": `Number`,
                                        children: /*#__PURE__*/ s(E, {
                                          children: /*#__PURE__*/ s(S, {
                                            className: `framer-dvegm8-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `Dikf75lLW`,
                                            scopeId: `AUuHNP92i`,
                                            children: /*#__PURE__*/ s(B, {
                                              comma: !1,
                                              decimals: 0,
                                              height: `100%`,
                                              id: `Dikf75lLW`,
                                              layoutId: `Dikf75lLW`,
                                              prefix: ``,
                                              size: `cell`,
                                              suffix: ``,
                                              surface: `light`,
                                              text: `Never`,
                                              to: 0,
                                              width: `100%`,
                                            }),
                                          }),
                                        }),
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-191z4x6`,
                                            "data-styles-preset": `M6U_K5mci`,
                                            dir: `auto`,
                                            children: `Surprise invoices`,
                                          }),
                                        }),
                                        className: `framer-cb41g5`,
                                        "data-framer-name": `Label`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ s(j, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ s(r, {
                                          children: /*#__PURE__*/ s(`p`, {
                                            className: `framer-styles-preset-erte4d`,
                                            "data-styles-preset": `Mlh3qp0EP`,
                                            dir: `auto`,
                                            children: `If the work needs to change, you get a new quote to approve first. Nothing gets quietly added to the bill.`,
                                          }),
                                        }),
                                        className: `framer-1159dg5`,
                                        "data-framer-name": `Text`,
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
                    }),
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-1fehgm9`,
                      "data-border": !0,
                      "data-framer-name": `FAQ`,
                      id: ge,
                      layout: P,
                      ref: _e,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-19ns75a`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1o5xxo1`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(S, {
                                className: `framer-hi8pgt-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `LbFcpMkym`,
                                scopeId: `AUuHNP92i`,
                                children: /*#__PURE__*/ s(z, {
                                  height: `100%`,
                                  id: `LbFcpMkym`,
                                  label: `FAQ`,
                                  layoutId: `LbFcpMkym`,
                                  number: 4,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1vsi7dl`,
                            "data-framer-name": `FAQ Row`,
                            children: [
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-6n6r7n`,
                                "data-framer-name": `FAQ Intro`,
                                children: [
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-14860mo-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `Wndxy2D0m`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(V, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `Wndxy2D0m`,
                                        label: `Money questions`,
                                        layoutId: `Wndxy2D0m`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-1eh00wc-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `ObFY8OV2p`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(H, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `ObFY8OV2p`,
                                        layoutId: `ObFY8OV2p`,
                                        maxCh: 0,
                                        muted: `Before any paid work.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Clear answers.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1bm0dwt`,
                                "data-framer-name": `FAQ List`,
                                children: /*#__PURE__*/ s(E, {
                                  children: /*#__PURE__*/ s(S, {
                                    className: `framer-h8obb-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `kpiGH39Mr`,
                                    scopeId: `AUuHNP92i`,
                                    children: /*#__PURE__*/ s(xe, {
                                      height: `100%`,
                                      id: `kpiGH39Mr`,
                                      items: [
                                        {
                                          a: `A missed inquiry and a whole office workflow are different jobs. The free look helps define what you need. You get a clear scope and quote before any paid work starts.`,
                                          id: `ntmviNIAz`,
                                          q: `Why isn’t there a standard project price?`,
                                        },
                                        {
                                          a: `I quote a flat price after the free look, once the problem is clear. You see the exact price and what you’ll receive before deciding.`,
                                          id: `BjddwqA2O`,
                                          q: `What does the diagnosis cost?`,
                                        },
                                        {
                                          a: `By project, against an agreed scope. We decide what will be built and how we’ll test it before work starts. If the scope changes, you approve the new quote first.`,
                                          id: `IDx83Mx_F`,
                                          q: `How do you price the build?`,
                                        },
                                        {
                                          a: `There may be tool subscriptions or AI usage, plus support if you choose it. You get a list of recurring costs before signing up, and tool accounts stay in your name.`,
                                          id: `fVIHkUs1f`,
                                          q: `Will there be monthly costs?`,
                                        },
                                        {
                                          a: `We agree on acceptance checks before building. If a step fails, we fix it or stop and agree on what happens next before moving on.`,
                                          id: `PwuWo11CP`,
                                          q: `What if the setup doesn’t pass the checks?`,
                                        },
                                        {
                                          a: `No. Start with the free look. Choose a diagnosis or build only when it makes sense. You can stop after any step and keep the work you’ve received.`,
                                          id: `PWYp6AEGR`,
                                          q: `Do I have to buy the whole process?`,
                                        },
                                      ],
                                      layoutId: `kpiGH39Mr`,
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
                    /*#__PURE__*/ s(d.div, {
                      className: `framer-pcorxk`,
                      "data-border": !0,
                      "data-framer-name": `CTA`,
                      id: ve,
                      layout: P,
                      ref: ye,
                      children: /*#__PURE__*/ o(`div`, {
                        className: `framer-lh7wq4`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-u01wdd`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ s(E, {
                              children: /*#__PURE__*/ s(S, {
                                className: `framer-137p2li-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `oRERCAPFs`,
                                scopeId: `AUuHNP92i`,
                                children: /*#__PURE__*/ s(z, {
                                  height: `100%`,
                                  id: `oRERCAPFs`,
                                  label: `Talk`,
                                  layoutId: `oRERCAPFs`,
                                  number: 5,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ o(`div`, {
                            className: `framer-1ypw3bq`,
                            "data-framer-name": `CTA Row`,
                            children: [
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-ow096`,
                                "data-framer-name": `CTA Copy`,
                                children: [
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-bqstb6-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `p5MK0QR5F`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(V, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `p5MK0QR5F`,
                                        label: `Bigger job?`,
                                        layoutId: `p5MK0QR5F`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ s(E, {
                                    children: /*#__PURE__*/ s(S, {
                                      className: `framer-13t1m90-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `O1I4YrqBg`,
                                      scopeId: `AUuHNP92i`,
                                      children: /*#__PURE__*/ s(H, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `O1I4YrqBg`,
                                        layoutId: `O1I4YrqBg`,
                                        maxCh: 0,
                                        muted: `That’s what the free look is for.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Not sure where to start?`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ o(`div`, {
                                className: `framer-p2h6d4`,
                                "data-framer-name": `Side`,
                                children: [
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1wxgryq`,
                                    "data-framer-name": `CTA Lead`,
                                    children: /*#__PURE__*/ s(j, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ s(r, {
                                        children: /*#__PURE__*/ s(`p`, {
                                          className: `framer-styles-preset-kfwrcf`,
                                          "data-styles-preset": `KVzea2KJ1`,
                                          dir: `auto`,
                                          children: `One messy handoff or a whole office workflow. Tell me what’s happening. The first conversation is free, you don’t need to know the fix, and one example is enough.`,
                                        }),
                                      }),
                                      className: `framer-1vbcf67`,
                                      "data-framer-name": `Lead`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ o(`div`, {
                                    className: `framer-w3k2er`,
                                    "data-framer-name": `Buttons`,
                                    children: [
                                      /*#__PURE__*/ s(h, {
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
                                          /*#__PURE__*/ s(E, {
                                            children: /*#__PURE__*/ s(S, {
                                              className: `framer-tyx9w7-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `bo73pDbwd`,
                                              scopeId: `AUuHNP92i`,
                                              children: /*#__PURE__*/ s(M, {
                                                breakpoint: D,
                                                overrides: {
                                                  bOii1Va5B: { link: e[1] },
                                                  gQPyCpSvo: {
                                                    fill: !0,
                                                    link: e[2],
                                                    style: { width: `100%` },
                                                  },
                                                },
                                                children: /*#__PURE__*/ s(F, {
                                                  arrow: !0,
                                                  fill: !1,
                                                  height: `100%`,
                                                  id: `bo73pDbwd`,
                                                  label: `Find my bottleneck`,
                                                  layoutId: `bo73pDbwd`,
                                                  link: e[0],
                                                  newTab: !1,
                                                  submit: !1,
                                                  surface: `light`,
                                                  variant: Z(`primary`),
                                                  visual: !1,
                                                  width: `100%`,
                                                }),
                                              }),
                                            }),
                                          }),
                                      }),
                                      /*#__PURE__*/ s(h, {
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
                                          /*#__PURE__*/ s(E, {
                                            children: /*#__PURE__*/ s(S, {
                                              className: `framer-1b59jgg-container`,
                                              "data-code-component-plugin-id": `mcp001`,
                                              isAuthoredByUser: !0,
                                              nodeId: `rCO_WX8up`,
                                              scopeId: `AUuHNP92i`,
                                              children: /*#__PURE__*/ s(M, {
                                                breakpoint: D,
                                                overrides: {
                                                  bOii1Va5B: { link: e[1] },
                                                  gQPyCpSvo: {
                                                    fill: !0,
                                                    link: e[2],
                                                    style: { width: `100%` },
                                                  },
                                                },
                                                children: /*#__PURE__*/ s(F, {
                                                  arrow: !1,
                                                  fill: !1,
                                                  height: `100%`,
                                                  id: `rCO_WX8up`,
                                                  label: `See the services`,
                                                  layoutId: `rCO_WX8up`,
                                                  link: e[0],
                                                  newTab: !1,
                                                  submit: !1,
                                                  surface: `light`,
                                                  variant: Z(`secondary`),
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
                            ],
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Gt = [
        `.framer-mYKyR.framer-5nwyn9, .framer-mYKyR .framer-5nwyn9 { display: block; }`,
        `.framer-mYKyR.framer-1tuetrd { align-content: center; align-items: center; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1280px; }`,
        `.framer-mYKyR .framer-8vxw11 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-mYKyR .framer-1ih7k7f { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1mhwayh { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 90px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1deigoh { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; max-width: 736px; padding: 0px; position: absolute; right: 0px; top: 0px; width: 62%; }`,
        `.framer-mYKyR .framer-1w2902p-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-di665f { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 51px; height: min-content; justify-content: flex-start; padding: 0px 43px 77px 43px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-mYKyR .framer-9936ux { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; height: min-content; justify-content: space-between; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-bp3gbr-container, .framer-mYKyR .framer-yl3sa2-container, .framer-mYKyR .framer-o734r6-container, .framer-mYKyR .framer-1je8h72-container, .framer-mYKyR .framer-1y8bmlu-container, .framer-mYKyR .framer-133i89q-container, .framer-mYKyR .framer-14fat8n-container, .framer-mYKyR .framer-v5a0to-container, .framer-mYKyR .framer-ndtftc-container, .framer-mYKyR .framer-15zv9i5-container, .framer-mYKyR .framer-hvrb6q-container, .framer-mYKyR .framer-1bfev2b-container, .framer-mYKyR .framer-udq75n-container, .framer-mYKyR .framer-dvegm8-container, .framer-mYKyR .framer-14860mo-container, .framer-mYKyR .framer-bqstb6-container, .framer-mYKyR .framer-tyx9w7-container, .framer-mYKyR .framer-1b59jgg-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-mYKyR .framer-16wzz8k { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1fad775-container, .framer-mYKyR .framer-8p02xg-container, .framer-mYKyR .framer-kgeojg-container, .framer-mYKyR .framer-1fwhrux-container, .framer-mYKyR .framer-1dagbif-container, .framer-mYKyR .framer-1r0iqt9-container, .framer-mYKyR .framer-9bl83u-container, .framer-mYKyR .framer-2dvzgf-container, .framer-mYKyR .framer-hi8pgt-container, .framer-mYKyR .framer-1eh00wc-container, .framer-mYKyR .framer-h8obb-container, .framer-mYKyR .framer-137p2li-container, .framer-mYKyR .framer-13t1m90-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-15hihk4 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-vl5oet, .framer-mYKyR .framer-suwnw, .framer-mYKyR .framer-19yf30a, .framer-mYKyR .framer-1vbcf67 { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-mYKyR .framer-1s9ofsz { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-mYKyR .framer-16ibmre { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 0px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1ekb4a7 { align-content: center; align-items: center; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 100%; justify-content: space-between; justify-self: center; padding: 18px 43px 18px 43px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-obdy24, .framer-mYKyR .framer-1espl7b, .framer-mYKyR .framer-1nucmfa, .framer-mYKyR .framer-1e2hbn6, .framer-mYKyR .framer-jzln36, .framer-mYKyR .framer-8fspzg, .framer-mYKyR .framer-1adyroa, .framer-mYKyR .framer-1uas05g, .framer-mYKyR .framer-y5g783, .framer-mYKyR .framer-51tx75 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-mYKyR .framer-ds7goo, .framer-mYKyR .framer-t6ss6 { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 100%; justify-content: space-between; justify-self: center; padding: 18px 43px 18px 43px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-s5ykkf, .framer-mYKyR .framer-1vo4zmg, .framer-mYKyR .framer-1fehgm9, .framer-mYKyR .framer-pcorxk { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-mYKyR .framer-wczhyl, .framer-mYKyR .framer-1sxszbe, .framer-mYKyR .framer-19ns75a { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 40px 88px 40px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-et4me3, .framer-mYKyR .framer-1712t65, .framer-mYKyR .framer-1solqzg, .framer-mYKyR .framer-1o5xxo1, .framer-mYKyR .framer-u01wdd { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 2; }`,
        `.framer-mYKyR .framer-vf520a, .framer-mYKyR .framer-1lpyysr { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 0px 56px 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-p7n1is, .framer-mYKyR .framer-1o73wv, .framer-mYKyR .framer-1t0b9qt { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-xten0d, .framer-mYKyR .framer-1eofouh, .framer-mYKyR .framer-1lshoaj { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-1k071d6, .framer-mYKyR .framer-1qegyc0, .framer-mYKyR .framer-1k0b0cr, .framer-mYKyR .framer-1c3shj5, .framer-mYKyR .framer-mrr92i, .framer-mYKyR .framer-1d8wzb8, .framer-mYKyR .framer-1wxgryq { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-g6qi2m { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-mYKyR .framer-1qrigo8 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: auto; overflow-y: hidden; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-yf2ody { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 640px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1lnarw3 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: var(--token-b2e2d002-7086-46e9-99c5-d6f79faefee4, #f5f5f3); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-pb3htt, .framer-mYKyR .framer-11meur1, .framer-mYKyR .framer-khojn9, .framer-mYKyR .framer-18z69mx, .framer-mYKyR .framer-zj9t8e, .framer-mYKyR .framer-1u5xgxj, .framer-mYKyR .framer-19nd5wb, .framer-mYKyR .framer-15lmhty, .framer-mYKyR .framer-1vdp70c, .framer-mYKyR .framer-1cdqesk, .framer-mYKyR .framer-14ht8fz, .framer-mYKyR .framer-78pr2p, .framer-mYKyR .framer-736i8a, .framer-mYKyR .framer-eqxtf2, .framer-mYKyR .framer-1xbb1lz, .framer-mYKyR .framer-ws171v, .framer-mYKyR .framer-umj8qz, .framer-mYKyR .framer-1c5wl1y, .framer-mYKyR .framer-j51sj1, .framer-mYKyR .framer-w0h56r, .framer-mYKyR .framer-dx94h8, .framer-mYKyR .framer-1ysqmt9, .framer-mYKyR .framer-v7k1a1, .framer-mYKyR .framer-14yfxgx, .framer-mYKyR .framer-1bggpqi, .framer-mYKyR .framer-a0e98b { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 192px; padding: 14px 20px 14px 20px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-11mwryd, .framer-mYKyR .framer-ateqtf, .framer-mYKyR .framer-13kac1v { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 112px; padding: 14px 20px 14px 20px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-3qmg0e, .framer-mYKyR .framer-5l4vvz, .framer-mYKyR .framer-cg9yp3, .framer-mYKyR .framer-gl6xds, .framer-mYKyR .framer-ywo306 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 16px 20px 10px 20px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-y7nv5s, .framer-mYKyR .framer-m81bz2, .framer-mYKyR .framer-1baseut, .framer-mYKyR .framer-nh6nh7, .framer-mYKyR .framer-1tla78e, .framer-mYKyR .framer-sipwsb, .framer-mYKyR .framer-1nbhhbe, .framer-mYKyR .framer-1saoyee, .framer-mYKyR .framer-1tzbtsz, .framer-mYKyR .framer-t4m5on, .framer-mYKyR .framer-tjm1ln, .framer-mYKyR .framer-9ttuuo, .framer-mYKyR .framer-qazpi4, .framer-mYKyR .framer-1bls2rw, .framer-mYKyR .framer-13bvlfr, .framer-mYKyR .framer-eh6gyt, .framer-mYKyR .framer-1pwd7u1, .framer-mYKyR .framer-u1hb7t, .framer-mYKyR .framer-adlym8, .framer-mYKyR .framer-vo0llw, .framer-mYKyR .framer-1inieab, .framer-mYKyR .framer-xv5y8k, .framer-mYKyR .framer-4routo, .framer-mYKyR .framer-7ffofj, .framer-mYKyR .framer-d5otf2, .framer-mYKyR .framer-68d15y, .framer-mYKyR .framer-yrsqz, .framer-mYKyR .framer-i9entd, .framer-mYKyR .framer-1b6zex2, .framer-mYKyR .framer-1fq8g1m, .framer-mYKyR .framer-n8xbuq, .framer-mYKyR .framer-1tlolyv, .framer-mYKyR .framer-u32x2u, .framer-mYKyR .framer-1t9ebab, .framer-mYKyR .framer-b782nm, .framer-mYKyR .framer-bb972x, .framer-mYKyR .framer-43tgai, .framer-mYKyR .framer-1j7hma0, .framer-mYKyR .framer-1gvvrlv, .framer-mYKyR .framer-5mxppb, .framer-mYKyR .framer-g8m8z3, .framer-mYKyR .framer-ho81vp, .framer-mYKyR .framer-ic7i0t, .framer-mYKyR .framer-2v88l5, .framer-mYKyR .framer-m1f3bl, .framer-mYKyR .framer-nfz44j, .framer-mYKyR .framer-375ji7, .framer-mYKyR .framer-biegov, .framer-mYKyR .framer-3x3rdo, .framer-mYKyR .framer-cr8bbv, .framer-mYKyR .framer-jdxkrf, .framer-mYKyR .framer-17vj12z, .framer-mYKyR .framer-mjduj7, .framer-mYKyR .framer-o6rxee, .framer-mYKyR .framer-1sof2ia, .framer-mYKyR .framer-up7xld, .framer-mYKyR .framer-18vmjz6, .framer-mYKyR .framer-nrk66y, .framer-mYKyR .framer-17x3pvt, .framer-mYKyR .framer-7s2gqs, .framer-mYKyR .framer-143pa48, .framer-mYKyR .framer-x5dqgl, .framer-mYKyR .framer-1hfdz90, .framer-mYKyR .framer-h9okfw, .framer-mYKyR .framer-1oyadop, .framer-mYKyR .framer-1ev0by4, .framer-mYKyR .framer-1y48qdt, .framer-mYKyR .framer-e2u1tp, .framer-mYKyR .framer-q8zv67, .framer-mYKyR .framer-6s2l0c, .framer-mYKyR .framer-jsm8wr, .framer-mYKyR .framer-z3bbbh, .framer-mYKyR .framer-h64pwm, .framer-mYKyR .framer-1xg8e8g, .framer-mYKyR .framer-1s0echg, .framer-mYKyR .framer-7acvxf, .framer-mYKyR .framer-7h2uov, .framer-mYKyR .framer-d10l8k, .framer-mYKyR .framer-1o80ozu, .framer-mYKyR .framer-ovgxe4, .framer-mYKyR .framer-ozrv1y, .framer-mYKyR .framer-pypcjf, .framer-mYKyR .framer-1aztqa4, .framer-mYKyR .framer-s33d9v, .framer-mYKyR .framer-17kh20w, .framer-mYKyR .framer-g0jqte, .framer-mYKyR .framer-1gc9mo8, .framer-mYKyR .framer-1ppommu, .framer-mYKyR .framer-1sv7k8h, .framer-mYKyR .framer-m5vdcc, .framer-mYKyR .framer-1xlwdx4, .framer-mYKyR .framer-80hzf1, .framer-mYKyR .framer-24vvr9, .framer-mYKyR .framer-1s5vwc3, .framer-mYKyR .framer-sbxh4t, .framer-mYKyR .framer-1wbkg9f, .framer-mYKyR .framer-50ovn9, .framer-mYKyR .framer-15xwids, .framer-mYKyR .framer-42axuw, .framer-mYKyR .framer-1da9qvg, .framer-mYKyR .framer-1wxd1z4, .framer-mYKyR .framer-1oojkip, .framer-mYKyR .framer-1i1s6q, .framer-mYKyR .framer-15h0a6c, .framer-mYKyR .framer-q4g2j4, .framer-mYKyR .framer-1d7ievf, .framer-mYKyR .framer-14pdpgt, .framer-mYKyR .framer-1yli0mv, .framer-mYKyR .framer-1u1q3ui, .framer-mYKyR .framer-1hro1pv, .framer-mYKyR .framer-z1fvs4, .framer-mYKyR .framer-cb41g5, .framer-mYKyR .framer-1159dg5 { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-mYKyR .framer-1fmf5v1, .framer-mYKyR .framer-wziynj, .framer-mYKyR .framer-17rxnrp, .framer-mYKyR .framer-qr1g92, .framer-mYKyR .framer-tl0ufd { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; }`,
        `.framer-mYKyR .framer-cb1r0q, .framer-mYKyR .framer-1v5clu8, .framer-mYKyR .framer-1kjrkme, .framer-mYKyR .framer-4i65ag, .framer-mYKyR .framer-pa5y99 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; min-width: 192px; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-yz7sxy, .framer-mYKyR .framer-spq2b0, .framer-mYKyR .framer-u91oti, .framer-mYKyR .framer-1i1nxy2, .framer-mYKyR .framer-qx0ye4, .framer-mYKyR .framer-1mqp0cn, .framer-mYKyR .framer-1hcghr2, .framer-mYKyR .framer-hdxjjm, .framer-mYKyR .framer-1amgcy4, .framer-mYKyR .framer-1c3cmwx, .framer-mYKyR .framer-13o5z6f, .framer-mYKyR .framer-7hrk65, .framer-mYKyR .framer-1sesz9d, .framer-mYKyR .framer-1dbleht, .framer-mYKyR .framer-15x8c25 { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 100%; justify-content: flex-start; min-width: 112px; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-1sywtxu, .framer-mYKyR .framer-1yhx1pv, .framer-mYKyR .framer-1xtx09u, .framer-mYKyR .framer-bexlde, .framer-mYKyR .framer-8uc7ez, .framer-mYKyR .framer-zogwzy, .framer-mYKyR .framer-18s0cml, .framer-mYKyR .framer-v6m4ta, .framer-mYKyR .framer-1i2tox5, .framer-mYKyR .framer-1idieai, .framer-mYKyR .framer-1qfifqu, .framer-mYKyR .framer-1tol2sf, .framer-mYKyR .framer-17pcz1j, .framer-mYKyR .framer-8c6yp, .framer-mYKyR .framer-8azj98, .framer-mYKyR .framer-1pp1crf, .framer-mYKyR .framer-az26b1, .framer-mYKyR .framer-1eml9vq, .framer-mYKyR .framer-8zjklw, .framer-mYKyR .framer-4ynp0j, .framer-mYKyR .framer-xh70ak, .framer-mYKyR .framer-7l4kia, .framer-mYKyR .framer-1s0zfkj, .framer-mYKyR .framer-10439n8 { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-9917f0, .framer-mYKyR .framer-1h03uu6, .framer-mYKyR .framer-29kjq3, .framer-mYKyR .framer-1ghtl1k, .framer-mYKyR .framer-1az9iz0, .framer-mYKyR .framer-4a1q7d, .framer-mYKyR .framer-1om84rf, .framer-mYKyR .framer-y9abrj, .framer-mYKyR .framer-1b5ih2c, .framer-mYKyR .framer-5zf7vs, .framer-mYKyR .framer-1wyk7rq, .framer-mYKyR .framer-10f4hgv, .framer-mYKyR .framer-awinju, .framer-mYKyR .framer-dusmsn, .framer-mYKyR .framer-gagslx, .framer-mYKyR .framer-131q532, .framer-mYKyR .framer-1ybspi1, .framer-mYKyR .framer-1hs1ydg, .framer-mYKyR .framer-jg4ofu, .framer-mYKyR .framer-1ah2bat, .framer-mYKyR .framer-k7born, .framer-mYKyR .framer-3wisd6, .framer-mYKyR .framer-1ixmm0j, .framer-mYKyR .framer-eiv42x, .framer-mYKyR .framer-kscfwy, .framer-mYKyR .framer-q0a7v, .framer-mYKyR .framer-tjfh8g, .framer-mYKyR .framer-11s0d06, .framer-mYKyR .framer-1u5czve, .framer-mYKyR .framer-n5unjv, .framer-mYKyR .framer-1ocq9r4, .framer-mYKyR .framer-1d7ybxs, .framer-mYKyR .framer-1xf6hk1, .framer-mYKyR .framer-1fd3bxa, .framer-mYKyR .framer-149sc, .framer-mYKyR .framer-1bxamh7, .framer-mYKyR .framer-1jxc8z0, .framer-mYKyR .framer-qpbybz, .framer-mYKyR .framer-1aejqjt, .framer-mYKyR .framer-lnbg34, .framer-mYKyR .framer-1pfpd1j, .framer-mYKyR .framer-kr31d8, .framer-mYKyR .framer-jk6g6o, .framer-mYKyR .framer-1q3dw9u, .framer-mYKyR .framer-nov62u, .framer-mYKyR .framer-11qyhf5, .framer-mYKyR .framer-w5vufk, .framer-mYKyR .framer-w8vxag, .framer-mYKyR .framer-2ffqsi, .framer-mYKyR .framer-i9i4u3, .framer-mYKyR .framer-2ugp35, .framer-mYKyR .framer-79ra06, .framer-mYKyR .framer-1e7ktms, .framer-mYKyR .framer-7t9ns0, .framer-mYKyR .framer-aa6mg0, .framer-mYKyR .framer-1tbl41x, .framer-mYKyR .framer-1j3i359, .framer-mYKyR .framer-em4j92, .framer-mYKyR .framer-6opmt3, .framer-mYKyR .framer-l4a2hn, .framer-mYKyR .framer-j4gcy4, .framer-mYKyR .framer-1gipx3x, .framer-mYKyR .framer-1uv6qkn, .framer-mYKyR .framer-kmwsqb, .framer-mYKyR .framer-18ksu4d, .framer-mYKyR .framer-12xenqm, .framer-mYKyR .framer-1ug19v5, .framer-mYKyR .framer-1nufnq6, .framer-mYKyR .framer-1lzk5pd, .framer-mYKyR .framer-12espmg, .framer-mYKyR .framer-1enxinv, .framer-mYKyR .framer-10hrmbo, .framer-mYKyR .framer-1579ewn, .framer-mYKyR .framer-16dw4pr, .framer-mYKyR .framer-vhqzuc { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; min-width: 112px; padding: 14px 20px 14px 20px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-y6pe2u { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1rdpz6a { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 0px 88px 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-57hsqf { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 43px 56px 43px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1ufhq7h { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); display: grid; flex: none; gap: 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-u0cumc, .framer-mYKyR .framer-1pfl0mi, .framer-mYKyR .framer-1uvwxw2, .framer-mYKyR .framer-1off2vg { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; justify-self: center; padding: 28px 24px 24px 24px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-126e9cf, .framer-mYKyR .framer-7jug15, .framer-mYKyR .framer-5lauqi, .framer-mYKyR .framer-hhslke { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: center; padding: 0px; position: absolute; right: 16px; top: 14px; width: min-content; }`,
        `.framer-mYKyR .framer-17kah0q, .framer-mYKyR .framer-1oyjs7, .framer-mYKyR .framer-eyfqm, .framer-mYKyR .framer-xem5oo { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 60px; justify-content: center; padding: 0px; position: relative; width: 80px; }`,
        `.framer-mYKyR .framer-10zu3is-container, .framer-mYKyR .framer-1hzfhbb-container, .framer-mYKyR .framer-vumgtn-container, .framer-mYKyR .framer-4vygr5-container { flex: none; height: 60px; position: relative; width: 80px; }`,
        `.framer-mYKyR .framer-15ymlt4, .framer-mYKyR .framer-z9bd07, .framer-mYKyR .framer-179i2to, .framer-mYKyR .framer-8ciiyt { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 20px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1xhad14, .framer-mYKyR .framer-1xs5ejf, .framer-mYKyR .framer-1imibl0, .framer-mYKyR .framer-mpisww { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-mYKyR .framer-1vsi7dl { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-6n6r7n, .framer-mYKyR .framer-ow096 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-1bm0dwt { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-lh7wq4 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 104px 40px 104px 40px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-1ypw3bq { align-content: flex-end; align-items: flex-end; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-mYKyR .framer-p2h6d4 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-mYKyR .framer-w3k2er { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px 16px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        ...he,
        ...He,
        ...P,
        ...Ee,
        ...Tt,
        ...lt,
        ..._t,
        ...pt,
        ...xt,
        `.framer-mYKyR[data-border="true"]::after, .framer-mYKyR [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1279.98px) { .framer-mYKyR.framer-1tuetrd { width: 810px; } .framer-mYKyR .framer-8vxw11, .framer-mYKyR .framer-s5ykkf, .framer-mYKyR .framer-g6qi2m, .framer-mYKyR .framer-1vo4zmg, .framer-mYKyR .framer-1fehgm9, .framer-mYKyR .framer-pcorxk { padding: 0px 23px 0px 23px; } .framer-mYKyR .framer-1mhwayh { padding: 57px 0px 0px 0px; } .framer-mYKyR .framer-di665f { gap: 32px; padding: 0px 26px 49px 26px; } .framer-mYKyR .framer-15hihk4 { gap: 32px; } .framer-mYKyR .framer-1ekb4a7, .framer-mYKyR .framer-ds7goo, .framer-mYKyR .framer-t6ss6 { flex-wrap: wrap; padding: 18px 26px 18px 26px; } .framer-mYKyR .framer-wczhyl, .framer-mYKyR .framer-1sxszbe, .framer-mYKyR .framer-19ns75a { padding: 56px 26px 56px 26px; } .framer-mYKyR .framer-vf520a, .framer-mYKyR .framer-1lpyysr { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-mYKyR .framer-p7n1is, .framer-mYKyR .framer-1o73wv, .framer-mYKyR .framer-1t0b9qt { flex: none; width: 60%; } .framer-mYKyR .framer-xten0d, .framer-mYKyR .framer-1eofouh, .framer-mYKyR .framer-1lshoaj, .framer-mYKyR .framer-6n6r7n, .framer-mYKyR .framer-1bm0dwt { flex: none; width: 100%; } .framer-mYKyR .framer-1rdpz6a { padding: 56px 0px 56px 0px; } .framer-mYKyR .framer-57hsqf { flex-direction: column; gap: 32px; padding: 0px 26px 48px 26px; } .framer-mYKyR .framer-1ufhq7h { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } .framer-mYKyR .framer-1vsi7dl { flex-direction: column; gap: 48px; } .framer-mYKyR .framer-lh7wq4 { padding: 72px 26px 72px 26px; }}`,
        `@media (max-width: 809.98px) { .framer-mYKyR.framer-1tuetrd { width: 390px; } .framer-mYKyR .framer-8vxw11, .framer-mYKyR .framer-s5ykkf, .framer-mYKyR .framer-g6qi2m, .framer-mYKyR .framer-1vo4zmg, .framer-mYKyR .framer-1fehgm9, .framer-mYKyR .framer-pcorxk { padding: 0px 16px 0px 16px; } .framer-mYKyR .framer-1mhwayh { padding: 56px 0px 0px 0px; } .framer-mYKyR .framer-di665f { gap: 32px; padding: 0px 16px 48px 16px; } .framer-mYKyR .framer-15hihk4 { gap: 32px; } .framer-mYKyR .framer-1s9ofsz { flex-wrap: wrap; width: 100%; } .framer-mYKyR .framer-yl3sa2-container, .framer-mYKyR .framer-o734r6-container, .framer-mYKyR .framer-tyx9w7-container, .framer-mYKyR .framer-1b59jgg-container { flex: 1 0 0px; width: 1px; } .framer-mYKyR .framer-16ibmre { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(3, minmax(0, 1fr)); } .framer-mYKyR .framer-1ekb4a7 { padding: 18px 16px 18px 16px; } .framer-mYKyR .framer-ds7goo, .framer-mYKyR .framer-t6ss6 { --border-left-width: 0px; --border-top-width: 1px; padding: 18px 16px 18px 16px; } .framer-mYKyR .framer-wczhyl, .framer-mYKyR .framer-1sxszbe, .framer-mYKyR .framer-19ns75a { padding: 56px 16px 56px 16px; } .framer-mYKyR .framer-vf520a, .framer-mYKyR .framer-1lpyysr { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-mYKyR .framer-p7n1is, .framer-mYKyR .framer-1o73wv, .framer-mYKyR .framer-1t0b9qt { flex: none; width: 60%; } .framer-mYKyR .framer-xten0d, .framer-mYKyR .framer-1eofouh, .framer-mYKyR .framer-1lshoaj, .framer-mYKyR .framer-6n6r7n, .framer-mYKyR .framer-1bm0dwt, .framer-mYKyR .framer-ow096, .framer-mYKyR .framer-p2h6d4 { flex: none; width: 100%; } .framer-mYKyR .framer-yf2ody { min-width: 0px; } .framer-mYKyR .framer-1lnarw3, .framer-mYKyR .framer-1fmf5v1, .framer-mYKyR .framer-1sywtxu, .framer-mYKyR .framer-1yhx1pv, .framer-mYKyR .framer-1xtx09u, .framer-mYKyR .framer-bexlde, .framer-mYKyR .framer-8uc7ez, .framer-mYKyR .framer-wziynj, .framer-mYKyR .framer-zogwzy, .framer-mYKyR .framer-18s0cml, .framer-mYKyR .framer-v6m4ta, .framer-mYKyR .framer-1i2tox5, .framer-mYKyR .framer-1idieai, .framer-mYKyR .framer-17rxnrp, .framer-mYKyR .framer-1qfifqu, .framer-mYKyR .framer-1tol2sf, .framer-mYKyR .framer-17pcz1j, .framer-mYKyR .framer-8c6yp, .framer-mYKyR .framer-8azj98, .framer-mYKyR .framer-qr1g92, .framer-mYKyR .framer-1pp1crf, .framer-mYKyR .framer-az26b1, .framer-mYKyR .framer-1eml9vq, .framer-mYKyR .framer-8zjklw, .framer-mYKyR .framer-4ynp0j, .framer-mYKyR .framer-tl0ufd, .framer-mYKyR .framer-xh70ak, .framer-mYKyR .framer-7l4kia, .framer-mYKyR .framer-1s0zfkj, .framer-mYKyR .framer-10439n8, .framer-mYKyR .framer-y6pe2u { flex-direction: column; } .framer-mYKyR .framer-pb3htt, .framer-mYKyR .framer-11mwryd, .framer-mYKyR .framer-ateqtf, .framer-mYKyR .framer-13kac1v, .framer-mYKyR .framer-cb1r0q, .framer-mYKyR .framer-yz7sxy, .framer-mYKyR .framer-spq2b0, .framer-mYKyR .framer-u91oti, .framer-mYKyR .framer-11meur1, .framer-mYKyR .framer-9917f0, .framer-mYKyR .framer-1h03uu6, .framer-mYKyR .framer-29kjq3, .framer-mYKyR .framer-khojn9, .framer-mYKyR .framer-1ghtl1k, .framer-mYKyR .framer-1az9iz0, .framer-mYKyR .framer-4a1q7d, .framer-mYKyR .framer-18z69mx, .framer-mYKyR .framer-1om84rf, .framer-mYKyR .framer-y9abrj, .framer-mYKyR .framer-1b5ih2c, .framer-mYKyR .framer-zj9t8e, .framer-mYKyR .framer-5zf7vs, .framer-mYKyR .framer-1wyk7rq, .framer-mYKyR .framer-10f4hgv, .framer-mYKyR .framer-1u5xgxj, .framer-mYKyR .framer-awinju, .framer-mYKyR .framer-dusmsn, .framer-mYKyR .framer-gagslx, .framer-mYKyR .framer-1v5clu8, .framer-mYKyR .framer-1i1nxy2, .framer-mYKyR .framer-qx0ye4, .framer-mYKyR .framer-1mqp0cn, .framer-mYKyR .framer-19nd5wb, .framer-mYKyR .framer-131q532, .framer-mYKyR .framer-1ybspi1, .framer-mYKyR .framer-1hs1ydg, .framer-mYKyR .framer-15lmhty, .framer-mYKyR .framer-jg4ofu, .framer-mYKyR .framer-1ah2bat, .framer-mYKyR .framer-k7born, .framer-mYKyR .framer-1vdp70c, .framer-mYKyR .framer-3wisd6, .framer-mYKyR .framer-1ixmm0j, .framer-mYKyR .framer-eiv42x, .framer-mYKyR .framer-1cdqesk, .framer-mYKyR .framer-kscfwy, .framer-mYKyR .framer-q0a7v, .framer-mYKyR .framer-tjfh8g, .framer-mYKyR .framer-14ht8fz, .framer-mYKyR .framer-11s0d06, .framer-mYKyR .framer-1u5czve, .framer-mYKyR .framer-n5unjv, .framer-mYKyR .framer-1kjrkme, .framer-mYKyR .framer-1hcghr2, .framer-mYKyR .framer-hdxjjm, .framer-mYKyR .framer-1amgcy4, .framer-mYKyR .framer-78pr2p, .framer-mYKyR .framer-1ocq9r4, .framer-mYKyR .framer-1d7ybxs, .framer-mYKyR .framer-1xf6hk1, .framer-mYKyR .framer-736i8a, .framer-mYKyR .framer-1fd3bxa, .framer-mYKyR .framer-149sc, .framer-mYKyR .framer-1bxamh7, .framer-mYKyR .framer-eqxtf2, .framer-mYKyR .framer-1jxc8z0, .framer-mYKyR .framer-qpbybz, .framer-mYKyR .framer-1aejqjt, .framer-mYKyR .framer-1xbb1lz, .framer-mYKyR .framer-lnbg34, .framer-mYKyR .framer-1pfpd1j, .framer-mYKyR .framer-kr31d8, .framer-mYKyR .framer-ws171v, .framer-mYKyR .framer-jk6g6o, .framer-mYKyR .framer-1q3dw9u, .framer-mYKyR .framer-nov62u, .framer-mYKyR .framer-4i65ag, .framer-mYKyR .framer-1c3cmwx, .framer-mYKyR .framer-13o5z6f, .framer-mYKyR .framer-7hrk65, .framer-mYKyR .framer-umj8qz, .framer-mYKyR .framer-11qyhf5, .framer-mYKyR .framer-w5vufk, .framer-mYKyR .framer-w8vxag, .framer-mYKyR .framer-1c5wl1y, .framer-mYKyR .framer-2ffqsi, .framer-mYKyR .framer-i9i4u3, .framer-mYKyR .framer-2ugp35, .framer-mYKyR .framer-j51sj1, .framer-mYKyR .framer-79ra06, .framer-mYKyR .framer-1e7ktms, .framer-mYKyR .framer-7t9ns0, .framer-mYKyR .framer-w0h56r, .framer-mYKyR .framer-aa6mg0, .framer-mYKyR .framer-1tbl41x, .framer-mYKyR .framer-1j3i359, .framer-mYKyR .framer-dx94h8, .framer-mYKyR .framer-em4j92, .framer-mYKyR .framer-6opmt3, .framer-mYKyR .framer-l4a2hn, .framer-mYKyR .framer-pa5y99, .framer-mYKyR .framer-1sesz9d, .framer-mYKyR .framer-1dbleht, .framer-mYKyR .framer-15x8c25, .framer-mYKyR .framer-1ysqmt9, .framer-mYKyR .framer-j4gcy4, .framer-mYKyR .framer-1gipx3x, .framer-mYKyR .framer-1uv6qkn, .framer-mYKyR .framer-v7k1a1, .framer-mYKyR .framer-kmwsqb, .framer-mYKyR .framer-18ksu4d, .framer-mYKyR .framer-12xenqm, .framer-mYKyR .framer-14yfxgx, .framer-mYKyR .framer-1ug19v5, .framer-mYKyR .framer-1nufnq6, .framer-mYKyR .framer-1lzk5pd, .framer-mYKyR .framer-1bggpqi, .framer-mYKyR .framer-12espmg, .framer-mYKyR .framer-1enxinv, .framer-mYKyR .framer-10hrmbo, .framer-mYKyR .framer-a0e98b, .framer-mYKyR .framer-1579ewn, .framer-mYKyR .framer-16dw4pr, .framer-mYKyR .framer-vhqzuc { flex: none; min-width: 0px; width: 100%; } .framer-mYKyR .framer-1rdpz6a { padding: 56px 0px 56px 0px; } .framer-mYKyR .framer-57hsqf { flex-direction: column; gap: 32px; padding: 0px 16px 48px 16px; } .framer-mYKyR .framer-1ufhq7h { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } .framer-mYKyR .framer-1vsi7dl { flex-direction: column; gap: 48px; } .framer-mYKyR .framer-lh7wq4 { padding: 64px 16px 64px 16px; } .framer-mYKyR .framer-1ypw3bq { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 32px; }}`,
      ]),
      ($ = N(Wt, Gt, `framer-mYKyR`)),
      ($.displayName = `How it works`),
      ($.defaultProps = { height: 6792, width: 1280 }),
      _(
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
          ...Ot,
          ...kt,
          ...At,
          ...jt,
          ...Mt,
          ...Nt,
          ...Pt,
          ...Ft,
          ...It,
          ...X,
          ...y(_e),
          ...y(Ue),
          ...y(L),
          ...y(Oe),
          ...y(wt),
          ...y(ct),
          ...y(gt),
          ...y(ft),
          ...y(bt),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      ($.loader = { load: (e, t) => p([() => D(Y, {}, t)], t) }),
      (Kt = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerAUuHNP92i`,
            slots: [],
            annotations: {
              framerAutoSizeImages: `true`,
              framerResponsiveScreen: `true`,
              framerScrollSections: `{"OX93EzpNU":{"pattern":":OX93EzpNU","name":"top"},"tC5JB8IhC":{"pattern":":tC5JB8IhC","name":"plans"},"eds2ZLtDo":{"pattern":":eds2ZLtDo","name":"compare"},"NM9xtrJOT":{"pattern":":NM9xtrJOT","name":"usage"},"RsA67XWdg":{"pattern":":RsA67XWdg","name":"faq"},"UNv56kied":{"pattern":":UNv56kied","name":"cta"}}`,
              framerIntrinsicWidth: `1280`,
              framerContractVersion: `1`,
              framerImmutableVariables: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"bOii1Va5B":{"layout":["fixed","auto"]},"gQPyCpSvo":{"layout":["fixed","auto"]}}}`,
              framerColorSyntax: `true`,
              framerIntrinsicHeight: `6792`,
              framerLayoutTemplateFlowEffect: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
qt();
export { Kt as __FramerMetadata__, $ as default, Rt as queryParamNames };
//# sourceMappingURL=ROoDtU6fxLLa6j_H8Xohn_tZdkc10rKzcs00c3Dm1Jw.B5k1E_vD.mjs.map
