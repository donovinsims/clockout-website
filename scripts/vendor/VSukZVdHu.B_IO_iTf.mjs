import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { b as t, j as n, l as r, o as i, s as a, w as o, y as s } from "./react.Dxe_2v0O.mjs";
import { A as c, D as l, U as u, o as d } from "./framer.DYtsuU-a.mjs";
import { C as f, M as p, j as m, w as h, z as g } from "./toplevel-deps.D3eTI5LP.mjs";
function _(e) {
  let t = e?.parentElement || null,
    n = t?.parentElement || null;
  for (let e = 0; n && e < 6; e++, n = n.parentElement) {
    let e = n.querySelectorAll(O).length;
    if (e === 1) return n;
    if (e > 1) break;
  }
  return t?.parentElement || null;
}
function v({ glyph: e, rowHover: a, style: o }) {
  let c = t(null),
    l = !!E[e],
    u = n(() => (l ? p(E[e], 14, 60, 22) : (w[e] || w.typed)()), [e]);
  return (
    s(() => {
      if (!a || g()) return;
      let e = _(c.current);
      if (e)
        return (
          (e.dataset.tslRow = String((+(e.dataset.tslRow || 0) || 0) + 1)),
          () => {
            let t = (+(e.dataset.tslRow || 0) || 0) - 1;
            t > 0 ? (e.dataset.tslRow = String(t)) : delete e.dataset.tslRow;
          }
        );
    }, [a]),
    /*#__PURE__*/ r(`svg`, {
      ref: c,
      className: `tsl-glyph`,
      viewBox: l ? `0 0 120 90` : `0 0 112 80`,
      "aria-hidden": `true`,
      style: { display: `block`, width: `100%`, height: `100%`, overflow: `visible`, ...o },
      children: [
        /*#__PURE__*/ i(`style`, { dangerouslySetInnerHTML: { __html: k } }),
        /*#__PURE__*/ i(`g`, { dangerouslySetInnerHTML: { __html: u } }),
      ],
    })
  );
}
var y, b, x, S, C, w, T, E, D, O, k;
function A() {
  return (A = e(() => {
    (a(),
      o(),
      u(),
      f(),
      (y = 16),
      (b = 56),
      (x = 22),
      (S = m({ x: 0, y: 0, w: 3, d: 3, h: 0.2, cls: `is-ghost` }, y, b, x)),
      (C = (e) => `<g class="tsl-glyph_lift">${m({ ...e, cls: `is-swap` }, y, b, x)}</g>`),
      (w = {
        typed: () => S + C({ x: 0.8, y: 0.8, z: 0.2, w: 1.4, d: 1.4, h: 1.4 }),
        traced: () =>
          p(
            [
              [0, 0],
              [1, 0],
              [2, 0],
              [2, 1],
              [2, 2],
            ].map(([e, t]) => ({
              x: e + 0.1,
              y: t + 0.1,
              w: 0.8,
              d: 0.8,
              h: 0.15,
              cls: `is-ghost`,
            })),
            y,
            b,
            x
          ) + C({ x: 2.25, y: 2.25, z: 0.15, w: 0.5, d: 0.5, h: 0.5 }),
        approved: () => S + C({ x: 0.5, y: 0.5, z: 0.2, w: 2, d: 2, h: 0.5 }),
      }),
      (T = (e, t) => e.x + e.y - (t.x + t.y)),
      (E = {
        cube: [{ x: 0.8, y: 0.8, w: 1.6, d: 1.6, h: 1.6, cls: `is-accent` }],
        plinth: [
          { x: 0, y: 0, w: 3, d: 3, h: 0.5 },
          { x: 0.9, y: 0.9, z: 0.5, w: 1.2, d: 1.2, h: 1.2, cls: `is-accent` },
        ],
        stack: [
          { x: 0, y: 0, z: 0, w: 3, d: 3, h: 0.25, cls: `is-ghost` },
          { x: 0, y: 0, z: 0.8, w: 3, d: 3, h: 0.25, cls: `is-accent` },
          { x: 0, y: 0, z: 1.6, w: 3, d: 3, h: 0.25, cls: `is-ghost` },
        ],
        pair: [
          { x: 0, y: 1.6, w: 1.2, d: 1.2, h: 1 },
          { x: 1.6, y: 0, w: 1.2, d: 1.2, h: 1.6, cls: `is-accent` },
        ],
        tiles: [...Array(9)]
          .map((e, t) => ({
            x: Math.floor(t / 3),
            y: t % 3,
            w: 0.8,
            d: 0.8,
            h: 0.15,
            cls: t === 8 ? `is-accent` : `is-ghost`,
          }))
          .sort(T),
      }),
      (D = `[data-tsl-row]`),
      (O = `[data-framer-name="Number"]`),
      (k = `
.tsl-glyph .is-swap polygon{transition:fill .35s cubic-bezier(.2,.7,.1,1)}
.tsl-glyph_lift{transition:transform .45s cubic-bezier(.19,1,.22,1)}
${D} ${O},${D} ${O} *{transition:color .3s}
${D}:hover .tsl-glyph .is-swap .t{fill:${h.accentTop}}
${D}:hover .tsl-glyph .is-swap .l{fill:${h.accent}}
${D}:hover .tsl-glyph .is-swap .r{fill:${h.accentSide}}
${D}:hover .tsl-glyph_lift{transform:translateY(-6px)}
${D}:hover ${O},${D}:hover ${O} *{color:${h.accent}!important;--framer-text-color:${h.accent}!important}
@media (prefers-reduced-motion:reduce){.tsl-glyph *,${D} ${O},${D} ${O} *{transition-duration:.01ms!important}}
`),
      (v.displayName = `Principle Glyph`),
      l(v, {
        glyph: {
          type: d.Enum,
          title: `Glyph`,
          options: [`typed`, `traced`, `approved`, `cube`, `plinth`, `stack`, `pair`, `tiles`],
          optionTitles: [`Typed`, `Traced`, `Approved`, `Cube`, `Plinth`, `Stack`, `Pair`, `Tiles`],
          defaultValue: `typed`,
          description: `Typed, Traced, Approved lift and turn blue on row hover. The others are still drawings.`,
        },
        rowHover: {
          type: d.Boolean,
          title: `Row hover`,
          defaultValue: !0,
          description: `Hovering the row lifts the block and turns the Number layer blue.`,
        },
      }));
  }))();
}
var j, M, N, P;
function F() {
  return (F = e(() => {
    (u(),
      c.loadFonts([
        `GF;Fraunces-variable-regular`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
        `GF;Fraunces-variable-regularVF=Im9wc3oiIDcyLCAid2dodCIgMzYwLCAiU09GVCIgMCwgIldPTksiIDA=`,
      ]),
      (j = [
        { defaultValue: 9, maxValue: 144, minValue: 9, name: `Optical Size`, tag: `opsz` },
        { defaultValue: 900, maxValue: 900, minValue: 100, name: `Weight`, tag: `wght` },
        { defaultValue: 0, maxValue: 100, minValue: 0, name: `Softness`, tag: `SOFT` },
        { defaultValue: 1, maxValue: 1, minValue: 0, name: `Wonky`, tag: `WONK` },
      ]),
      (M = [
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
              variationAxes: j,
              weight: `400`,
            },
          ],
        },
      ]),
      (N = [
        `.framer-ovBE5 .framer-styles-preset-4rsyiu:not(.rich-text-wrapper), .framer-ovBE5 .framer-styles-preset-4rsyiu.rich-text-wrapper h3 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 46px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; }`,
        `@media (max-width: 1279px) and (min-width: 810px) { .framer-ovBE5 .framer-styles-preset-4rsyiu:not(.rich-text-wrapper), .framer-ovBE5 .framer-styles-preset-4rsyiu.rich-text-wrapper h3 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`,
        `@media (max-width: 809px) and (min-width: 0px) { .framer-ovBE5 .framer-styles-preset-4rsyiu:not(.rich-text-wrapper), .framer-ovBE5 .framer-styles-preset-4rsyiu.rich-text-wrapper h3 { --framer-font-family: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-bold-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-family-italic: "Fraunces Variable", "Fraunces Variable Placeholder", serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 32px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: normal; --framer-font-style-italic: normal; --framer-font-variation-axes: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-bold-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-variation-axes-italic: "opsz" 72, "wght" 360, "SOFT" 0, "WONK" 0; --framer-font-weight: 400; --framer-font-weight-bold: 400; --framer-font-weight-bold-italic: 400; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.02em; --framer-line-height: 1.25em; --framer-paragraph-spacing: 0px; --framer-text-alignment: left; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: balance; } }`,
      ]),
      (P = `framer-ovBE5`));
  }))();
}
export { v as a, F as i, N as n, A as o, M as r, P as t };
//# sourceMappingURL=VSukZVdHu.B_IO_iTf.mjs.map
