import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  A as t,
  C as n,
  P as r,
  _ as i,
  b as a,
  j as o,
  l as s,
  o as c,
  p as l,
  s as u,
  w as d,
  y as f,
} from "./react.Dxe_2v0O.mjs";
import { S as p, a as m, r as h, t as g } from "./motion.CD3k2nee.mjs";
import {
  C as _,
  D as v,
  E as y,
  L as b,
  R as x,
  Tt as S,
  U as C,
  _t as w,
  a as T,
  dt as E,
  f as ee,
  gt as D,
  i as O,
  k as te,
  lt as ne,
  mt as re,
  o as k,
  pt as ie,
  st as ae,
  ut as oe,
  w as A,
  x as j,
  yt as se,
} from "./framer.DYtsuU-a.mjs";
import {
  C as M,
  E as ce,
  G as N,
  K as le,
  L as P,
  O as F,
  W as ue,
  b as de,
  d as fe,
  f as pe,
  k as I,
  l as L,
  m as R,
  p as z,
  u as me,
  w as B,
  y as V,
} from "./toplevel-deps.D3eTI5LP.mjs";
import {
  a as he,
  c as ge,
  i as _e,
  l as H,
  n as ve,
  o as ye,
  r as be,
  s as xe,
  t as Se,
  u as Ce,
} from "./n2aszMrrn.BykFs_fu.mjs";
import { n as we, t as Te } from "./FAQ.DRbUlsfY.mjs";
import { n as Ee, t as U } from "./shared-lib.CNmyRR9D.mjs";
import { a as De, i as Oe, n as ke, o as Ae, r as je, t as Me } from "./RMW9PACEC.zITut68t.mjs";
import { i as Ne, n as Pe, r as Fe, t as Ie } from "./wlcrRFIeU.BFz_I8w6.mjs";
import { n as Le, t as W } from "./CellCoord.DpxkSP3P.mjs";
import { n as Re, t as ze } from "./IsoGrid.pSJxiJ6Y.mjs";
import { n as Be, t as Ve } from "./IsoIcon.BlJNUMNh.mjs";
import { a as G, i as He, n as Ue, o as We, r as Ge, t as Ke } from "./VSukZVdHu.B_IO_iTf.mjs";
import { i as qe, n as Je, r as Ye, t as Xe } from "./dnIN6JwSx.Bl-gzNcV.mjs";
import { i as Ze, n as Qe, r as $e, t as et } from "./TepdACu8s.p4CW1H9Z.mjs";
import { n as tt, r as nt } from "./DePNhOh3o.B8rRGykN.mjs";
function K({
  flow: e,
  accent: t = `agent`,
  blueNode: n = 0,
  grid: o = !0,
  layout: l = `auto`,
  label: u = ``,
  style: d,
}) {
  let p = a(null);
  N(p);
  let [m, h] = i(l === `column`),
    [g, _] = i(!1),
    v = S.current() === S.canvas;
  (f(() => {
    if (l !== `auto`) return h(l === `column`);
    let e = p.current;
    if (!e) return;
    let t = new ResizeObserver(() => h(e.clientWidth < lt));
    return (t.observe(e), () => t.disconnect());
  }, [l]),
    f(() => {
      let e = p.current;
      if (!e || v) return;
      let t = new IntersectionObserver((e) => _(!e[0].isIntersecting));
      return (t.observe(e), () => t.disconnect());
    }, [v]));
  let y = st(e);
  return /*#__PURE__*/ s(`div`, {
    ref: p,
    className:
      `tsl-fl` +
      (o ? ` is-grid` : ``) +
      (m ? ` is-narrow` : ``) +
      (g ? ` is-paused` : ``) +
      (v ? ` is-still` : ``),
    role: `list`,
    "aria-label": u || void 0,
    style: d,
    children: [
      P(),
      /*#__PURE__*/ c(`style`, { dangerouslySetInnerHTML: { __html: at } }),
      y.map((e, i) =>
        /*#__PURE__*/ s(
          r,
          {
            children: [
              /*#__PURE__*/ s(`div`, {
                role: `listitem`,
                className:
                  `tsl-fl_node` + (n === i + 1 || ct(e.type, e.name, t) ? ` is-agent` : ``),
                children: [
                  /*#__PURE__*/ s(`span`, {
                    className: `tsl-fl_n`,
                    children: [ot(i + 1), e.type ? ` \xb7 ${e.type}` : ``],
                  }),
                  /*#__PURE__*/ c(`span`, { className: `tsl-fl_name`, children: e.name }),
                ],
              }),
              i < y.length - 1 &&
                /*#__PURE__*/ c(`span`, { className: `tsl-fl_link`, "aria-hidden": `true` }),
            ],
          },
          i
        )
      ),
    ],
  });
}
var rt, it, at, ot, st, ct, lt;
function ut() {
  return (ut = e(() => {
    (u(),
      d(),
      C(),
      M(),
      (rt = `font-family:${F.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${I};font-weight:400`),
      (it = `background-color:${B.paper2};background-image:repeating-linear-gradient(30deg,transparent 0 23px,${B.line} 23px 24px),repeating-linear-gradient(150deg,transparent 0 23px,${B.line} 23px 24px)`),
      (at = `
.tsl-fl{display:flex;align-items:center;box-sizing:border-box;width:100%;padding:clamp(1.75rem,3cqw,2.75rem) clamp(1rem,2.5cqw,2rem);border:1px solid ${B.line};font-family:${F.body};color:${B.ink};background:transparent}
.tsl-fl.is-grid{${it}}
.tsl-fl_node{--d:5px;--side:${B.faceL};--side-2:${B.faceR};position:relative;flex:0 1 auto;min-width:0;display:grid;gap:.25rem;padding:.75rem .875rem;margin:0 5px 5px 0;background:${B.paper};border:1px solid ${B.ink};box-sizing:border-box}
.tsl-fl_node::before,.tsl-fl_node::after{content:"";position:absolute;border:1px solid ${B.ink};pointer-events:none;box-sizing:border-box}
.tsl-fl_node::before{top:-1px;left:calc(100% + 1px);width:calc(var(--d) + 1px);height:calc(100% + 2px);background:var(--side-2);border-left:0;transform-origin:0 0;transform:skewY(45deg)}
.tsl-fl_node::after{left:-1px;top:calc(100% + 1px);width:calc(100% + 2px);height:calc(var(--d) + 1px);background:var(--side);border-top:0;transform-origin:0 0;transform:skewX(45deg)}
.tsl-fl_node.is-agent{--side:${B.accent};--side-2:${B.accentSide};background:${B.accentTop};color:#FFFFFF}
.tsl-fl_n{${rt};color:${B.muted}}
.tsl-fl_node.is-agent .tsl-fl_n{color:rgba(255,255,255,.75)}
.tsl-fl_name{font-size:.9375rem;line-height:125%;font-weight:500;letter-spacing:-.01em}
.tsl-fl_link{position:relative;flex:1 1 1.25rem;min-width:.75rem;height:1px;background:${B.ink}}
.tsl-fl_link::after{content:"";position:absolute;top:-2px;left:0;width:5px;height:5px;background:${B.accent};animation:tsl-flowdot 2.2s linear infinite}
@keyframes tsl-flowdot{to{left:calc(100% - 5px)}}
@keyframes tsl-flowdot-v{to{top:calc(100% - 5px)}}
.tsl-fl.is-narrow{flex-direction:column;align-items:stretch}
.tsl-fl.is-narrow .tsl-fl_link{flex:0 0 1.25rem;width:1px;height:1.25rem;min-width:0;margin-left:1.5rem}
.tsl-fl.is-narrow .tsl-fl_link::after{left:-2px;top:0;animation-name:tsl-flowdot-v}
.tsl-fl.is-paused .tsl-fl_link::after{animation-play-state:paused}
.tsl-fl.is-still .tsl-fl_link::after{animation:none}
@media (prefers-reduced-motion:reduce){.tsl-fl_link::after{animation:none!important}}
`),
      (ot = (e) => String(e).padStart(2, `0`)),
      (st = (e) =>
        (e || ``)
          .split(
            `
`
          )
          .map((e) => e.trim())
          .filter(Boolean)
          .map((e) => {
            let t = e.indexOf(`:`);
            return t < 0
              ? { type: ``, name: e }
              : { type: e.slice(0, t).trim(), name: e.slice(t + 1).trim() };
          })),
      (ct = (e, t, n) => {
        let r = (n || ``).trim().toLowerCase();
        return r ? e.toLowerCase().includes(r) || t.toLowerCase() === r : !1;
      }),
      (lt = 708),
      (K.displayName = `Flow Line`),
      v(K, {
        flow: {
          type: k.String,
          title: `Flow`,
          displayTextArea: !0,
          defaultValue: `Sources: Postgres row
Logic: Join and check
Agent: Decide
Approval: Named person
Surface: Slack or API`,
          description: `One block per line: Type: Name. Numbers 01, 02… are added for you.`,
        },
        accent: {
          type: k.String,
          title: `Blue match`,
          defaultValue: `agent`,
          description: `Blocks whose type contains this word (or whose name is exactly it) turn blue. Empty = none.`,
        },
        blueNode: {
          type: k.Number,
          title: `Blue block #`,
          min: 0,
          max: 12,
          step: 1,
          displayStepper: !0,
          defaultValue: 0,
          description: `Also turn this block blue (1 = first). 0 = off.`,
        },
        grid: {
          type: k.Boolean,
          title: `Iso grid`,
          defaultValue: !0,
          enabledTitle: `On`,
          disabledTitle: `Off`,
          description: `Grey paper with 24px iso lines behind the blocks.`,
        },
        layout: {
          type: k.Enum,
          title: `Layout`,
          options: [`auto`, `row`, `column`],
          optionTitles: [`Auto`, `Row`, `Column`],
          defaultValue: `auto`,
          displaySegmentedControl: !0,
          description: `Auto stacks vertically when narrower than 708px.`,
        },
        label: {
          type: k.String,
          title: `Label`,
          defaultValue: ``,
          placeholder: `Workflow steps`,
          description: `Optional, read by screen readers.`,
        },
      }));
  }))();
}
function q(e) {
  let {
      run: t,
      status: n,
      axisMid: r,
      axisEnd: o,
      version: l,
      selected: u,
      steps: d,
      style: p,
    } = e,
    m = a(null),
    [h, g] = i(u),
    [_, v] = i(``),
    y = le(),
    b = S.current() === S.canvas,
    x = !y && !b,
    C = ue(m, 0.75, x);
  (f(() => g(u), [u]),
    f(() => {
      let e = m.current;
      if (!e) return;
      let t = new ResizeObserver(() => {
        let t = e.clientWidth;
        v(t < 682 ? `is-md is-sm` : t < 940 ? `is-md` : ``);
      });
      return (t.observe(e), () => t.disconnect());
    }, []));
  let w = Math.min(Math.max(0, h), Math.max(0, d.length - 1)),
    T = d[w],
    E = (e) => /agent/i.test(e.type);
  return /*#__PURE__*/ s(`div`, {
    ref: m,
    className: `tsl-in ` + _ + (x && !C ? ` is-wait` : ``),
    style: p,
    children: [
      P(),
      /*#__PURE__*/ c(`style`, { dangerouslySetInnerHTML: { __html: dt } }),
      /*#__PURE__*/ s(`div`, {
        className: `tsl-in_bar`,
        children: [
          /*#__PURE__*/ c(`span`, { children: t }),
          /*#__PURE__*/ s(`span`, {
            className: `tsl-in_status`,
            children: [
              /*#__PURE__*/ c(`span`, { className: `tsl-in_dot`, "aria-hidden": `true` }),
              n,
            ],
          }),
        ],
      }),
      /*#__PURE__*/ s(`div`, {
        className: `tsl-in_rows`,
        children: [
          /*#__PURE__*/ s(`div`, {
            className: `tsl-in_head`,
            children: [
              /*#__PURE__*/ c(`span`, { children: `Block` }),
              /*#__PURE__*/ c(`span`, { children: `Timeline` }),
              /*#__PURE__*/ c(`span`, { children: `Time` }),
            ],
          }),
          d.map((e, t) =>
            /*#__PURE__*/ s(
              `button`,
              {
                type: `button`,
                "aria-pressed": t === w,
                className: `tsl-in_row` + (E(e) ? ` is-agent` : ``) + (t === w ? ` is-active` : ``),
                onClick: () => g(t),
                children: [
                  /*#__PURE__*/ s(`span`, {
                    className: `tsl-in_name`,
                    children: [
                      /*#__PURE__*/ c(`span`, {
                        className: `tsl-in_tag` + (E(e) ? ` is-agent` : ``),
                        children: e.tag,
                      }),
                      /*#__PURE__*/ c(`span`, { children: e.name }),
                    ],
                  }),
                  /*#__PURE__*/ c(`span`, {
                    className: `tsl-in_track`,
                    children: /*#__PURE__*/ c(`span`, {
                      className: `tsl-in_seg`,
                      style: {
                        left: `${e.x}%`,
                        width: `max(3px, ${e.w}%)`,
                        transitionDelay: `${(t * 0.08).toFixed(2)}s`,
                      },
                    }),
                  }),
                  /*#__PURE__*/ c(`span`, { className: `tsl-in_ms`, children: e.dur }),
                ],
              },
              t
            )
          ),
          /*#__PURE__*/ s(`div`, {
            className: `tsl-in_axis`,
            children: [
              /*#__PURE__*/ c(`span`, { children: `Instant` }),
              /*#__PURE__*/ c(`span`, { children: r }),
              /*#__PURE__*/ c(`span`, { children: o }),
            ],
          }),
        ],
      }),
      T &&
        /*#__PURE__*/ s(`div`, {
          className: `tsl-in_detail`,
          "aria-live": `polite`,
          children: [
            /*#__PURE__*/ c(`span`, { className: `tsl-in_label`, children: `Selected block` }),
            /*#__PURE__*/ c(`h3`, { className: `tsl-in_title`, children: T.name }),
            /*#__PURE__*/ s(`div`, {
              className: `tsl-in_meta`,
              children: [
                /*#__PURE__*/ s(`div`, {
                  children: [
                    /*#__PURE__*/ c(`span`, { className: `k`, children: `Type` }),
                    /*#__PURE__*/ c(`span`, { children: T.type }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, {
                  children: [
                    /*#__PURE__*/ c(`span`, { className: `k`, children: `Duration` }),
                    /*#__PURE__*/ c(`span`, { children: T.dur }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, {
                  children: [
                    /*#__PURE__*/ c(`span`, { className: `k`, children: `Started` }),
                    /*#__PURE__*/ c(`span`, { children: T.start }),
                  ],
                }),
                /*#__PURE__*/ s(`div`, {
                  children: [
                    /*#__PURE__*/ c(`span`, { className: `k`, children: `Version` }),
                    /*#__PURE__*/ c(`span`, { children: l }),
                  ],
                }),
              ],
            }),
            /*#__PURE__*/ c(`pre`, { className: `tsl-in_code`, children: T.code }),
          ],
        }),
    ],
  });
}
var J, dt;
function ft() {
  return (ft = e(() => {
    (u(),
      d(),
      C(),
      M(),
      (J = `font-family:${F.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${I}`),
      (dt = `
.tsl-in{border:1px solid ${B.ink};background:${B.paper};display:grid;grid-template-columns:minmax(0,1.7fr) minmax(0,1fr);font-family:${F.body};color:${B.ink}}
.tsl-in_bar{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:.75rem 1.5rem;flex-wrap:wrap;padding:.875rem 1.25rem;background:${B.ink};color:${B.nightMuted};${J}}
.tsl-in_status{display:inline-flex;align-items:center;gap:.5rem;color:${B.nightText}}
.tsl-in_dot{width:6px;height:6px;background:${B.accent};flex:none;animation:tsl-blink 1.6s steps(2,jump-none) infinite}
@keyframes tsl-blink{50%{opacity:.25}}
.tsl-in_rows{display:grid;align-content:start;border-right:1px solid ${B.line};min-width:0}
.tsl-in_head,.tsl-in_row{display:grid;grid-template-columns:minmax(0,15rem) minmax(0,1fr) 4.5rem;gap:1rem;align-items:center;padding:.75rem 1.25rem;border-bottom:1px solid ${B.line}}
.tsl-in_head{${J};color:${B.muted};padding-block:.625rem}
.tsl-in_head span:last-child{text-align:right}
.tsl-in_row{all:unset;box-sizing:border-box;display:grid;grid-template-columns:minmax(0,15rem) minmax(0,1fr) 4.5rem;gap:1rem;align-items:center;padding:.75rem 1.25rem;border-bottom:1px solid ${B.line};cursor:pointer;font-family:${F.body};font-size:.875rem;line-height:130%;transition:background-color .2s;text-align:left;width:100%}
.tsl-in_row:hover{background:${B.paper2}}
.tsl-in_row.is-active{background:${B.accent}14}
.tsl-in_row:focus-visible{outline:2px solid ${B.accent};outline-offset:-2px}
.tsl-in_name{display:flex;gap:.625rem;align-items:center;min-width:0}
.tsl-in_name span:last-child{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tsl-in_tag{${J};display:inline-flex;align-items:center;height:1.375rem;padding-inline:.4375rem;border:1px solid ${B.line2};color:${B.ink2};flex:none}
.tsl-in_tag.is-agent{border-color:${B.accent};color:${B.accent}}
.tsl-in_track{position:relative;height:.625rem;background:repeating-linear-gradient(90deg,${B.line} 0 1px,transparent 1px 12.5%)}
.tsl-in_seg{position:absolute;top:0;bottom:0;background:${B.ink};transform-origin:left center;transition:transform 1.1s cubic-bezier(.19,1,.22,1)}
.tsl-in_row.is-agent .tsl-in_seg{background:${B.accent}}
.tsl-in.is-wait .tsl-in_seg{transform:scaleX(0);transition:none}
.tsl-in_ms{${J};text-align:right;color:${B.ink2}}
.tsl-in_axis{display:flex;justify-content:space-between;color:${B.muted};padding:.625rem 1.25rem;${J}}
.tsl-in_detail{padding:1.25rem;display:grid;gap:1rem;align-content:start;min-width:0}
.tsl-in_label{${J};color:${B.muted}}
.tsl-in_title{margin:0;font-family:${F.display};font-weight:360;font-variation-settings:${ce};font-size:1.25rem;line-height:125%;letter-spacing:-.02em}
.tsl-in_meta{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:${B.line};border:1px solid ${B.line}}
.tsl-in_meta div{background:${B.paper};padding:.625rem .75rem;display:grid;gap:.25rem;font-size:.9375rem;line-height:130%}
.tsl-in_meta .k{${J};color:${B.muted}}
.tsl-in_code{margin:0;padding:1rem;background:${B.paper2};border:1px solid ${B.line};font-family:${F.mono};font-size:.75rem;line-height:165%;font-variation-settings:${I};overflow:auto;white-space:pre;color:${B.ink2};max-width:100%}
/* tablet: detail under the rows */
.tsl-in.is-md{grid-template-columns:minmax(0,1fr)}
.tsl-in.is-md .tsl-in_rows{border-right:0;border-bottom:1px solid ${B.line}}
/* phone: name and time on one line, bar underneath */
.tsl-in.is-sm .tsl-in_head{display:none}
.tsl-in.is-sm .tsl-in_row{grid-template-columns:minmax(0,1fr) 4rem;gap:.5rem 1rem}
.tsl-in.is-sm .tsl-in_track{grid-column:1/-1;grid-row:2}
@media (prefers-reduced-motion:reduce){.tsl-in_dot{animation:none}.tsl-in_seg{transition:none}}
`),
      (q.displayName = `Run Inspector`),
      v(q, {
        run: {
          type: k.String,
          title: `Run`,
          defaultValue: `run_8f2c41 · invoice-reconciliation · v14`,
        },
        status: { type: k.String, title: `Status`, defaultValue: `Succeeded in 2.2 s` },
        axisMid: { type: k.String, title: `Axis middle`, defaultValue: `1.1 s` },
        axisEnd: { type: k.String, title: `Axis end`, defaultValue: `2.2 s` },
        version: { type: k.String, title: `Version`, defaultValue: `v14` },
        selected: {
          type: k.Number,
          title: `Open block`,
          defaultValue: 3,
          min: 0,
          max: 12,
          step: 1,
          displayStepper: !0,
          description: `Which block is selected first (0 = the first).`,
        },
        steps: {
          type: k.Array,
          title: `Blocks`,
          control: {
            type: k.Object,
            controls: {
              tag: { type: k.String, title: `Tag`, defaultValue: `Logic` },
              name: { type: k.String, title: `Name`, defaultValue: `Match line items` },
              type: {
                type: k.String,
                title: `Type`,
                defaultValue: `Logic`,
                description: `"Agent" turns the bar blue.`,
              },
              x: {
                type: k.Number,
                title: `Start`,
                defaultValue: 0,
                min: 0,
                max: 100,
                step: 0.1,
                unit: `%`,
              },
              w: {
                type: k.Number,
                title: `Width`,
                defaultValue: 10,
                min: 0,
                max: 100,
                step: 0.1,
                unit: `%`,
              },
              dur: { type: k.String, title: `Duration`, defaultValue: `48 ms` },
              start: { type: k.String, title: `Started`, defaultValue: `0 ms` },
              code: { type: k.String, title: `Payload`, displayTextArea: !0, defaultValue: `{}` },
            },
          },
          defaultValue: [
            {
              tag: `Trig`,
              name: `stripe.invoice.paid`,
              type: `Trigger`,
              x: 0,
              w: 0.6,
              dur: `12 ms`,
              start: `0 ms`,
              code: `{
  "invoice": "in_1QxT8c",
  "customer": "Halden B.V.",
  "amount": 48210.00,
  "currency": "EUR"
}`,
            },
            {
              tag: `Src`,
              name: `Fetch NetSuite invoice`,
              type: `Source`,
              x: 0.6,
              w: 15.3,
              dur: `340 ms`,
              start: `12 ms`,
              code: `{
  "netsuite_id": "INV-20931",
  "lines": 14,
  "amount": 49180.00
}`,
            },
            {
              tag: `Logic`,
              name: `Match line items`,
              type: `Logic`,
              x: 15.8,
              w: 2.2,
              dur: `48 ms`,
              start: `352 ms`,
              code: `{
  "matched": 13,
  "unmatched": 1,
  "variance": 970.00,
  "variance_pct": 1.97
}`,
            },
            {
              tag: `Agent`,
              name: `Flag variance over 2%`,
              type: `Agent`,
              x: 18,
              w: 59.2,
              dur: `1,320 ms`,
              start: `400 ms`,
              code: `{
  "decision": "within_tolerance",
  "reason": "Variance 1.97% is one
    freight line billed twice.",
  "spend": "$0.004 of $40.00",
  "tools": ["netsuite.read"]
}`,
            },
            {
              tag: `Appr`,
              name: `Finance lead approval`,
              type: `Approval`,
              x: 77.2,
              w: 0.3,
              dur: `6 ms`,
              start: `1,720 ms`,
              code: `{
  "rule": "auto under 2%",
  "approver": "skipped",
  "backup": "i.valk@halden.example"
}`,
            },
            {
              tag: `Out`,
              name: `Post journal entry`,
              type: `Output`,
              x: 77.5,
              w: 18.4,
              dur: `410 ms`,
              start: `1,726 ms`,
              code: `{
  "journal": "JE-88412",
  "status": "posted",
  "period": "2026-09"
}`,
            },
            {
              tag: `Out`,
              name: `Notify #finance`,
              type: `Output`,
              x: 95.9,
              w: 4.1,
              dur: `92 ms`,
              start: `2,136 ms`,
              code: `{
  "channel": "#finance",
  "message": "INV-20931 reconciled,
    1 duplicate freight line"
}`,
            },
          ],
        },
      }));
  }))();
}
var pt,
  mt,
  ht,
  gt,
  _t,
  vt,
  yt,
  bt,
  xt,
  St,
  Ct,
  Y,
  wt,
  X,
  Tt,
  Et,
  Dt,
  Ot,
  Z,
  Q,
  kt,
  At,
  jt,
  Mt,
  $,
  Nt;
function Pt() {
  return (Pt = e(() => {
    (u(),
      C(),
      g(),
      d(),
      me(),
      Le(),
      Ce(),
      we(),
      ut(),
      Ee(),
      Ae(),
      Re(),
      Be(),
      We(),
      ft(),
      de(),
      qe(),
      ge(),
      R(),
      _e(),
      Oe(),
      Ze(),
      He(),
      Ne(),
      tt(),
      (pt = b(ze)),
      (mt = b(De)),
      (ht = b(H)),
      (gt = b(U)),
      (_t = b(L)),
      (vt = b(V)),
      (yt = b(K)),
      (bt = b(G)),
      (xt = b(q)),
      (St = b(W)),
      (Ct = b(Te)),
      (Y = b(Ve)),
      (wt = {
        D7qeIPNle: `(min-width: 1280px)`,
        m7YxG2OdM: `(min-width: 810px) and (max-width: 1279.98px)`,
        wzsRW02em: `(max-width: 809.98px)`,
      }),
      (X = () => typeof document < `u`),
      (Tt = []),
      (Et = `framer-OjctS`),
      (Dt = {
        D7qeIPNle: `framer-v-6jsdy7`,
        m7YxG2OdM: `framer-v-1eocv7h`,
        wzsRW02em: `framer-v-1hx9lp2`,
      }),
      (Ot = (e, t, n) => (e && t ? `position` : n)),
      (Z = (...e) => {
        for (let t of e) if (t && typeof t == `string`) return t;
      }),
      (Q = { Desktop: `D7qeIPNle`, Phone: `wzsRW02em`, Tablet: `m7YxG2OdM` }),
      (kt = ({ value: e }) =>
        E()
          ? null
          : /*#__PURE__*/ c(`style`, {
              dangerouslySetInnerHTML: { __html: e },
              "data-framer-html-style": ``,
            })),
      (At = ({ height: e, id: t, width: n, ...r }) => ({
        ...r,
        variant: Q[r.variant] ?? r.variant ?? `D7qeIPNle`,
      })),
      (jt = /*#__PURE__*/ l(function (e, i) {
        let l = a(null),
          u = i ?? l;
        n();
        let { activeLocale: d, contentLocale: f, setLocale: g } = ie();
        ae();
        let { style: v, className: y, layoutId: b, variant: x, ...S } = At(e),
          C = o(() => nt({}, f), [f]);
        re(C);
        let [E, k] = oe(x, wt, !1),
          se = te(Et, he, et, fe, Ie, Se, Ke, Me, Xe),
          M = t(ee)?.isLayoutTemplate,
          ce = !!t(m)?.transition?.layout,
          N = Ot(M, ce),
          le = D(`HowMvxVfR`),
          P = a(null),
          F = () => !X() || E !== `wzsRW02em`;
        w();
        let ue = D(`pYEtCo_s3`),
          de = a(null),
          pe = D(`JP9BvdSac`),
          I = a(null),
          R = () => !(X() && ![`m7YxG2OdM`, `wzsRW02em`].includes(E)),
          z = () => !X() || ![`m7YxG2OdM`, `wzsRW02em`].includes(E),
          me = D(`q0sCkJz3v`),
          B = a(null),
          ge = D(`zKKWDWF3o`),
          _e = a(null),
          ve = D(`pLKFK_PbC`),
          ye = a(null),
          be = D(`m3j3qv9P3`),
          xe = a(null),
          Ce = D(`GS0EqwRwJ`),
          we = a(null);
        return (
          ne({}),
          /*#__PURE__*/ c(ee.Provider, {
            value: {
              activeVariantId: E,
              humanReadableVariantMap: Q,
              primaryVariantId: `D7qeIPNle`,
              variantClassNames: Dt,
            },
            children: /*#__PURE__*/ s(h, {
              id: b ?? `DePNhOh3o`,
              children: [
                /*#__PURE__*/ c(kt, {
                  value: `html body { background: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, rgb(255, 255, 255)); }`,
                }),
                /*#__PURE__*/ s(p.div, {
                  ...S,
                  className: te(se, `framer-6jsdy7`, y),
                  ref: u,
                  style: { ...v },
                  children: [
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-f6tmen`,
                      "data-framer-name": `Hero`,
                      id: le,
                      layout: N,
                      ref: P,
                      children: /*#__PURE__*/ c(`div`, {
                        className: `framer-cby78y`,
                        "data-framer-name": `Container`,
                        children: /*#__PURE__*/ s(`div`, {
                          className: `framer-6t0pkx`,
                          "data-border": !0,
                          "data-framer-name": `Stage`,
                          children: [
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-utybma`,
                              "data-framer-name": `Hero BG`,
                              children: [
                                /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-1vlhqmd-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `gGupyekLy`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(ze, {
                                      fill: !1,
                                      height: `100%`,
                                      id: `gGupyekLy`,
                                      layoutId: `gGupyekLy`,
                                      mask: `top-right`,
                                      pitch: 32,
                                      style: { height: `100%`, width: `100%` },
                                      surface: `light`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                F() &&
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-chn21z-container hidden-1hx9lp2`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      "data-framer-name": `Hero Art`,
                                      isAuthoredByUser: !0,
                                      name: `Hero Art`,
                                      nodeId: `td5Z8FxGf`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(De, {
                                        accentLayer: 2,
                                        height: `100%`,
                                        id: `td5Z8FxGf`,
                                        layout: `beside`,
                                        layoutId: `td5Z8FxGf`,
                                        name: `Hero Art`,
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
                              ],
                            }),
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-n9hki8`,
                              "data-framer-name": `Copy`,
                              children: [
                                /*#__PURE__*/ c(`div`, {
                                  className: `framer-1hgtcdp`,
                                  "data-framer-name": `Eyebrow`,
                                  children: /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-7a12i9-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `aPUfkikfs`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(H, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `aPUfkikfs`,
                                        label: `Services`,
                                        layoutId: `aPUfkikfs`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-1r7nye8`,
                                  "data-framer-name": `Body`,
                                  children: [
                                    /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-pb2dwd-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `XlMabFxUq`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(U, {
                                          align: `left`,
                                          delay: 0,
                                          height: `100%`,
                                          id: `XlMabFxUq`,
                                          layoutId: `XlMabFxUq`,
                                          maxCh: 20,
                                          muted: `More work moving.`,
                                          reveal: `load`,
                                          size: `h1`,
                                          style: { width: `100%` },
                                          surface: `light`,
                                          tag: `h1`,
                                          text: `Less chasing.`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-1y1oy2d`,
                                      "data-framer-name": `Row`,
                                      children: [
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-kfwrcf`,
                                              "data-styles-preset": `KVzea2KJ1`,
                                              dir: `auto`,
                                              children: `A better website won’t fix a missed inquiry. Automation won’t fix a broken process. I find the step that’s costing you, simplify it, and build the right fix using your existing tools where they make sense.`,
                                            }),
                                          }),
                                          className: `framer-ahnpmu`,
                                          "data-framer-name": `Lead`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ s(`div`, {
                                          className: `framer-12d9faw`,
                                          "data-framer-name": `Buttons`,
                                          children: [
                                            /*#__PURE__*/ c(_, {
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
                                                /*#__PURE__*/ c(O, {
                                                  children: /*#__PURE__*/ c(T, {
                                                    className: `framer-etmefd-container`,
                                                    "data-code-component-plugin-id": `mcp001`,
                                                    isAuthoredByUser: !0,
                                                    nodeId: `ylpDJhz4h`,
                                                    scopeId: `DePNhOh3o`,
                                                    children: /*#__PURE__*/ c(j, {
                                                      breakpoint: E,
                                                      overrides: {
                                                        m7YxG2OdM: { link: e[1] },
                                                        wzsRW02em: {
                                                          fill: !0,
                                                          link: e[2],
                                                          style: { width: `100%` },
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ c(L, {
                                                        arrow: !0,
                                                        fill: !1,
                                                        height: `100%`,
                                                        id: `ylpDJhz4h`,
                                                        label: `Find my bottleneck`,
                                                        layoutId: `ylpDJhz4h`,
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
                                            /*#__PURE__*/ c(_, {
                                              links: [
                                                {
                                                  href: {
                                                    hash: `:pYEtCo_s3`,
                                                    webPageId: `DePNhOh3o`,
                                                  },
                                                  implicitPathVariables: void 0,
                                                },
                                                {
                                                  href: {
                                                    hash: `:pYEtCo_s3`,
                                                    webPageId: `DePNhOh3o`,
                                                  },
                                                  implicitPathVariables: void 0,
                                                },
                                                {
                                                  href: {
                                                    hash: `:pYEtCo_s3`,
                                                    webPageId: `DePNhOh3o`,
                                                  },
                                                  implicitPathVariables: void 0,
                                                },
                                              ],
                                              children: (e) =>
                                                /*#__PURE__*/ c(O, {
                                                  children: /*#__PURE__*/ c(T, {
                                                    className: `framer-1yhkf7m-container`,
                                                    "data-code-component-plugin-id": `mcp001`,
                                                    isAuthoredByUser: !0,
                                                    nodeId: `u0cWkGPHc`,
                                                    scopeId: `DePNhOh3o`,
                                                    children: /*#__PURE__*/ c(j, {
                                                      breakpoint: E,
                                                      overrides: {
                                                        m7YxG2OdM: { link: e[1] },
                                                        wzsRW02em: {
                                                          fill: !0,
                                                          link: e[2],
                                                          style: { width: `100%` },
                                                        },
                                                      },
                                                      children: /*#__PURE__*/ c(L, {
                                                        arrow: !1,
                                                        fill: !1,
                                                        height: `100%`,
                                                        id: `u0cWkGPHc`,
                                                        label: `See the process`,
                                                        layoutId: `u0cWkGPHc`,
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
                            /*#__PURE__*/ s(`div`, {
                              className: `framer-1905z1i`,
                              "data-border": !0,
                              "data-framer-name": `Facts`,
                              children: [
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-aq436p`,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `Audit`,
                                        }),
                                      }),
                                      className: `framer-f8yub5`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Find the gap`,
                                        }),
                                      }),
                                      className: `framer-gjik32`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-1l5iknd`,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `Optimize`,
                                        }),
                                      }),
                                      className: `framer-ki1y93`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Simplify`,
                                        }),
                                      }),
                                      className: `framer-1dw4zv8`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-oq4plt`,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `Automate`,
                                        }),
                                      }),
                                      className: `framer-1gs93tu`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Repeat less`,
                                        }),
                                      }),
                                      className: `framer-145juna`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  ],
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-wcb9ss`,
                                  "data-framer-name": `Fact`,
                                  children: [
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-ibe48y`,
                                          "data-styles-preset": `TepdACu8s`,
                                          dir: `auto`,
                                          children: `Handoff`,
                                        }),
                                      }),
                                      className: `framer-5wwwqf`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                    /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `Keep the keys`,
                                        }),
                                      }),
                                      className: `framer-35ibxk`,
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
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-16uit1`,
                      "data-border": !0,
                      "data-framer-name": `How`,
                      id: ue,
                      layout: N,
                      ref: de,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-8k2dpn`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-6gga8b`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-9dx4q5-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `o88L8nuMM`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `o88L8nuMM`,
                                  label: `How it works`,
                                  layoutId: `o88L8nuMM`,
                                  number: 1,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-13dvanv`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1r0wroy`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-1fo3b3n-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `gVpA2CIiD`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(H, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `gVpA2CIiD`,
                                      label: `How it works`,
                                      layoutId: `gVpA2CIiD`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-djku9g`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-z0o9t8-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `zrU1OzI8T`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(U, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `zrU1OzI8T`,
                                        layoutId: `zrU1OzI8T`,
                                        maxCh: 0,
                                        muted: `to a job on the calendar.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `From first inquiry`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `Give each inquiry a clear path: capture the details, send an approved reply, book the job, and keep the record. Fewer loose ends for you to chase.`,
                                      }),
                                    }),
                                    className: `framer-1hn2z47`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          F() &&
                            /*#__PURE__*/ c(`div`, {
                              className: `framer-10zgaxs hidden-1hx9lp2`,
                              "data-framer-name": `Flow [reveal]`,
                              children: /*#__PURE__*/ c(O, {
                                children: /*#__PURE__*/ c(T, {
                                  className: `framer-12qx2v5-container`,
                                  "data-code-component-plugin-id": `mcp001`,
                                  isAuthoredByUser: !0,
                                  nodeId: `YXX0kuLT3`,
                                  scopeId: `DePNhOh3o`,
                                  children: /*#__PURE__*/ c(K, {
                                    accent: `agent`,
                                    blueNode: 0,
                                    flow: `Inquiry: Website form
Capture: One inbox
Answer: Approved reply
Book: Your calendar
Record: Job file`,
                                    grid: !0,
                                    height: `100%`,
                                    id: `YXX0kuLT3`,
                                    label: ``,
                                    layout: `auto`,
                                    layoutId: `YXX0kuLT3`,
                                    style: { width: `100%` },
                                    width: `100%`,
                                  }),
                                }),
                              }),
                            }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-19q7awn`,
                            "data-framer-name": `Steps`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-sbvckm`,
                                "data-framer-name": `Step`,
                                children: [
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `01`,
                                      }),
                                    }),
                                    className: `framer-1i528jw`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-3xj0m6`,
                                        "data-styles-preset": `wlcrRFIeU`,
                                        dir: `auto`,
                                        children: `Inquiry`,
                                      }),
                                    }),
                                    className: `framer-1i6gu6z`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-17mh7rp`,
                                        "data-styles-preset": `n2aszMrrn`,
                                        dir: `auto`,
                                        children: `A customer reaches out by phone, form, or message. Their next step should be clear, even when you’re busy.`,
                                      }),
                                    }),
                                    className: `framer-2qqjkl`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1blza6r`,
                                "data-framer-name": `Step`,
                                children: [
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `02`,
                                      }),
                                    }),
                                    className: `framer-xeigec`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-3xj0m6`,
                                        "data-styles-preset": `wlcrRFIeU`,
                                        dir: `auto`,
                                        children: `Capture`,
                                      }),
                                    }),
                                    className: `framer-1yldpud`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-17mh7rp`,
                                        "data-styles-preset": `n2aszMrrn`,
                                        dir: `auto`,
                                        children: `Save the customer’s details in one shared place, so an inquiry doesn’t disappear into someone’s inbox.`,
                                      }),
                                    }),
                                    className: `framer-ikzyf9`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-15r8zce`,
                                "data-framer-name": `Step`,
                                children: [
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `03`,
                                      }),
                                    }),
                                    className: `framer-vw3q3`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-3xj0m6`,
                                        "data-styles-preset": `wlcrRFIeU`,
                                        dir: `auto`,
                                        children: `Answer`,
                                      }),
                                    }),
                                    className: `framer-jmgddf`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-17mh7rp`,
                                        "data-styles-preset": `n2aszMrrn`,
                                        dir: `auto`,
                                        children: `Send a reply you’ve approved in advance. Let customers know they’ve been heard, even after hours.`,
                                      }),
                                    }),
                                    className: `framer-s67ct4`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-ev7llp`,
                                "data-framer-name": `Step`,
                                children: [
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `04`,
                                      }),
                                    }),
                                    className: `framer-1epvwl4`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-3xj0m6`,
                                        "data-styles-preset": `wlcrRFIeU`,
                                        dir: `auto`,
                                        children: `Book`,
                                      }),
                                    }),
                                    className: `framer-1qyp43e`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-17mh7rp`,
                                        "data-styles-preset": `n2aszMrrn`,
                                        dir: `auto`,
                                        children: `Connect booking to your calendar, with confirmations and reminders that reduce the back-and-forth.`,
                                      }),
                                    }),
                                    className: `framer-1bqepjw`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-l4iwoo`,
                                "data-framer-name": `Step`,
                                children: [
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `05`,
                                      }),
                                    }),
                                    className: `framer-1ew6ikj`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-3xj0m6`,
                                        "data-styles-preset": `wlcrRFIeU`,
                                        dir: `auto`,
                                        children: `Record`,
                                      }),
                                    }),
                                    className: `framer-ea07y1`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-17mh7rp`,
                                        "data-styles-preset": `n2aszMrrn`,
                                        dir: `auto`,
                                        children: `Keep the conversation, booking, and next step in the job file. Your team can pick up without asking you.`,
                                      }),
                                    }),
                                    className: `framer-ywi716`,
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
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-536yie`,
                      "data-border": !0,
                      "data-framer-name": `Layers`,
                      id: pe,
                      layout: N,
                      ref: I,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-iumve4`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-jmrbay`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-17lk8le-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `qoXGMCDIo`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `qoXGMCDIo`,
                                  label: `Services`,
                                  layoutId: `qoXGMCDIo`,
                                  number: 2,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-sq42ey`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-11h6vgq`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-12ubboq-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `zyZrRasJ1`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(H, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `zyZrRasJ1`,
                                      label: `Four services`,
                                      layoutId: `zyZrRasJ1`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-jd3bat`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-12rod2d-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `it6MI9iUY`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(U, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `it6MI9iUY`,
                                      layoutId: `it6MI9iUY`,
                                      maxCh: 0,
                                      muted: `the next bottleneck.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Four ways to remove`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1xujhmi`,
                            "data-border": !0,
                            "data-framer-name": `Rows [cards]`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-tb7gst`,
                                "data-border": !0,
                                "data-framer-name": `Row`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-1jbuwh`,
                                    "data-framer-name": `Number Box`,
                                    children: /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `01`,
                                        }),
                                      }),
                                      className: `framer-msfgnq`,
                                      "data-framer-name": `Number`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-mp84xf`,
                                    "data-framer-name": `Main`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-ijaq2r`,
                                        "data-framer-name": `Title Line`,
                                        children: [
                                          /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`h3`, {
                                                className: `framer-styles-preset-4rsyiu`,
                                                "data-styles-preset": `VSukZVdHu`,
                                                dir: `auto`,
                                                children: `A website that makes calling easy`,
                                              }),
                                            }),
                                            className: `framer-3ph3c5`,
                                            "data-framer-name": `Title`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          R() &&
                                            /*#__PURE__*/ c(`div`, {
                                              className: `framer-13zd9la hidden-6jsdy7`,
                                              "data-framer-name": `Glyph Compact`,
                                              children: /*#__PURE__*/ c(O, {
                                                children: /*#__PURE__*/ c(T, {
                                                  className: `framer-1l4aw6f-container`,
                                                  "data-code-component-plugin-id": `mcp001`,
                                                  isAuthoredByUser: !0,
                                                  nodeId: `bsYnhLgnF`,
                                                  scopeId: `DePNhOh3o`,
                                                  children: /*#__PURE__*/ c(G, {
                                                    glyph: `traced`,
                                                    height: `100%`,
                                                    id: `bsYnhLgnF`,
                                                    layoutId: `bsYnhLgnF`,
                                                    rowHover: !0,
                                                    style: { height: `100%`, width: `100%` },
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Show local customers what you do, where you work, and why to contact you. Clear copy and one obvious next step, not a pretty site that leaves them guessing.`,
                                          }),
                                        }),
                                        className: `framer-ivcnkg`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  z() &&
                                    /*#__PURE__*/ c(`div`, {
                                      className: `framer-1yd1px3 hidden-1eocv7h hidden-1hx9lp2`,
                                      "data-framer-name": `Glyph`,
                                      children: /*#__PURE__*/ c(O, {
                                        children: /*#__PURE__*/ c(T, {
                                          className: `framer-xse07f-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `SodvrsJFl`,
                                          scopeId: `DePNhOh3o`,
                                          children: /*#__PURE__*/ c(G, {
                                            glyph: `traced`,
                                            height: `100%`,
                                            id: `SodvrsJFl`,
                                            layoutId: `SodvrsJFl`,
                                            rowHover: !0,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-k6qlnp`,
                                "data-border": !0,
                                "data-framer-name": `Row`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-hturon`,
                                    "data-framer-name": `Number Box`,
                                    children: /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `02`,
                                        }),
                                      }),
                                      className: `framer-1rm726v`,
                                      "data-framer-name": `Number`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-71kosg`,
                                    "data-framer-name": `Main`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-192jmte`,
                                        "data-framer-name": `Title Line`,
                                        children: [
                                          /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`h3`, {
                                                className: `framer-styles-preset-4rsyiu`,
                                                "data-styles-preset": `VSukZVdHu`,
                                                dir: `auto`,
                                                children: `A next step for every inquiry`,
                                              }),
                                            }),
                                            className: `framer-1pnt21l`,
                                            "data-framer-name": `Title`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          R() &&
                                            /*#__PURE__*/ c(`div`, {
                                              className: `framer-19og6b2 hidden-6jsdy7`,
                                              "data-framer-name": `Glyph Compact`,
                                              children: /*#__PURE__*/ c(O, {
                                                children: /*#__PURE__*/ c(T, {
                                                  className: `framer-1bhxc64-container`,
                                                  "data-code-component-plugin-id": `mcp001`,
                                                  isAuthoredByUser: !0,
                                                  nodeId: `sxIwpcxlX`,
                                                  scopeId: `DePNhOh3o`,
                                                  children: /*#__PURE__*/ c(G, {
                                                    glyph: `typed`,
                                                    height: `100%`,
                                                    id: `sxIwpcxlX`,
                                                    layoutId: `sxIwpcxlX`,
                                                    rowHover: !0,
                                                    style: { height: `100%`, width: `100%` },
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Capture calls, forms, and messages in one place. Set up replies and follow-up so a busy afternoon doesn’t turn a new lead into a lost one.`,
                                          }),
                                        }),
                                        className: `framer-1sv0pjf`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  z() &&
                                    /*#__PURE__*/ c(`div`, {
                                      className: `framer-2peqt6 hidden-1eocv7h hidden-1hx9lp2`,
                                      "data-framer-name": `Glyph`,
                                      children: /*#__PURE__*/ c(O, {
                                        children: /*#__PURE__*/ c(T, {
                                          className: `framer-1ntk5yq-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `MzACGV1GE`,
                                          scopeId: `DePNhOh3o`,
                                          children: /*#__PURE__*/ c(G, {
                                            glyph: `typed`,
                                            height: `100%`,
                                            id: `MzACGV1GE`,
                                            layoutId: `MzACGV1GE`,
                                            rowHover: !0,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-mjfkom`,
                                "data-border": !0,
                                "data-framer-name": `Row`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-qepmny`,
                                    "data-framer-name": `Number Box`,
                                    children: /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `03`,
                                        }),
                                      }),
                                      className: `framer-t4illw`,
                                      "data-framer-name": `Number`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-k5flou`,
                                    "data-framer-name": `Main`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-18m1xux`,
                                        "data-framer-name": `Title Line`,
                                        children: [
                                          /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`h3`, {
                                                className: `framer-styles-preset-4rsyiu`,
                                                "data-styles-preset": `VSukZVdHu`,
                                                dir: `auto`,
                                                children: `Booking without the phone tag`,
                                              }),
                                            }),
                                            className: `framer-11wqpyp`,
                                            "data-framer-name": `Title`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          R() &&
                                            /*#__PURE__*/ c(`div`, {
                                              className: `framer-1vuxqy hidden-6jsdy7`,
                                              "data-framer-name": `Glyph Compact`,
                                              children: /*#__PURE__*/ c(O, {
                                                children: /*#__PURE__*/ c(T, {
                                                  className: `framer-1qvgezy-container`,
                                                  "data-code-component-plugin-id": `mcp001`,
                                                  isAuthoredByUser: !0,
                                                  nodeId: `NdhhO7ONV`,
                                                  scopeId: `DePNhOh3o`,
                                                  children: /*#__PURE__*/ c(G, {
                                                    glyph: `cube`,
                                                    height: `100%`,
                                                    id: `NdhhO7ONV`,
                                                    layoutId: `NdhhO7ONV`,
                                                    rowHover: !0,
                                                    style: { height: `100%`, width: `100%` },
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Tie bookings, confirmations, and reminders to your real calendar. Spend less time arranging the job and more time doing it.`,
                                          }),
                                        }),
                                        className: `framer-1eas7c4`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  z() &&
                                    /*#__PURE__*/ c(`div`, {
                                      className: `framer-wbtjoi hidden-1eocv7h hidden-1hx9lp2`,
                                      "data-framer-name": `Glyph`,
                                      children: /*#__PURE__*/ c(O, {
                                        children: /*#__PURE__*/ c(T, {
                                          className: `framer-qo55gs-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `zYfQMXYCk`,
                                          scopeId: `DePNhOh3o`,
                                          children: /*#__PURE__*/ c(G, {
                                            glyph: `cube`,
                                            height: `100%`,
                                            id: `zYfQMXYCk`,
                                            layoutId: `zYfQMXYCk`,
                                            rowHover: !0,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
                                          }),
                                        }),
                                      }),
                                    }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1gz2q1q`,
                                "data-border": !0,
                                "data-framer-name": `Row`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-gvk3iz`,
                                    "data-framer-name": `Number Box`,
                                    children: /*#__PURE__*/ c(A, {
                                      __fromCanvasComponent: !0,
                                      children: /*#__PURE__*/ c(r, {
                                        children: /*#__PURE__*/ c(`p`, {
                                          className: `framer-styles-preset-191z4x6`,
                                          "data-styles-preset": `M6U_K5mci`,
                                          dir: `auto`,
                                          children: `04`,
                                        }),
                                      }),
                                      className: `framer-rl6483`,
                                      "data-framer-name": `Number`,
                                      fonts: [`Inter`],
                                      verticalAlignment: `top`,
                                      withExternalLayout: !0,
                                    }),
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1924fca`,
                                    "data-framer-name": `Main`,
                                    children: [
                                      /*#__PURE__*/ s(`div`, {
                                        className: `framer-4pwmb7`,
                                        "data-framer-name": `Title Line`,
                                        children: [
                                          /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`h3`, {
                                                className: `framer-styles-preset-4rsyiu`,
                                                "data-styles-preset": `VSukZVdHu`,
                                                dir: `auto`,
                                                children: `Job details that move with the work`,
                                              }),
                                            }),
                                            className: `framer-1jnb8wy`,
                                            "data-framer-name": `Title`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                          R() &&
                                            /*#__PURE__*/ c(`div`, {
                                              className: `framer-19xx83x hidden-6jsdy7`,
                                              "data-framer-name": `Glyph Compact`,
                                              children: /*#__PURE__*/ c(O, {
                                                children: /*#__PURE__*/ c(T, {
                                                  className: `framer-hqcwx8-container`,
                                                  "data-code-component-plugin-id": `mcp001`,
                                                  isAuthoredByUser: !0,
                                                  nodeId: `a3CERto4w`,
                                                  scopeId: `DePNhOh3o`,
                                                  children: /*#__PURE__*/ c(G, {
                                                    glyph: `approved`,
                                                    height: `100%`,
                                                    id: `a3CERto4w`,
                                                    layoutId: `a3CERto4w`,
                                                    rowHover: !0,
                                                    style: { height: `100%`, width: `100%` },
                                                    width: `100%`,
                                                  }),
                                                }),
                                              }),
                                            }),
                                        ],
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Connect your website, calendar, CRM, and invoicing where the job needs it. Enter a detail once instead of copying it from screen to screen.`,
                                          }),
                                        }),
                                        className: `framer-ovz4ke`,
                                        "data-framer-name": `Text`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                  z() &&
                                    /*#__PURE__*/ c(`div`, {
                                      className: `framer-1dwycq3 hidden-1eocv7h hidden-1hx9lp2`,
                                      "data-framer-name": `Glyph`,
                                      children: /*#__PURE__*/ c(O, {
                                        children: /*#__PURE__*/ c(T, {
                                          className: `framer-73dxll-container`,
                                          "data-code-component-plugin-id": `mcp001`,
                                          isAuthoredByUser: !0,
                                          nodeId: `Ea2ElBAGX`,
                                          scopeId: `DePNhOh3o`,
                                          children: /*#__PURE__*/ c(G, {
                                            glyph: `approved`,
                                            height: `100%`,
                                            id: `Ea2ElBAGX`,
                                            layoutId: `Ea2ElBAGX`,
                                            rowHover: !0,
                                            style: { height: `100%`, width: `100%` },
                                            width: `100%`,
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
                    }),
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-1sykg6v`,
                      "data-border": !0,
                      "data-framer-name": `Agents`,
                      id: me,
                      layout: N,
                      ref: B,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-8crljw`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-19f6yzs`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-19rmy9m-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `ZWAqiFnlJ`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `ZWAqiFnlJ`,
                                  label: `AI assistants`,
                                  layoutId: `ZWAqiFnlJ`,
                                  number: 3,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-19cr0cd`,
                            "data-framer-name": `Split`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-4pbrej`,
                                "data-framer-name": `Aside`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-30lyx8`,
                                    "data-framer-name": `Eyebrow [reveal]`,
                                    children: /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-1lcmf4g-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `oegMC8X1L`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(H, {
                                          arrow: !1,
                                          cube: !0,
                                          dot: !1,
                                          height: `100%`,
                                          id: `oegMC8X1L`,
                                          label: `AI with guardrails`,
                                          layoutId: `oegMC8X1L`,
                                          surface: `light`,
                                          tone: `ink`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-m45c51-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `v4fumTbbf`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(U, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `v4fumTbbf`,
                                        layoutId: `v4fumTbbf`,
                                        maxCh: 0,
                                        muted: `Keep a person in charge.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `Let AI help.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `AI can help with the repeat work. It shouldn’t take over your business. Before anything goes live, we agree on spending rules, access, and who approves its work.`,
                                      }),
                                    }),
                                    className: `framer-1ejvmki`,
                                    "data-framer-name": `Lead`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-kndc5c`,
                                    "data-framer-name": `Chips`,
                                    children: [
                                      /*#__PURE__*/ c(`div`, {
                                        className: `framer-abjhlx`,
                                        "data-border": !0,
                                        "data-framer-name": `Chip`,
                                        children: /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-ibe48y`,
                                              "data-styles-preset": `TepdACu8s`,
                                              dir: `auto`,
                                              children: `Every action logged`,
                                            }),
                                          }),
                                          className: `framer-1qr05lb`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ c(`div`, {
                                        className: `framer-1fp2nc5`,
                                        "data-border": !0,
                                        "data-framer-name": `Chip`,
                                        children: /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-ibe48y`,
                                              "data-styles-preset": `TepdACu8s`,
                                              dir: `auto`,
                                              children: `Your accounts, your data`,
                                            }),
                                          }),
                                          className: `framer-1b4udy2`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                      /*#__PURE__*/ c(`div`, {
                                        className: `framer-14g9fis`,
                                        "data-border": !0,
                                        "data-framer-name": `Chip`,
                                        children: /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-ibe48y`,
                                              "data-styles-preset": `TepdACu8s`,
                                              dir: `auto`,
                                              children: `Plain-English setup`,
                                            }),
                                          }),
                                          className: `framer-6pa6is`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-120vv2a`,
                                "data-framer-name": `Statement Body`,
                                children: /*#__PURE__*/ s(`div`, {
                                  className: `framer-1gojla4`,
                                  "data-framer-name": `Cards [cards]`,
                                  children: [
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-1bku6ty`,
                                      "data-border": !0,
                                      "data-framer-name": `Card`,
                                      children: [
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Guardrail 01`,
                                            }),
                                          }),
                                          className: `framer-1d8wo7d`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `No surprises`,
                                            }),
                                          }),
                                          className: `framer-927rjd`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-17mh7rp`,
                                              "data-styles-preset": `n2aszMrrn`,
                                              dir: `auto`,
                                              children: `You agree on the tools and spending rules first. Anything that would spend money or make a commitment waits for approval.`,
                                            }),
                                          }),
                                          className: `framer-ny7yqg`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-17np102`,
                                          "data-border": !0,
                                          "data-framer-name": `Card Value`,
                                          children: /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Nothing spends without a yes`,
                                              }),
                                            }),
                                            className: `framer-2eemcr`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-8zvhg8`,
                                      "data-border": !0,
                                      "data-framer-name": `Card`,
                                      children: [
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Guardrail 02`,
                                            }),
                                          }),
                                          className: `framer-zys2`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `Limited access`,
                                            }),
                                          }),
                                          className: `framer-1ei8uxc`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-17mh7rp`,
                                              "data-styles-preset": `n2aszMrrn`,
                                              dir: `auto`,
                                              children: `Give the assistant access to the systems it needs, not every system you use. Read-only access comes first where that’s enough.`,
                                            }),
                                          }),
                                          className: `framer-6x8pqb`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-1da81yb`,
                                          "data-border": !0,
                                          "data-framer-name": `Card Value`,
                                          children: /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Only what is on the list`,
                                              }),
                                            }),
                                            className: `framer-1gbs7d6`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-1ob3w6r`,
                                      "data-border": !0,
                                      "data-framer-name": `Card`,
                                      children: [
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Guardrail 03`,
                                            }),
                                          }),
                                          className: `framer-17dspy3`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `A person approves`,
                                            }),
                                          }),
                                          className: `framer-1n1w47m`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-17mh7rp`,
                                              "data-styles-preset": `n2aszMrrn`,
                                              dir: `auto`,
                                              children: `An assistant can prepare replies and quotes. You, or a person you name, approve customer-facing work before it goes out.`,
                                            }),
                                          }),
                                          className: `framer-1b2ykcw`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-c29lb3`,
                                          "data-border": !0,
                                          "data-framer-name": `Card Value`,
                                          children: /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `You, or someone you name`,
                                              }),
                                            }),
                                            className: `framer-wnpdqv`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
                                        }),
                                      ],
                                    }),
                                    /*#__PURE__*/ s(`div`, {
                                      className: `framer-3f8jup`,
                                      "data-border": !0,
                                      "data-framer-name": `Card`,
                                      children: [
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-191z4x6`,
                                              "data-styles-preset": `M6U_K5mci`,
                                              dir: `auto`,
                                              children: `Always`,
                                            }),
                                          }),
                                          className: `framer-1cftzdd`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`h3`, {
                                              className: `framer-styles-preset-u2y9kn`,
                                              "data-styles-preset": `RMW9PACEC`,
                                              dir: `auto`,
                                              children: `A record of everything`,
                                            }),
                                          }),
                                          className: `framer-1m5s2xi`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(A, {
                                          __fromCanvasComponent: !0,
                                          children: /*#__PURE__*/ c(r, {
                                            children: /*#__PURE__*/ c(`p`, {
                                              className: `framer-styles-preset-17mh7rp`,
                                              "data-styles-preset": `n2aszMrrn`,
                                              dir: `auto`,
                                              children: `See what the assistant did, when it did it, and why. Review the record instead of having to take its word for it.`,
                                            }),
                                          }),
                                          className: `framer-jmkrfj`,
                                          fonts: [`Inter`],
                                          verticalAlignment: `top`,
                                          withExternalLayout: !0,
                                        }),
                                        /*#__PURE__*/ c(`div`, {
                                          className: `framer-1crjgav`,
                                          "data-border": !0,
                                          "data-framer-name": `Card Value`,
                                          children: /*#__PURE__*/ c(A, {
                                            __fromCanvasComponent: !0,
                                            children: /*#__PURE__*/ c(r, {
                                              children: /*#__PURE__*/ c(`p`, {
                                                className: `framer-styles-preset-191z4x6`,
                                                "data-styles-preset": `M6U_K5mci`,
                                                dir: `auto`,
                                                children: `Yours to review any time`,
                                              }),
                                            }),
                                            className: `framer-c8e2wj`,
                                            fonts: [`Inter`],
                                            verticalAlignment: `top`,
                                            withExternalLayout: !0,
                                          }),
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
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-edtdd4`,
                      "data-border": !0,
                      "data-framer-name": `Traces`,
                      id: ge,
                      layout: N,
                      ref: _e,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-kirvfv`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-dk4vqv`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-112swso-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `WH0_uoh96`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `WH0_uoh96`,
                                  label: `Records`,
                                  layoutId: `WH0_uoh96`,
                                  number: 4,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1ook9ig`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-17tzq54`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-1sfug1n-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `CW2YDQlUj`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(H, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `CW2YDQlUj`,
                                      label: `Records and review`,
                                      layoutId: `CW2YDQlUj`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-ahftyy`,
                                "data-framer-name": `Head Body`,
                                children: [
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-vrrkbk-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `zWiWWLxrE`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(U, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `zWiWWLxrE`,
                                        layoutId: `zWiWWLxrE`,
                                        maxCh: 0,
                                        muted: `Know what happens next.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `See what happened.`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-kfwrcf`,
                                        "data-styles-preset": `KVzea2KJ1`,
                                        dir: `auto`,
                                        children: `See the inquiry, the reply, the booking, and what happens next in one job record. This is an example workflow, not a claim about customer results. We test your setup on real examples before it goes live.`,
                                      }),
                                    }),
                                    className: `framer-1axulv5`,
                                    "data-framer-name": `Lead`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1svzeod`,
                            "data-framer-name": `Inspector [reveal]`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-1kyezt9-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `IKhbFq5mP`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(q, {
                                  axisEnd: `Same morning`,
                                  axisMid: `2 min`,
                                  height: `100%`,
                                  id: `IKhbFq5mP`,
                                  layoutId: `IKhbFq5mP`,
                                  run: `Job · Website inquiry · Rockford`,
                                  selected: 3,
                                  status: `Answered and booked`,
                                  steps: [
                                    {
                                      code: `Source — Website form
Town — Rockford, IL
Service — Requested on the form`,
                                      dur: `0 min`,
                                      id: `XI9765czm`,
                                      name: `Website form submitted`,
                                      start: `9:04 am`,
                                      tag: `Trig`,
                                      type: `Trigger`,
                                      w: 0.6,
                                      x: 0,
                                    },
                                    {
                                      code: `Phone — On file
Details — Saved to the job file`,
                                      dur: `1 min`,
                                      id: `gBMxX9oxV`,
                                      name: `Details captured in one place`,
                                      start: `9:05 am`,
                                      tag: `In`,
                                      type: `Capture`,
                                      w: 15.3,
                                      x: 0.6,
                                    },
                                    {
                                      code: `Openings — This week
Conflicts — None`,
                                      dur: `1 min`,
                                      id: `o5prjQTdg`,
                                      name: `Checked against your calendar`,
                                      start: `9:06 am`,
                                      tag: `Check`,
                                      type: `Logic`,
                                      w: 2.2,
                                      x: 15.8,
                                    },
                                    {
                                      code: `Decision — Draft ready
Reason — Answers the question asked and offers two times.
Approver — You`,
                                      dur: `2 min`,
                                      id: `eQgGSrG9J`,
                                      name: `Reply drafted for approval`,
                                      start: `9:07 am`,
                                      tag: `Reply`,
                                      type: `Agent`,
                                      w: 59.2,
                                      x: 18,
                                    },
                                    {
                                      code: `Rule — A person approves every reply
Approver — You`,
                                      dur: `1 min`,
                                      id: `m0ftblfdS`,
                                      name: `Owner approval`,
                                      start: `9:09 am`,
                                      tag: `Appr`,
                                      type: `Approval`,
                                      w: 0.3,
                                      x: 77.2,
                                    },
                                    {
                                      code: `Status — Booked
Reminder — Set for the day before`,
                                      dur: `1 min`,
                                      id: `tRH6I4uOC`,
                                      name: `Reply sent, job booked`,
                                      start: `9:10 am`,
                                      tag: `Out`,
                                      type: `Output`,
                                      w: 18.4,
                                      x: 77.5,
                                    },
                                    {
                                      code: `Job file — Updated
Follow-up — Scheduled`,
                                      dur: `0 min`,
                                      id: `xTp2A6LXW`,
                                      name: `Record updated`,
                                      start: `9:10 am`,
                                      tag: `Out`,
                                      type: `Output`,
                                      w: 4.1,
                                      x: 95.9,
                                    },
                                  ],
                                  style: { width: `100%` },
                                  version: `Live`,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                        ],
                      }),
                    }),
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-1saom20`,
                      "data-border": !0,
                      "data-framer-name": `Security`,
                      id: ve,
                      layout: N,
                      ref: ye,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1c66qdq`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1v8gon0`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-y62cno-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `INCnbDg6Y`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `INCnbDg6Y`,
                                  label: `Ownership`,
                                  layoutId: `INCnbDg6Y`,
                                  number: 5,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-1r38mf7`,
                            "data-framer-name": `Section Head`,
                            children: [
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1t7wx39`,
                                "data-framer-name": `Head aside [reveal]`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-nd03v4-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `MpdflM1Jv`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(H, {
                                      arrow: !1,
                                      cube: !0,
                                      dot: !1,
                                      height: `100%`,
                                      id: `MpdflM1Jv`,
                                      label: `Ownership and control`,
                                      layoutId: `MpdflM1Jv`,
                                      surface: `light`,
                                      tone: `ink`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-1er09g5`,
                                "data-framer-name": `Head Body`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-5j29vl-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `yK2aCaFnH`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(U, {
                                      align: `left`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `yK2aCaFnH`,
                                      layoutId: `yK2aCaFnH`,
                                      maxCh: 0,
                                      muted: `Your keys. Your call.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Your systems.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                              }),
                            ],
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-106keq1`,
                            "data-border": !0,
                            "data-framer-name": `Cells [cards]`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-10lcm0j`,
                                "data-framer-name": `Cell`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-9x8v0l`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-1jbj8dk-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `l0NJfQ9q3`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(W, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `l0NJfQ9q3`,
                                          label: `A1`,
                                          layoutId: `l0NJfQ9q3`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Accounts`,
                                      }),
                                    }),
                                    className: `framer-12y2owk`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-t8bnxd`,
                                    "data-framer-name": `Cell Body`,
                                    children: [
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h3`, {
                                            className: `framer-styles-preset-u2y9kn`,
                                            "data-styles-preset": `RMW9PACEC`,
                                            dir: `auto`,
                                            children: `Your accounts`,
                                          }),
                                        }),
                                        className: `framer-1jdr7z8`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Your website, tools, and data stay in accounts you own. I build inside your business, not a separate account you need me to unlock.`,
                                          }),
                                        }),
                                        className: `framer-1lwdj1t`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1iqb15d`,
                                "data-framer-name": `Cell`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-j1uupw`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-1dm6011-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `SzaN1QuV2`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(W, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `SzaN1QuV2`,
                                          label: `B1`,
                                          layoutId: `SzaN1QuV2`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Access`,
                                      }),
                                    }),
                                    className: `framer-14foojc`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-1eqgd9i`,
                                    "data-framer-name": `Cell Body`,
                                    children: [
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h3`, {
                                            className: `framer-styles-preset-u2y9kn`,
                                            "data-styles-preset": `RMW9PACEC`,
                                            dir: `auto`,
                                            children: `Only what is needed`,
                                          }),
                                        }),
                                        className: `framer-15aj9jf`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You choose which systems I can access. See that access and remove it whenever you need to.`,
                                          }),
                                        }),
                                        className: `framer-cu8ect`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-1jp2d5c`,
                                "data-framer-name": `Cell`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-130kaua`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-16aqwhd-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `pk7TB_qV6`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(W, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `pk7TB_qV6`,
                                          label: `C1`,
                                          layoutId: `pk7TB_qV6`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Handoff`,
                                      }),
                                    }),
                                    className: `framer-9vt01`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-3vvbu4`,
                                    "data-framer-name": `Cell Body`,
                                    children: [
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h3`, {
                                            className: `framer-styles-preset-u2y9kn`,
                                            "data-styles-preset": `RMW9PACEC`,
                                            dir: `auto`,
                                            children: `Documented and trained`,
                                          }),
                                        }),
                                        className: `framer-ogqzb8`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `You get the instructions and training to run what’s built, make changes, or turn it off. The handoff is part of the job.`,
                                          }),
                                        }),
                                        className: `framer-svccfi`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-wm7e6t`,
                                "data-framer-name": `Cell`,
                                children: [
                                  /*#__PURE__*/ c(`div`, {
                                    className: `framer-1rst5zc`,
                                    "data-framer-name": `Coord`,
                                    children: /*#__PURE__*/ c(O, {
                                      children: /*#__PURE__*/ c(T, {
                                        className: `framer-1iyoeuo-container`,
                                        "data-code-component-plugin-id": `mcp001`,
                                        isAuthoredByUser: !0,
                                        nodeId: `JdRcmrzuO`,
                                        scopeId: `DePNhOh3o`,
                                        children: /*#__PURE__*/ c(W, {
                                          height: `100%`,
                                          hover: !0,
                                          id: `JdRcmrzuO`,
                                          label: `D1`,
                                          layoutId: `JdRcmrzuO`,
                                          width: `100%`,
                                        }),
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-191z4x6`,
                                        "data-styles-preset": `M6U_K5mci`,
                                        dir: `auto`,
                                        children: `Support`,
                                      }),
                                    }),
                                    className: `framer-oumndz`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                  /*#__PURE__*/ s(`div`, {
                                    className: `framer-32t3mq`,
                                    "data-framer-name": `Cell Body`,
                                    children: [
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`h3`, {
                                            className: `framer-styles-preset-u2y9kn`,
                                            "data-styles-preset": `RMW9PACEC`,
                                            dir: `auto`,
                                            children: `A person to call`,
                                          }),
                                        }),
                                        className: `framer-17d3kw7`,
                                        fonts: [`Inter`],
                                        verticalAlignment: `top`,
                                        withExternalLayout: !0,
                                      }),
                                      /*#__PURE__*/ c(A, {
                                        __fromCanvasComponent: !0,
                                        children: /*#__PURE__*/ c(r, {
                                          children: /*#__PURE__*/ c(`p`, {
                                            className: `framer-styles-preset-17mh7rp`,
                                            "data-styles-preset": `n2aszMrrn`,
                                            dir: `auto`,
                                            children: `Questions go to the person who built your setup. No retelling the story to an account manager.`,
                                          }),
                                        }),
                                        className: `framer-1hpiegx`,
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
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-2bpyv6`,
                      "data-border": !0,
                      "data-framer-name": `FAQ`,
                      id: be,
                      layout: N,
                      ref: xe,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-1gwbbl3`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-1239zr5`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-w5jj5l-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `BadE5gtem`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `BadE5gtem`,
                                  label: `FAQ`,
                                  layoutId: `BadE5gtem`,
                                  number: 6,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ s(`div`, {
                            className: `framer-fpz2zj`,
                            "data-framer-name": `FAQ Row`,
                            children: [
                              /*#__PURE__*/ s(`div`, {
                                className: `framer-pla0br`,
                                "data-framer-name": `FAQ Intro`,
                                children: [
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-1aymojv-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `TerTABHAY`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(H, {
                                        arrow: !1,
                                        cube: !0,
                                        dot: !1,
                                        height: `100%`,
                                        id: `TerTABHAY`,
                                        label: `Questions`,
                                        layoutId: `TerTABHAY`,
                                        surface: `light`,
                                        tone: `ink`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                  /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-1cc7mm2-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `IHd4j8yM3`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(U, {
                                        align: `left`,
                                        delay: 0,
                                        height: `100%`,
                                        id: `IHd4j8yM3`,
                                        layoutId: `IHd4j8yM3`,
                                        maxCh: 0,
                                        muted: `before we build.`,
                                        reveal: `scroll`,
                                        size: `h2`,
                                        style: { width: `100%` },
                                        surface: `light`,
                                        tag: `h2`,
                                        text: `What you need to know`,
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                ],
                              }),
                              /*#__PURE__*/ c(`div`, {
                                className: `framer-19l44xg`,
                                "data-framer-name": `FAQ List`,
                                children: /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-y8dlsz-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `g1glGCp8X`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(Te, {
                                      height: `100%`,
                                      id: `g1glGCp8X`,
                                      items: [
                                        {
                                          a: `Not unless the job needs one. I start with your website, email, calendar, CRM, and invoicing. A new tool has to solve a clear problem before it gets added.`,
                                          id: `FfaGEvTzd`,
                                          q: `Will I have to learn another platform?`,
                                        },
                                        {
                                          a: `You don’t need to be. I build the setup, explain how it works, and train your team. The goal is less work to manage, not more software homework.`,
                                          id: `JMiNO3a7E`,
                                          q: `What if I’m not technical?`,
                                        },
                                        {
                                          a: `We agree on its access, spending rules, and approval steps first. A person approves customer-facing work, and actions are recorded so you can review them. Limits reduce risk; they don’t remove the need to check the work.`,
                                          id: `sZbQJxIBa`,
                                          q: `How do you keep AI under control?`,
                                        },
                                        {
                                          a: `Yes. Your accounts, data, and documentation stay with you. You can make changes, remove access, or stop an automation without being locked in to me.`,
                                          id: `lEMQkLJhW`,
                                          q: `Can I change or stop the setup later?`,
                                        },
                                        {
                                          a: `Clockout is based in Roscoe, Illinois, serving owner-led businesses around Rockford and the Stateline. We meet on-site or on a call, depending on the work.`,
                                          id: `WBMRGCYZg`,
                                          q: `Do you work with businesses near me?`,
                                        },
                                      ],
                                      layoutId: `g1glGCp8X`,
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
                    /*#__PURE__*/ c(p.div, {
                      className: `framer-1wmvx6a`,
                      "data-border": !0,
                      "data-framer-name": `CTA`,
                      id: Ce,
                      layout: N,
                      ref: we,
                      children: /*#__PURE__*/ s(`div`, {
                        className: `framer-cja6jq`,
                        "data-framer-name": `Container`,
                        children: [
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-rox8qx`,
                            "data-framer-name": `Section Tab`,
                            children: /*#__PURE__*/ c(O, {
                              children: /*#__PURE__*/ c(T, {
                                className: `framer-h120ae-container`,
                                "data-code-component-plugin-id": `mcp001`,
                                isAuthoredByUser: !0,
                                nodeId: `n2DMUzthK`,
                                scopeId: `DePNhOh3o`,
                                children: /*#__PURE__*/ c(V, {
                                  height: `100%`,
                                  id: `n2DMUzthK`,
                                  label: `Start`,
                                  layoutId: `n2DMUzthK`,
                                  number: 7,
                                  style: { width: `100%` },
                                  surface: `light`,
                                  tab: !0,
                                  width: `100%`,
                                }),
                              }),
                            }),
                          }),
                          /*#__PURE__*/ c(`div`, {
                            className: `framer-460jqf`,
                            "data-framer-name": `CTA Row`,
                            children: /*#__PURE__*/ s(`div`, {
                              className: `framer-uzf9oo`,
                              "data-framer-name": `CTA Copy`,
                              children: [
                                /*#__PURE__*/ c(`div`, {
                                  className: `framer-tyain6`,
                                  "data-framer-name": `Icon`,
                                  children: /*#__PURE__*/ c(O, {
                                    children: /*#__PURE__*/ c(T, {
                                      className: `framer-x6ubfj-container`,
                                      "data-code-component-plugin-id": `mcp001`,
                                      isAuthoredByUser: !0,
                                      nodeId: `RLrEaMZlC`,
                                      scopeId: `DePNhOh3o`,
                                      children: /*#__PURE__*/ c(Ve, {
                                        height: `100%`,
                                        id: `RLrEaMZlC`,
                                        kind: `tower`,
                                        layoutId: `RLrEaMZlC`,
                                        style: { height: `100%`, width: `100%` },
                                        width: `100%`,
                                      }),
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ c(O, {
                                  children: /*#__PURE__*/ c(T, {
                                    className: `framer-m66niy-container`,
                                    "data-code-component-plugin-id": `mcp001`,
                                    isAuthoredByUser: !0,
                                    nodeId: `LwF5h1NdC`,
                                    scopeId: `DePNhOh3o`,
                                    children: /*#__PURE__*/ c(U, {
                                      align: `center`,
                                      delay: 0,
                                      height: `100%`,
                                      id: `LwF5h1NdC`,
                                      layoutId: `LwF5h1NdC`,
                                      maxCh: 0,
                                      muted: `Start free.`,
                                      reveal: `scroll`,
                                      size: `h2`,
                                      style: { width: `100%` },
                                      surface: `light`,
                                      tag: `h2`,
                                      text: `Know what to fix first.`,
                                      width: `100%`,
                                    }),
                                  }),
                                }),
                                /*#__PURE__*/ c(`div`, {
                                  className: `framer-1jlx8xi`,
                                  "data-framer-name": `CTA Lead`,
                                  children: /*#__PURE__*/ c(A, {
                                    __fromCanvasComponent: !0,
                                    children: /*#__PURE__*/ c(r, {
                                      children: /*#__PURE__*/ c(`p`, {
                                        className: `framer-styles-preset-58qlzq`,
                                        "data-styles-preset": `dnIN6JwSx`,
                                        dir: `auto`,
                                        children: `Walk through your work with me. Get a written bottleneck list and a clear starting point. No obligation to take the next step.`,
                                      }),
                                    }),
                                    className: `framer-yvpwc0`,
                                    fonts: [`Inter`],
                                    verticalAlignment: `top`,
                                    withExternalLayout: !0,
                                  }),
                                }),
                                /*#__PURE__*/ s(`div`, {
                                  className: `framer-19iz8fi`,
                                  "data-framer-name": `Buttons`,
                                  children: [
                                    /*#__PURE__*/ c(_, {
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
                                        /*#__PURE__*/ c(O, {
                                          children: /*#__PURE__*/ c(T, {
                                            className: `framer-1c46ofz-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `xCVpNA8tS`,
                                            scopeId: `DePNhOh3o`,
                                            children: /*#__PURE__*/ c(j, {
                                              breakpoint: E,
                                              overrides: {
                                                m7YxG2OdM: { link: e[1] },
                                                wzsRW02em: {
                                                  fill: !0,
                                                  link: e[2],
                                                  style: { width: `100%` },
                                                },
                                              },
                                              children: /*#__PURE__*/ c(L, {
                                                arrow: !0,
                                                fill: !1,
                                                height: `100%`,
                                                id: `xCVpNA8tS`,
                                                label: `Find my bottleneck`,
                                                layoutId: `xCVpNA8tS`,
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
                                    /*#__PURE__*/ c(_, {
                                      links: [
                                        {
                                          href: { webPageId: `miivapMw5` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `miivapMw5` },
                                          implicitPathVariables: void 0,
                                        },
                                        {
                                          href: { webPageId: `miivapMw5` },
                                          implicitPathVariables: void 0,
                                        },
                                      ],
                                      children: (e) =>
                                        /*#__PURE__*/ c(O, {
                                          children: /*#__PURE__*/ c(T, {
                                            className: `framer-1gq3sfo-container`,
                                            "data-code-component-plugin-id": `mcp001`,
                                            isAuthoredByUser: !0,
                                            nodeId: `BHPnnawqt`,
                                            scopeId: `DePNhOh3o`,
                                            children: /*#__PURE__*/ c(j, {
                                              breakpoint: E,
                                              overrides: {
                                                m7YxG2OdM: { link: e[1] },
                                                wzsRW02em: {
                                                  fill: !0,
                                                  link: e[2],
                                                  style: { width: `100%` },
                                                },
                                              },
                                              children: /*#__PURE__*/ c(L, {
                                                arrow: !1,
                                                fill: !1,
                                                height: `100%`,
                                                id: `BHPnnawqt`,
                                                label: `Meet the founder`,
                                                layoutId: `BHPnnawqt`,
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
                          }),
                        ],
                      }),
                    }),
                  ],
                }),
                /*#__PURE__*/ c(`div`, { id: `overlay` }),
              ],
            }),
          })
        );
      })),
      (Mt = [
        `.framer-OjctS.framer-10jqi66, .framer-OjctS .framer-10jqi66 { display: block; }`,
        `.framer-OjctS.framer-6jsdy7 { align-content: center; align-items: center; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: visible; padding: 0px; position: relative; width: 1280px; }`,
        `.framer-OjctS .framer-f6tmen { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-OjctS .framer-cby78y { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-6t0pkx { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 0px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; overflow: var(--overflow-clip-fallback, clip); padding: 90px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-utybma { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); bottom: 0px; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; justify-content: flex-start; max-width: 736px; padding: 0px; position: absolute; right: 0px; top: 0px; width: 62%; }`,
        `.framer-OjctS .framer-1vlhqmd-container, .framer-OjctS .framer-1l4aw6f-container, .framer-OjctS .framer-xse07f-container, .framer-OjctS .framer-1bhxc64-container, .framer-OjctS .framer-1ntk5yq-container, .framer-OjctS .framer-1qvgezy-container, .framer-OjctS .framer-qo55gs-container, .framer-OjctS .framer-hqcwx8-container, .framer-OjctS .framer-73dxll-container, .framer-OjctS .framer-x6ubfj-container { flex: none; height: 100%; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-chn21z-container { flex: none; height: 100%; position: absolute; right: 0px; top: 0px; width: 92%; }`,
        `.framer-OjctS .framer-n9hki8 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 51px; height: min-content; justify-content: flex-start; padding: 0px 43px 77px 43px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-OjctS .framer-1hgtcdp, .framer-OjctS .framer-30lyx8 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: min-content; }`,
        `.framer-OjctS .framer-7a12i9-container, .framer-OjctS .framer-etmefd-container, .framer-OjctS .framer-1yhkf7m-container, .framer-OjctS .framer-1fo3b3n-container, .framer-OjctS .framer-12ubboq-container, .framer-OjctS .framer-1lcmf4g-container, .framer-OjctS .framer-1sfug1n-container, .framer-OjctS .framer-nd03v4-container, .framer-OjctS .framer-1jbj8dk-container, .framer-OjctS .framer-1dm6011-container, .framer-OjctS .framer-16aqwhd-container, .framer-OjctS .framer-1iyoeuo-container, .framer-OjctS .framer-1aymojv-container, .framer-OjctS .framer-1c46ofz-container, .framer-OjctS .framer-1gq3sfo-container { flex: none; height: auto; position: relative; width: auto; }`,
        `.framer-OjctS .framer-1r7nye8 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 32px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-pb2dwd-container, .framer-OjctS .framer-9dx4q5-container, .framer-OjctS .framer-z0o9t8-container, .framer-OjctS .framer-12qx2v5-container, .framer-OjctS .framer-17lk8le-container, .framer-OjctS .framer-12rod2d-container, .framer-OjctS .framer-19rmy9m-container, .framer-OjctS .framer-m45c51-container, .framer-OjctS .framer-112swso-container, .framer-OjctS .framer-vrrkbk-container, .framer-OjctS .framer-1kyezt9-container, .framer-OjctS .framer-y62cno-container, .framer-OjctS .framer-5j29vl-container, .framer-OjctS .framer-w5jj5l-container, .framer-OjctS .framer-1cc7mm2-container, .framer-OjctS .framer-y8dlsz-container, .framer-OjctS .framer-h120ae-container, .framer-OjctS .framer-m66niy-container { flex: none; height: auto; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1y1oy2d { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-ahnpmu, .framer-OjctS .framer-1hn2z47, .framer-OjctS .framer-1ejvmki, .framer-OjctS .framer-1axulv5, .framer-OjctS .framer-yvpwc0 { flex: none; height: auto; max-width: 640px; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OjctS .framer-12d9faw { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 12px 16px; height: min-content; justify-content: flex-end; padding: 0px; position: relative; width: min-content; }`,
        `.framer-OjctS .framer-1905z1i { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); display: grid; flex: none; gap: 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; z-index: 2; }`,
        `.framer-OjctS .framer-aq436p, .framer-OjctS .framer-1l5iknd, .framer-OjctS .framer-oq4plt, .framer-OjctS .framer-wcb9ss { align-content: center; align-items: center; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: 100%; justify-content: space-between; justify-self: center; padding: 18px 43px 18px 43px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-f8yub5, .framer-OjctS .framer-gjik32, .framer-OjctS .framer-ki1y93, .framer-OjctS .framer-1dw4zv8, .framer-OjctS .framer-1gs93tu, .framer-OjctS .framer-145juna, .framer-OjctS .framer-5wwwqf, .framer-OjctS .framer-35ibxk, .framer-OjctS .framer-1i528jw, .framer-OjctS .framer-xeigec, .framer-OjctS .framer-vw3q3, .framer-OjctS .framer-1epvwl4, .framer-OjctS .framer-1ew6ikj, .framer-OjctS .framer-msfgnq, .framer-OjctS .framer-1rm726v, .framer-OjctS .framer-t4illw, .framer-OjctS .framer-rl6483, .framer-OjctS .framer-1qr05lb, .framer-OjctS .framer-1b4udy2, .framer-OjctS .framer-6pa6is { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`,
        `.framer-OjctS .framer-16uit1, .framer-OjctS .framer-536yie, .framer-OjctS .framer-1sykg6v, .framer-OjctS .framer-edtdd4, .framer-OjctS .framer-1saom20, .framer-OjctS .framer-2bpyv6, .framer-OjctS .framer-1wmvx6a { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px 37px 0px 37px; position: relative; width: 100%; z-index: 0; }`,
        `.framer-OjctS .framer-8k2dpn, .framer-OjctS .framer-iumve4, .framer-OjctS .framer-8crljw, .framer-OjctS .framer-kirvfv, .framer-OjctS .framer-1gwbbl3 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 40px 88px 40px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-6gga8b, .framer-OjctS .framer-jmrbay, .framer-OjctS .framer-19f6yzs, .framer-OjctS .framer-dk4vqv, .framer-OjctS .framer-1v8gon0, .framer-OjctS .framer-1239zr5, .framer-OjctS .framer-rox8qx { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: flex-start; left: 0px; padding: 0px; position: absolute; right: 0px; top: 0px; z-index: 2; }`,
        `.framer-OjctS .framer-13dvanv, .framer-OjctS .framer-sq42ey, .framer-OjctS .framer-1ook9ig { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 0px 56px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1r0wroy, .framer-OjctS .framer-11h6vgq, .framer-OjctS .framer-17tzq54, .framer-OjctS .framer-1t7wx39 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 0.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-OjctS .framer-djku9g, .framer-OjctS .framer-jd3bat, .framer-OjctS .framer-ahftyy, .framer-OjctS .framer-1er09g5 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 2 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-OjctS .framer-10zgaxs, .framer-OjctS .framer-1svzeod { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-19q7awn { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 32px 24px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(5, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 48px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-sbvckm, .framer-OjctS .framer-1blza6r, .framer-OjctS .framer-15r8zce, .framer-OjctS .framer-ev7llp, .framer-OjctS .framer-l4iwoo { align-content: flex-start; align-items: flex-start; align-self: start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: 100%; justify-content: flex-start; justify-self: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1i6gu6z, .framer-OjctS .framer-2qqjkl, .framer-OjctS .framer-1yldpud, .framer-OjctS .framer-ikzyf9, .framer-OjctS .framer-jmgddf, .framer-OjctS .framer-s67ct4, .framer-OjctS .framer-1qyp43e, .framer-OjctS .framer-1bqepjw, .framer-OjctS .framer-ea07y1, .framer-OjctS .framer-ywi716, .framer-OjctS .framer-1d8wo7d, .framer-OjctS .framer-927rjd, .framer-OjctS .framer-ny7yqg, .framer-OjctS .framer-2eemcr, .framer-OjctS .framer-zys2, .framer-OjctS .framer-1ei8uxc, .framer-OjctS .framer-6x8pqb, .framer-OjctS .framer-1gbs7d6, .framer-OjctS .framer-17dspy3, .framer-OjctS .framer-1n1w47m, .framer-OjctS .framer-1b2ykcw, .framer-OjctS .framer-wnpdqv, .framer-OjctS .framer-1cftzdd, .framer-OjctS .framer-1m5s2xi, .framer-OjctS .framer-jmkrfj, .framer-OjctS .framer-c8e2wj, .framer-OjctS .framer-12y2owk, .framer-OjctS .framer-1jdr7z8, .framer-OjctS .framer-1lwdj1t, .framer-OjctS .framer-14foojc, .framer-OjctS .framer-15aj9jf, .framer-OjctS .framer-cu8ect, .framer-OjctS .framer-9vt01, .framer-OjctS .framer-ogqzb8, .framer-OjctS .framer-svccfi, .framer-OjctS .framer-oumndz, .framer-OjctS .framer-17d3kw7, .framer-OjctS .framer-1hpiegx { flex: none; height: auto; position: relative; white-space: pre-wrap; width: 100%; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OjctS .framer-1xujhmi { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-tb7gst, .framer-OjctS .framer-k6qlnp, .framer-OjctS .framer-mjfkom, .framer-OjctS .framer-1gz2q1q { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 0px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; padding: 48px 0px 48px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1jbuwh, .framer-OjctS .framer-hturon, .framer-OjctS .framer-qepmny, .framer-OjctS .framer-gvk3iz { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 64px; }`,
        `.framer-OjctS .framer-mp84xf, .framer-OjctS .framer-ijaq2r, .framer-OjctS .framer-71kosg, .framer-OjctS .framer-192jmte, .framer-OjctS .framer-k5flou, .framer-OjctS .framer-18m1xux, .framer-OjctS .framer-1924fca, .framer-OjctS .framer-4pwmb7 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: row; flex-wrap: nowrap; gap: 48px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-OjctS .framer-3ph3c5, .framer-OjctS .framer-1pnt21l, .framer-OjctS .framer-11wqpyp, .framer-OjctS .framer-1jnb8wy { flex: 1 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OjctS .framer-13zd9la, .framer-OjctS .framer-19og6b2, .framer-OjctS .framer-1vuxqy, .framer-OjctS .framer-19xx83x { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 60px; justify-content: flex-start; padding: 0px; position: relative; width: 80px; }`,
        `.framer-OjctS .framer-ivcnkg, .framer-OjctS .framer-1sv0pjf, .framer-OjctS .framer-1eas7c4, .framer-OjctS .framer-ovz4ke { flex: 1.3 0 0px; height: auto; position: relative; white-space: pre-wrap; width: 1px; word-break: break-word; word-wrap: break-word; }`,
        `.framer-OjctS .framer-1yd1px3, .framer-OjctS .framer-2peqt6, .framer-OjctS .framer-wbtjoi, .framer-OjctS .framer-1dwycq3 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 80px; justify-content: flex-start; padding: 0px; position: relative; width: 112px; }`,
        `.framer-OjctS .framer-19cr0cd, .framer-OjctS .framer-fpz2zj { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-4pbrej, .framer-OjctS .framer-pla0br { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 24px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-OjctS .framer-kndc5c { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 8px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-abjhlx, .framer-OjctS .framer-1fp2nc5, .framer-OjctS .framer-14g9fis { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 0px; height: 26px; justify-content: center; padding: 0px 8px 0px 8px; position: relative; width: min-content; }`,
        `.framer-OjctS .framer-120vv2a, .framer-OjctS .framer-19l44xg { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: 1.6 0 0px; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1px; }`,
        `.framer-OjctS .framer-1gojla4 { background-color: rgba(0, 0, 0, 0); display: grid; flex: none; gap: 20px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1bku6ty, .framer-OjctS .framer-8zvhg8, .framer-OjctS .framer-1ob3w6r, .framer-OjctS .framer-3f8jup { --border-bottom-width: 1px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 1px; --border-right-width: 1px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 16px; height: 100%; justify-content: flex-start; justify-self: center; padding: 28px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-17np102, .framer-OjctS .framer-1da81yb, .framer-OjctS .framer-c29lb3, .framer-OjctS .framer-1crjgav { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 16px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1c66qdq { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 88px 0px 88px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-1r38mf7 { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; gap: 64px; height: min-content; justify-content: flex-start; padding: 0px 43px 56px 43px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-106keq1 { --border-bottom-width: 0px; --border-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); --border-left-width: 0px; --border-right-width: 0px; --border-style: solid; --border-top-width: 1px; background-color: var(--token-c33b0619-c6ba-4c54-9b0a-e038a3ab9110, rgba(11, 11, 13, 0.09)); display: grid; flex: none; gap: 1px; grid-auto-rows: minmax(0, 1fr); grid-template-columns: repeat(4, minmax(50px, 1fr)); grid-template-rows: repeat(1, minmax(0, 1fr)); height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-10lcm0j, .framer-OjctS .framer-1iqb15d, .framer-OjctS .framer-1jp2d5c, .framer-OjctS .framer-wm7e6t { align-content: flex-start; align-items: flex-start; align-self: start; background-color: var(--token-ab35d6a7-d1c1-484c-99cc-8662484faed6, #ffffff); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; height: 100%; justify-content: space-between; justify-self: center; padding: 28px 24px 24px 24px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-9x8v0l, .framer-OjctS .framer-j1uupw, .framer-OjctS .framer-130kaua, .framer-OjctS .framer-1rst5zc { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: absolute; right: 16px; top: 14px; width: min-content; }`,
        `.framer-OjctS .framer-t8bnxd, .framer-OjctS .framer-1eqgd9i, .framer-OjctS .framer-3vvbu4, .framer-OjctS .framer-32t3mq { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 20px 0px 0px 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-cja6jq { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; max-width: 1312px; padding: 104px 40px 104px 40px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-460jqf, .framer-OjctS .framer-1jlx8xi { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-uzf9oo { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 28px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 100%; }`,
        `.framer-OjctS .framer-tyain6 { align-content: center; align-items: center; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: 72px; justify-content: center; padding: 0px; position: relative; width: 72px; }`,
        `.framer-OjctS .framer-19iz8fi { align-content: flex-start; align-items: flex-start; background-color: rgba(0, 0, 0, 0); display: flex; flex: none; flex-direction: row; flex-wrap: wrap; gap: 12px 16px; height: min-content; justify-content: center; padding: 0px; position: relative; width: 100%; }`,
        ...ye,
        ...Qe,
        ...pe,
        ...Pe,
        ...ve,
        ...Ue,
        ...ke,
        ...Je,
        `.framer-OjctS[data-border="true"]::after, .framer-OjctS [data-border="true"]::after { content: ""; border-width: var(--border-top-width, 0) var(--border-right-width, 0) var(--border-bottom-width, 0) var(--border-left-width, 0); border-color: var(--border-color, none); border-style: var(--border-style, none); width: 100%; height: 100%; position: absolute; box-sizing: border-box; left: 0; top: 0; border-radius: inherit; corner-shape: inherit; pointer-events: none; }`,
        `@media (min-width: 810px) and (max-width: 1279.98px) { .framer-OjctS.framer-6jsdy7 { width: 810px; } .framer-OjctS .framer-f6tmen, .framer-OjctS .framer-16uit1, .framer-OjctS .framer-536yie, .framer-OjctS .framer-1sykg6v, .framer-OjctS .framer-edtdd4, .framer-OjctS .framer-1saom20, .framer-OjctS .framer-2bpyv6, .framer-OjctS .framer-1wmvx6a { padding: 0px 23px 0px 23px; } .framer-OjctS .framer-6t0pkx { padding: 57px 0px 0px 0px; } .framer-OjctS .framer-n9hki8 { gap: 32px; padding: 0px 26px 49px 26px; } .framer-OjctS .framer-1y1oy2d { gap: 32px; } .framer-OjctS .framer-12d9faw { justify-content: flex-start; } .framer-OjctS .framer-1905z1i, .framer-OjctS .framer-106keq1 { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } .framer-OjctS .framer-aq436p, .framer-OjctS .framer-1l5iknd, .framer-OjctS .framer-oq4plt, .framer-OjctS .framer-wcb9ss { padding: 18px 26px 18px 26px; } .framer-OjctS .framer-8k2dpn, .framer-OjctS .framer-iumve4, .framer-OjctS .framer-8crljw, .framer-OjctS .framer-kirvfv, .framer-OjctS .framer-1gwbbl3 { padding: 56px 26px 56px 26px; } .framer-OjctS .framer-13dvanv, .framer-OjctS .framer-sq42ey, .framer-OjctS .framer-1ook9ig { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-OjctS .framer-1r0wroy, .framer-OjctS .framer-11h6vgq, .framer-OjctS .framer-17tzq54, .framer-OjctS .framer-1t7wx39 { flex: none; width: 60%; } .framer-OjctS .framer-djku9g, .framer-OjctS .framer-jd3bat, .framer-OjctS .framer-ivcnkg, .framer-OjctS .framer-1sv0pjf, .framer-OjctS .framer-1eas7c4, .framer-OjctS .framer-ovz4ke, .framer-OjctS .framer-4pbrej, .framer-OjctS .framer-120vv2a, .framer-OjctS .framer-ahftyy, .framer-OjctS .framer-1er09g5, .framer-OjctS .framer-pla0br, .framer-OjctS .framer-19l44xg { flex: none; width: 100%; } .framer-OjctS .framer-19q7awn { grid-template-columns: repeat(3, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); padding: 32px 0px 0px 0px; } .framer-OjctS .framer-tb7gst, .framer-OjctS .framer-k6qlnp, .framer-OjctS .framer-mjfkom, .framer-OjctS .framer-1gz2q1q { align-content: flex-start; align-items: flex-start; padding: 32px 0px 32px 0px; } .framer-OjctS .framer-1jbuwh, .framer-OjctS .framer-hturon, .framer-OjctS .framer-qepmny, .framer-OjctS .framer-gvk3iz { height: 60px; justify-content: center; width: 48px; } .framer-OjctS .framer-mp84xf, .framer-OjctS .framer-71kosg, .framer-OjctS .framer-k5flou, .framer-OjctS .framer-1924fca { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; } .framer-OjctS .framer-ijaq2r, .framer-OjctS .framer-192jmte, .framer-OjctS .framer-18m1xux, .framer-OjctS .framer-4pwmb7 { flex: none; height: 60px; width: 100%; } .framer-OjctS .framer-19cr0cd { flex-direction: column; gap: 32px; } .framer-OjctS .framer-1c66qdq { padding: 56px 0px 56px 0px; } .framer-OjctS .framer-1r38mf7 { flex-direction: column; gap: 32px; padding: 0px 26px 48px 26px; } .framer-OjctS .framer-fpz2zj { flex-direction: column; gap: 48px; } .framer-OjctS .framer-cja6jq { padding: 72px 26px 72px 26px; }}`,
        `@media (max-width: 809.98px) { .framer-OjctS.framer-6jsdy7 { width: 390px; } .framer-OjctS .framer-f6tmen, .framer-OjctS .framer-16uit1, .framer-OjctS .framer-536yie, .framer-OjctS .framer-1sykg6v, .framer-OjctS .framer-edtdd4, .framer-OjctS .framer-1saom20, .framer-OjctS .framer-2bpyv6, .framer-OjctS .framer-1wmvx6a { padding: 0px 16px 0px 16px; } .framer-OjctS .framer-6t0pkx { padding: 56px 0px 0px 0px; } .framer-OjctS .framer-n9hki8 { gap: 32px; padding: 0px 16px 48px 16px; } .framer-OjctS .framer-1y1oy2d { gap: 32px; } .framer-OjctS .framer-12d9faw { flex-wrap: wrap; justify-content: flex-start; width: 100%; } .framer-OjctS .framer-etmefd-container, .framer-OjctS .framer-1yhkf7m-container { width: 100%; } .framer-OjctS .framer-1905z1i, .framer-OjctS .framer-1gojla4 { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(4, minmax(0, 1fr)); } .framer-OjctS .framer-aq436p, .framer-OjctS .framer-1l5iknd, .framer-OjctS .framer-oq4plt, .framer-OjctS .framer-wcb9ss { padding: 18px 16px 18px 16px; } .framer-OjctS .framer-8k2dpn, .framer-OjctS .framer-iumve4, .framer-OjctS .framer-8crljw, .framer-OjctS .framer-kirvfv, .framer-OjctS .framer-1gwbbl3 { padding: 56px 16px 56px 16px; } .framer-OjctS .framer-13dvanv, .framer-OjctS .framer-sq42ey, .framer-OjctS .framer-1ook9ig { flex-direction: column; gap: 32px; padding: 0px 0px 48px 0px; } .framer-OjctS .framer-1r0wroy, .framer-OjctS .framer-11h6vgq, .framer-OjctS .framer-17tzq54, .framer-OjctS .framer-1t7wx39 { flex: none; width: 60%; } .framer-OjctS .framer-djku9g, .framer-OjctS .framer-jd3bat, .framer-OjctS .framer-ivcnkg, .framer-OjctS .framer-1sv0pjf, .framer-OjctS .framer-1eas7c4, .framer-OjctS .framer-ovz4ke, .framer-OjctS .framer-4pbrej, .framer-OjctS .framer-120vv2a, .framer-OjctS .framer-ahftyy, .framer-OjctS .framer-1er09g5, .framer-OjctS .framer-pla0br, .framer-OjctS .framer-19l44xg { flex: none; width: 100%; } .framer-OjctS .framer-19q7awn { grid-template-columns: repeat(1, minmax(50px, 1fr)); grid-template-rows: repeat(5, minmax(0, 1fr)); padding: 32px 0px 0px 0px; } .framer-OjctS .framer-tb7gst, .framer-OjctS .framer-k6qlnp, .framer-OjctS .framer-mjfkom, .framer-OjctS .framer-1gz2q1q { align-content: flex-start; align-items: flex-start; gap: 24px; padding: 32px 0px 32px 0px; } .framer-OjctS .framer-1jbuwh, .framer-OjctS .framer-hturon, .framer-OjctS .framer-qepmny, .framer-OjctS .framer-gvk3iz { height: 60px; justify-content: center; width: 32px; } .framer-OjctS .framer-mp84xf, .framer-OjctS .framer-71kosg, .framer-OjctS .framer-k5flou, .framer-OjctS .framer-1924fca { align-content: flex-start; align-items: flex-start; flex-direction: column; gap: 24px; } .framer-OjctS .framer-ijaq2r, .framer-OjctS .framer-192jmte, .framer-OjctS .framer-18m1xux, .framer-OjctS .framer-4pwmb7 { flex: none; gap: 24px; height: 60px; width: 100%; } .framer-OjctS .framer-19cr0cd { flex-direction: column; gap: 32px; } .framer-OjctS .framer-1c66qdq { padding: 56px 0px 56px 0px; } .framer-OjctS .framer-1r38mf7 { flex-direction: column; gap: 32px; padding: 0px 16px 48px 16px; } .framer-OjctS .framer-106keq1 { grid-template-columns: repeat(2, minmax(50px, 1fr)); grid-template-rows: repeat(2, minmax(0, 1fr)); } .framer-OjctS .framer-fpz2zj { flex-direction: column; gap: 48px; } .framer-OjctS .framer-cja6jq { padding: 64px 16px 64px 16px; } .framer-OjctS .framer-1c46ofz-container, .framer-OjctS .framer-1gq3sfo-container { flex: 1 0 0px; width: 1px; }}`,
      ]),
      ($ = se(jt, Mt, `framer-OjctS`)),
      ($.displayName = `Services`),
      ($.defaultProps = { height: 7455, width: 1280 }),
      y(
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
          ...pt,
          ...mt,
          ...ht,
          ...gt,
          ..._t,
          ...vt,
          ...yt,
          ...bt,
          ...xt,
          ...St,
          ...Ct,
          ...Y,
          ...x(xe),
          ...x($e),
          ...x(z),
          ...x(Fe),
          ...x(be),
          ...x(Ge),
          ...x(je),
          ...x(Ye),
        ],
        { supportsExplicitInterCodegen: !0 }
      ),
      (Nt = {
        exports: {
          Props: { type: `tsType`, annotations: { framerContractVersion: `1` } },
          queryParamNames: { type: `variable`, annotations: { framerContractVersion: `1` } },
          default: {
            type: `reactComponent`,
            name: `FramerDePNhOh3o`,
            slots: [],
            annotations: {
              framerImmutableVariables: `true`,
              framerAcceptsLayoutTemplate: `true`,
              framerComponentViewportWidth: `true`,
              framerDisplayContentsDiv: `false`,
              framerLayoutTemplateFlowEffect: `true`,
              framerScrollSections: `{"HowMvxVfR":{"pattern":":HowMvxVfR","name":"top"},"pYEtCo_s3":{"pattern":":pYEtCo_s3","name":"how"},"JP9BvdSac":{"pattern":":JP9BvdSac","name":"layers"},"q0sCkJz3v":{"pattern":":q0sCkJz3v","name":"agents"},"zKKWDWF3o":{"pattern":":zKKWDWF3o","name":"traces"},"pLKFK_PbC":{"pattern":":pLKFK_PbC","name":"security"},"m3j3qv9P3":{"pattern":":m3j3qv9P3","name":"faq"},"GS0EqwRwJ":{"pattern":":GS0EqwRwJ","name":"cta"}}`,
              framerIntrinsicWidth: `1280`,
              framerResponsiveScreen: `true`,
              framerColorSyntax: `true`,
              framerCanvasComponentVariantDetails: `{"propertyName":"variant","data":{"default":{"layout":["fixed","auto"]},"m7YxG2OdM":{"layout":["fixed","auto"]},"wzsRW02em":{"layout":["fixed","auto"]}}}`,
              framerContractVersion: `1`,
              framerAutoSizeImages: `true`,
              framerIntrinsicHeight: `7455`,
            },
          },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
Pt();
export { Nt as __FramerMetadata__, $ as default, Tt as queryParamNames };
//# sourceMappingURL=XFYgY4xmmuFPNCAB3wHLPfUfVA2OrqQkxXFSaumFDVg.5sicl2RA.mjs.map
