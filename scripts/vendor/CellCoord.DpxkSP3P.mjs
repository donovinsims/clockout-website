import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { b as t, l as n, o as r, s as i, w as a, y as o } from "./react.Dxe_2v0O.mjs";
import { D as s, U as c, o as l } from "./framer.DYtsuU-a.mjs";
import { C as u, L as d, O as f, w as p } from "./toplevel-deps.D3eTI5LP.mjs";
function m(e) {
  let t = e;
  for (let e = 0; e < 3 && t; e++) t = t.parentElement;
  return t;
}
function h({ label: e, hover: i, style: a }) {
  let s = t(null);
  return (
    o(() => {
      let e = m(s.current);
      if (e)
        return (
          e.setAttribute(`data-tsl-cell`, i ? `hover` : `static`),
          () => e.removeAttribute(`data-tsl-cell`)
        );
    }, [i]),
    /*#__PURE__*/ n(`span`, {
      ref: s,
      className: `tsl-coord`,
      style: a,
      children: [d(), /*#__PURE__*/ r(`style`, { dangerouslySetInnerHTML: { __html: g } }), e],
    })
  );
}
var g;
function _() {
  return (_ = e(() => {
    (i(),
      a(),
      c(),
      u(),
      (g = `
[data-tsl-cell]{transition:background-color .3s}
[data-tsl-cell="hover"]:hover{background-color:${p.paper2}!important}
.tsl-coord{font-family:${f.mono};font-size:9px;line-height:100%;letter-spacing:.06em;font-variation-settings:"wdth" 87.5;color:${p.muted};text-transform:uppercase;white-space:nowrap;transition:color .3s}
[data-tsl-cell="hover"]:hover .tsl-coord{color:${p.accent}}
`),
      (h.displayName = `Cell Coord`),
      s(h, {
        label: { type: l.String, title: `Label`, defaultValue: `A1` },
        hover: {
          type: l.Boolean,
          title: `Cell hover`,
          defaultValue: !0,
          description: `Light grey cell and blue coordinate on hover.`,
        },
      }));
  }))();
}
export { _ as n, h as t };
//# sourceMappingURL=CellCoord.DpxkSP3P.mjs.map
