import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  I as t,
  R as n,
  _ as r,
  b as i,
  o as a,
  s as o,
  w as s,
  y as c,
} from "./react.Dxe_2v0O.mjs";
import { D as l, U as u, o as d } from "./framer.DYtsuU-a.mjs";
import { A as f, C as p, D as m, w as h } from "./toplevel-deps.D3eTI5LP.mjs";
function g({ tone: e = `muted`, size: t = 10, style: o }) {
  let s = i(null),
    [l, u] = r(!1);
  return (
    c(() => {
      let e = null,
        t = 0,
        r = 0,
        i = () => u(!0),
        a = () => u(!1),
        o = () => {
          let n = s.current;
          if (
            ((e = n?.closest(`[data-tsl-card]`) || null),
            !e && r++ >= 10 && (e = n?.closest(`a`) || null),
            !e)
          )
            return r > 60 ? void 0 : (t = requestAnimationFrame(o));
          (e.addEventListener(`mouseenter`, i), e.addEventListener(`mouseleave`, a));
        },
        c = () => e && u(e.matches(`:hover`));
      return (
        n.addEventListener(`scroll`, c, { passive: !0 }),
        (t = requestAnimationFrame(o)),
        () => {
          (n.removeEventListener(`scroll`, c),
            cancelAnimationFrame(t),
            e?.removeEventListener(`mouseenter`, i),
            e?.removeEventListener(`mouseleave`, a));
        }
      );
    }, []),
    /*#__PURE__*/ a(`span`, {
      ref: s,
      style: {
        display: `inline-flex`,
        color: l ? h.accent : e === `ink` ? h.ink : h.muted,
        transition: `transform .35s ${m}, color .3s`,
        transform: l ? `translate(2px,-2px)` : `none`,
        ...o,
      },
      children: f(``, t || 10),
    })
  );
}
function _() {
  return (_ = e(() => {
    (t(),
      o(),
      s(),
      u(),
      p(),
      (g.displayName = `Card Arrow`),
      l(g, {
        tone: {
          type: d.Enum,
          title: `Tone`,
          options: [`muted`, `ink`],
          optionTitles: [`Muted`, `Ink`],
          displaySegmentedControl: !0,
          defaultValue: `muted`,
          description: `Colour at rest; it turns blue on hover.`,
        },
        size: {
          type: d.Number,
          title: `Size`,
          defaultValue: 10,
          min: 8,
          max: 24,
          step: 1,
          unit: `px`,
        },
      }));
  }))();
}
export { _ as n, g as t };
//# sourceMappingURL=CardArrow.Ma5bkaNG.mjs.map
