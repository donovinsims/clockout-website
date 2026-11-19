import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { _ as t, b as n, l as r, s as i, w as a, y as o } from "./react.Dxe_2v0O.mjs";
import { D as s, Tt as c, U as l, o as u } from "./framer.DYtsuU-a.mjs";
import {
  C as d,
  E as f,
  G as p,
  K as m,
  L as h,
  O as g,
  P as _,
  W as v,
  w as y,
} from "./toplevel-deps.D3eTI5LP.mjs";
function b({
  text: e,
  to: i,
  decimals: a,
  prefix: s,
  suffix: l,
  comma: u,
  size: d,
  surface: b,
  style: S,
}) {
  let C = n(null);
  p(C);
  let w = m(),
    T = c.current() === c.canvas,
    E = !!i && !w && !T,
    D = v(C, 0.9, E),
    O = (e) => s + (u ? Math.round(e).toLocaleString(`en-US`) : e.toFixed(a)) + l,
    [k, A] = t(null);
  (o(() => {
    if (!E) return A(null);
    A(O(0));
  }, [E, i, a, s, l, u]),
    o(() => {
      if (!D || !E) return;
      let e = 0,
        t = 0,
        n = (r) => {
          t ||= r;
          let a = Math.min(1, (r - t) / 1600);
          (A(O(i * _.expoOut(a))), a < 1 && (e = requestAnimationFrame(n)));
        };
      return ((e = requestAnimationFrame(n)), () => cancelAnimationFrame(e));
    }, [D, E]));
  let j = i ? (k ?? O(i)) : e || O(0);
  return /*#__PURE__*/ r(`span`, {
    ref: C,
    style: {
      fontFamily: g.display,
      fontWeight: 360,
      fontVariationSettings: f,
      lineHeight: `110%`,
      fontVariantNumeric: `tabular-nums`,
      display: `inline-block`,
      minWidth: i ? `${O(i).length}ch` : void 0,
      whiteSpace: `nowrap`,
      color: b === `night` ? y.nightText : y.ink,
      ...(x[d === `big` ? `xl` : d] || x.stat),
      ...S,
    },
    children: [h(), j],
  });
}
var x;
function S() {
  return (S = e(() => {
    (i(),
      a(),
      l(),
      d(),
      (x = {
        stat: { fontSize: `clamp(2.25rem,4cqw,3.5rem)`, letterSpacing: `-.02em` },
        result: { fontSize: `clamp(2rem,3.4cqw,2.75rem)`, letterSpacing: `-.02em` },
        price: { fontSize: `3.5rem`, letterSpacing: `-.02em` },
        cell: { fontSize: `clamp(2.5rem,4.2cqw,3.5rem)`, letterSpacing: `-.02em` },
        xl: { fontSize: `clamp(2.5rem,4cqw,3.5rem)`, letterSpacing: `-.02em`, lineHeight: `110%` },
      }),
      (b.displayName = `Counter`),
      s(b, {
        text: {
          type: u.String,
          title: `Text`,
          defaultValue: `6 → 2`,
          description: `Shown when Count to is 0.`,
          hidden: (e) => !!e.to,
        },
        to: { type: u.Number, title: `Count to`, defaultValue: 0, min: 0, step: 0.01 },
        decimals: {
          type: u.Number,
          title: `Decimals`,
          defaultValue: 0,
          min: 0,
          max: 3,
          step: 1,
          displayStepper: !0,
          hidden: (e) => !e.to,
        },
        prefix: { type: u.String, title: `Prefix`, defaultValue: ``, hidden: (e) => !e.to },
        suffix: { type: u.String, title: `Suffix`, defaultValue: ``, hidden: (e) => !e.to },
        comma: { type: u.Boolean, title: `Thousands`, defaultValue: !1, hidden: (e) => !e.to },
        size: {
          type: u.Enum,
          title: `Size`,
          options: [`stat`, `result`, `price`, `cell`, `xl`],
          optionTitles: [`Stat`, `Result`, `Price`, `Cell`, `XL`],
          defaultValue: `stat`,
          description: `XL: the big number rows (About).`,
        },
        surface: {
          type: u.Enum,
          title: `On`,
          options: [`light`, `night`],
          optionTitles: [`Light`, `Night`],
          displaySegmentedControl: !0,
          defaultValue: `light`,
        },
      }));
  }))();
}
export { S as n, b as t };
//# sourceMappingURL=Counter.BbI8zMzE.mjs.map
