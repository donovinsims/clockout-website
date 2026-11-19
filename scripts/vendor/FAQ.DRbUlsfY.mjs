import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { C as t, _ as n, l as r, o as i, s as a, w as o, y as s } from "./react.Dxe_2v0O.mjs";
import { D as c, U as l, o as u } from "./framer.DYtsuU-a.mjs";
import { C as d, L as f, O as p, w as m } from "./toplevel-deps.D3eTI5LP.mjs";
function h({ items: e = [], openFirst: a = !0, topLine: o = !0, style: c }) {
  let [l, u] = n(() => e.map((e, t) => a && t === 0));
  s(() => u(e.map((e, t) => a && t === 0)), [e.length, a]);
  let d = t().replace(/:/g, ``);
  return /*#__PURE__*/ r(`div`, {
    className: `tsl-faq` + (o ? ` is-top` : ``),
    style: c,
    children: [
      f(),
      /*#__PURE__*/ i(`style`, { dangerouslySetInnerHTML: { __html: g } }),
      e.map((e, t) => {
        let n = !!l[t];
        return /*#__PURE__*/ r(
          `div`,
          {
            className: `tsl-faq_item` + (n ? ` is-open` : ``),
            children: [
              /*#__PURE__*/ r(`button`, {
                className: `tsl-faq_q`,
                id: `${d}q${t}`,
                "aria-expanded": n,
                "aria-controls": `${d}a${t}`,
                onClick: () => u((e) => e.map((e, n) => (n === t ? !e : e))),
                children: [
                  e.q,
                  /*#__PURE__*/ i(`span`, { className: `tsl-faq_icon`, "aria-hidden": `true` }),
                ],
              }),
              /*#__PURE__*/ i(`div`, {
                className: `tsl-faq_a`,
                id: `${d}a${t}`,
                role: `region`,
                "aria-labelledby": `${d}q${t}`,
                children: /*#__PURE__*/ i(`div`, {
                  children: /*#__PURE__*/ i(`p`, { children: e.a }),
                }),
              }),
            ],
          },
          t
        );
      }),
    ],
  });
}
var g;
function _() {
  return (_ = e(() => {
    (a(),
      o(),
      l(),
      d(),
      (g = `
.tsl-faq{font-family:${p.body};color:${m.ink}}
.tsl-faq.is-top{border-top:1px solid ${m.line}}
.tsl-faq_item{border-bottom:1px solid ${m.line}}
.tsl-faq_q{all:unset;box-sizing:border-box;width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:1rem;padding-block:1.375rem;cursor:pointer;font-family:${p.body};font-size:1.125rem;line-height:140%;font-weight:500;letter-spacing:-.01em;color:${m.ink}}
.tsl-faq_q:focus-visible{outline:2px solid ${m.accent};outline-offset:2px}
.tsl-faq_icon{width:.75rem;height:.75rem;position:relative;display:block}
.tsl-faq_icon::before,.tsl-faq_icon::after{content:"";position:absolute;left:0;top:50%;width:100%;height:1px;background:${m.ink};transition:transform .05s}
.tsl-faq_icon::after{transform:rotate(90deg)}
.tsl-faq_item.is-open .tsl-faq_icon::after{transform:rotate(0)}
.tsl-faq_a{display:grid;grid-template-rows:0fr;transition:grid-template-rows .05s}
.tsl-faq_item.is-open .tsl-faq_a{grid-template-rows:1fr}
.tsl-faq_a > div{overflow:hidden}
.tsl-faq_a p{margin:0;padding-bottom:1.5rem;max-width:40rem;color:${m.ink2};font-size:1rem;line-height:150%;text-wrap:pretty}
@media (prefers-reduced-motion:reduce){.tsl-faq *{transition-duration:.01ms!important}}
`),
      (h.displayName = `FAQ`),
      c(h, {
        openFirst: { type: u.Boolean, title: `Open first`, defaultValue: !0 },
        topLine: {
          type: u.Boolean,
          title: `Top line`,
          defaultValue: !0,
          description: `Hairline above the first question. Turn off when this list continues another one.`,
        },
        items: {
          type: u.Array,
          title: `Questions`,
          control: {
            type: u.Object,
            controls: {
              q: { type: u.String, title: `Question`, defaultValue: `What counts as a run?` },
              a: { type: u.String, title: `Answer`, displayTextArea: !0, defaultValue: `` },
            },
          },
          defaultValue: [
            {
              q: `What exactly is the free look?`,
              a: `About an hour together, in person or on a call. We trace one job from first contact to final invoice and find where it gets stuck. You get the bottleneck list in writing either way.`,
            },
            {
              q: `Do I have to buy anything after?`,
              a: `No. The list is yours. If the first fix is small, I will tell you how to do it yourself. Paid work only starts when you approve a scope and a price.`,
            },
            {
              q: `What does it cost after the free look?`,
              a: `There is no rate card. A deeper diagnosis is quoted flat before it starts, and implementation is scoped to the fix. You approve every number before work begins.`,
            },
            {
              q: `Who does the work?`,
              a: `Donovin Sims, personally. Clockout is a one-person company by design: the person who audits your business is the person who builds the fix and answers the phone afterwards.`,
            },
            {
              q: `Will this disrupt my business?`,
              a: `Fixes are built alongside how you already work, tested before anything goes live, and documented so your team can run them without me. Nothing customer-facing changes without your approval.`,
            },
          ],
        },
      }));
  }))();
}
export { _ as n, h as t };
//# sourceMappingURL=FAQ.DRbUlsfY.mjs.map
