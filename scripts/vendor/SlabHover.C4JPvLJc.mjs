import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { I as t, R as n, _ as r, b as i, l as a, o, s, w as c, y as l } from "./react.Dxe_2v0O.mjs";
import { D as u, Tt as d, U as f, o as p } from "./framer.DYtsuU-a.mjs";
import { C as m, D as h, w as g } from "./toplevel-deps.D3eTI5LP.mjs";
function _(e) {
  return e?.parentElement?.parentElement?.parentElement || null;
}
function v({ featured: e, style: t }) {
  let s = i(null),
    [c, u] = r(e),
    f = d.current() === d.canvas;
  l(() => {
    u(e);
    let t = _(s.current);
    if (!t || f) return;
    let r = s.current?.parentElement,
      i = r?.parentElement;
    if (
      (r && (r.style.pointerEvents = `none`),
      i && (i.style.pointerEvents = `none`),
      (t.dataset.tslCard = `1`),
      t.style.setProperty(`--d`, e ? `8px` : `0px`),
      t.style.setProperty(`--side`, e ? g.accent : g.faceL),
      t.style.setProperty(`--side-2`, e ? g.accentSide : g.faceR),
      (t.style.transition = `--d .45s ${h}`),
      (t.style.transform = `translate(calc(0px - var(--d)), calc(0px - var(--d)))`),
      e)
    )
      return;
    let a = () => {
        (t.style.setProperty(`--d`, `8px`), u(!0));
      },
      o = () => {
        (t.style.setProperty(`--d`, `0px`), u(!1));
      },
      c = () => (t.matches(`:hover`) ? a() : o());
    return (
      t.addEventListener(`mouseenter`, a),
      t.addEventListener(`mouseleave`, o),
      n.addEventListener(`scroll`, c, { passive: !0 }),
      () => {
        (t.removeEventListener(`mouseenter`, a),
          t.removeEventListener(`mouseleave`, o),
          n.removeEventListener(`scroll`, c));
      }
    );
  }, [e, f]);
  let p = f && e ? { "--d": `8px`, "--side": g.accent, "--side-2": g.accentSide } : {};
  return /*#__PURE__*/ a(`div`, {
    ref: s,
    className: `tsl-slab` + (c ? ` is-on` : ``),
    style: { ...t, ...p },
    "aria-hidden": `true`,
    children: [
      /*#__PURE__*/ o(`style`, { dangerouslySetInnerHTML: { __html: y } }),
      /*#__PURE__*/ o(`div`, { className: `tsl-slab_edge` }),
      /*#__PURE__*/ o(`div`, { className: `tsl-slab_r` }),
      /*#__PURE__*/ o(`div`, { className: `tsl-slab_b` }),
    ],
  });
}
var y;
function b() {
  return (b = e(() => {
    (t(),
      s(),
      c(),
      f(),
      m(),
      (y = `
@property --d{syntax:"<length>";inherits:true;initial-value:0px}
.tsl-slab{position:absolute;inset:0;pointer-events:none}
.tsl-slab_edge{position:absolute;inset:0;border:1px solid ${g.ink};opacity:0;transition:opacity .3s}
.tsl-slab_r,.tsl-slab_b{position:absolute;border:1px solid ${g.ink};box-sizing:border-box;opacity:0;transition:opacity .3s}
.tsl-slab_r{top:0;left:100%;width:calc(var(--d) + 1px);height:100%;background:var(--side-2);border-left:0;transform-origin:0 0;transform:skewY(45deg)}
.tsl-slab_b{left:0;top:100%;width:100%;height:calc(var(--d) + 1px);background:var(--side);border-top:0;transform-origin:0 0;transform:skewX(45deg)}
.tsl-slab.is-on .tsl-slab_edge,.tsl-slab.is-on .tsl-slab_r,.tsl-slab.is-on .tsl-slab_b{opacity:1}
@media (prefers-reduced-motion:reduce){.tsl-slab *{transition-duration:.01ms!important}}
`),
      (v.displayName = `Slab Hover`),
      u(v, {
        featured: {
          type: p.Boolean,
          title: `Featured`,
          defaultValue: !1,
          description: `Always raised, with blue sides.`,
        },
      }));
  }))();
}
export { b as n, v as t };
//# sourceMappingURL=SlabHover.C4JPvLJc.mjs.map
