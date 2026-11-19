import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { b as t, c as n, l as r, o as i, s as a, w as o } from "./react.Dxe_2v0O.mjs";
import { D as s, U as c, o as l } from "./framer.DYtsuU-a.mjs";
import { C as u, E as d, G as f, L as p, O as m, w as h } from "./toplevel-deps.D3eTI5LP.mjs";
function g({
  text: e = ``,
  muted: a = ``,
  tag: o = `h2`,
  size: s = `h2`,
  surface: c = `light`,
  align: l = `left`,
  maxCh: u = 0,
  style: g,
}) {
  let v = t(null);
  return (
    f(v),
    /*#__PURE__*/ r(o, {
      ref: v,
      style: {
        margin: 0,
        fontFamily: m.display,
        fontWeight: 400,
        fontVariationSettings: d,
        color: c === `night` ? h.nightText : h.ink,
        textAlign: l,
        textWrap: `balance`,
        ...(_[s] || _.h2),
        ...g,
        ...(u > 0 ? { maxWidth: u + `ch`, marginInline: l === `center` ? `auto` : void 0 } : {}),
      },
      children: [
        p(),
        e,
        a &&
          /*#__PURE__*/ r(n, {
            children: [
              ` `,
              /*#__PURE__*/ i(`span`, {
                style: { color: c === `night` ? h.nightMuted : h.muted },
                children: a,
              }),
            ],
          }),
      ],
    })
  );
}
var _;
function v() {
  return (v = e(() => {
    (a(),
      o(),
      c(),
      u(),
      (_ = {
        h1: { fontSize: `clamp(2.75rem,5cqw,4.75rem)`, lineHeight: `1.1`, letterSpacing: `-.02em` },
        h1xl: {
          fontSize: `clamp(3rem,7.2cqw,7.25rem)`,
          lineHeight: `1.1`,
          letterSpacing: `-.02em`,
        },
        h1split: {
          fontSize: `clamp(2.75rem,4.6cqw,4.25rem)`,
          lineHeight: `1.1`,
          letterSpacing: `-.02em`,
        },
        h2: { fontSize: `clamp(2rem,4cqw,3.5rem)`, lineHeight: `1.2`, letterSpacing: `-.02em` },
        h3: { fontSize: `1.5rem`, lineHeight: `1.25`, letterSpacing: `-.01em` },
        statement: {
          fontSize: `clamp(1.75rem,3.6cqw,3.25rem)`,
          lineHeight: `1.25`,
          letterSpacing: `-.02em`,
        },
        quote: {
          fontSize: `clamp(1.75rem,3.4cqw,3rem)`,
          lineHeight: `1.25`,
          letterSpacing: `-.02em`,
        },
        quoteXl: {
          fontSize: `clamp(1.875rem,4cqw,3.5rem)`,
          lineHeight: `1.25`,
          letterSpacing: `-.02em`,
        },
      }),
      (g.displayName = `Heading`),
      s(g, {
        text: {
          type: l.String,
          title: `Text`,
          defaultValue: `Build your operations`,
          displayTextArea: !0,
        },
        muted: {
          type: l.String,
          title: `Grey text`,
          defaultValue: `block by block.`,
          displayTextArea: !0,
        },
        tag: {
          type: l.Enum,
          title: `Tag`,
          options: [`h1`, `h2`, `h3`, `p`, `blockquote`],
          optionTitles: [`H1`, `H2`, `H3`, `Paragraph`, `Quote`],
          defaultValue: `h2`,
          description: `One H1 per page. Section titles are H2.`,
        },
        size: {
          type: l.Enum,
          title: `Size`,
          options: [`h1`, `h1xl`, `h1split`, `h2`, `h3`, `statement`, `quote`, `quoteXl`],
          optionTitles: [`H1`, `H1 XL`, `H1 Split`, `H2`, `H3`, `Statement`, `Quote`, `Quote XL`],
          defaultValue: `h2`,
          description: `H1 XL: an extra-large hero heading. H1 Split: hero beside a form. Quote XL: large centred quote.`,
        },
        maxCh: {
          type: l.Number,
          title: `Max width`,
          defaultValue: 0,
          min: 0,
          max: 60,
          step: 1,
          displayStepper: !0,
          unit: `ch`,
          description: `Longest line in characters (0 = no limit). Grows with the font size.`,
        },
        surface: {
          type: l.Enum,
          title: `On`,
          options: [`light`, `night`],
          optionTitles: [`Light`, `Night`],
          displaySegmentedControl: !0,
          defaultValue: `light`,
        },
        align: {
          type: l.Enum,
          title: `Align`,
          options: [`left`, `center`],
          optionTitles: [`Left`, `Center`],
          displaySegmentedControl: !0,
          defaultValue: `left`,
        },
        reveal: {
          type: l.Enum,
          title: `Reveal`,
          options: [`load`, `scroll`, `words`, `none`],
          optionTitles: [`Lines on load`, `Lines on scroll`, `Words on scroll`, `None`],
          defaultValue: `scroll`,
          description: `Hero titles use Lines on load. The statement uses Words on scroll.`,
        },
        delay: {
          type: l.Number,
          title: `Delay`,
          defaultValue: 0,
          min: 0,
          max: 2,
          step: 0.05,
          unit: `s`,
        },
      }));
  }))();
}
export { v as n, g as t };
//# sourceMappingURL=shared-lib.CNmyRR9D.mjs.map
