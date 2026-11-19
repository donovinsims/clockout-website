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
import { C as f, D as p, M as m, U as h, w as g } from "./toplevel-deps.D3eTI5LP.mjs";
function _(e) {
  let t = h(e),
    n = [],
    r = Math.floor(t() * 4 * 4);
  for (let e = 0; e < 4; e++)
    for (let i = 0; i < 4; i++) {
      let a = e * 4 + i,
        o = t() < 0.3 ? 0.12 : 0.3 + t() * 1.6;
      n.push({
        x: e + 0.1,
        y: i + 0.1,
        w: 0.8,
        d: 0.8,
        h: a === r ? 2.2 : o,
        cls: a === r ? `is-accent` : ``,
        o: e + i,
      });
    }
  return (n.sort((e, t) => e.o - t.o), m(n, 26, 120, 82));
}
function v({
  seed: e,
  background: t = !0,
  ratio: o = `1:1`,
  scale: s = 82,
  maxSize: l = 0,
  lift: u = 8,
  style: d,
}) {
  let f = i(null),
    [m, h] = r(!1);
  c(() => {
    if (!u) return h(!1);
    let e = null,
      t = 0,
      r = () => h(!0),
      i = () => h(!1),
      a = () => {
        if (((e = f.current?.closest(`[data-tsl-card]`) || null), !e))
          return (t = requestAnimationFrame(a));
        (e.addEventListener(`mouseenter`, r), e.addEventListener(`mouseleave`, i));
      },
      o = () => e && h(e.matches(`:hover`));
    return (
      n.addEventListener(`scroll`, o, { passive: !0 }),
      (t = requestAnimationFrame(a)),
      () => {
        (n.removeEventListener(`scroll`, o),
          cancelAnimationFrame(t),
          e?.removeEventListener(`mouseenter`, r),
          e?.removeEventListener(`mouseleave`, i));
      }
    );
  }, [u]);
  let g = o === `fill`;
  return /*#__PURE__*/ a(`div`, {
    ref: f,
    style: {
      ...(t ? y : null),
      display: `grid`,
      placeItems: `center`,
      overflow: `hidden`,
      ...d,
      width: `100%`,
      height: g ? `100%` : `auto`,
      aspectRatio: g ? void 0 : b[o] || `1 / 1`,
    },
    children: /*#__PURE__*/ a(`svg`, {
      viewBox: `0 0 240 240`,
      "aria-hidden": `true`,
      style: {
        width: `${s}%`,
        height: `auto`,
        aspectRatio: `1 / 1`,
        maxWidth: l > 0 ? l : void 0,
        display: `block`,
        transition: `transform .6s ${p}`,
        transform: m && u ? `translateY(${-u}px)` : `none`,
      },
      dangerouslySetInnerHTML: { __html: _(e) },
    }),
  });
}
var y, b;
function x() {
  return (x = e(() => {
    (t(),
      o(),
      s(),
      u(),
      f(),
      (y = {
        backgroundColor: g.paper2,
        backgroundImage: `repeating-linear-gradient(30deg,transparent 0 23px,${g.line} 23px 24px),repeating-linear-gradient(150deg,transparent 0 23px,${g.line} 23px 24px)`,
      }),
      (b = { "1:1": `1 / 1`, "16:10": `16 / 10`, "21:9": `21 / 9`, "4:3": `4 / 3` }),
      (v.displayName = `City Art`),
      l(v, {
        seed: {
          type: d.Number,
          title: `Seed`,
          defaultValue: 11,
          min: 1,
          max: 999,
          step: 1,
          displayStepper: !0,
          description: `Any number draws a different city.`,
        },
        background: {
          type: d.Boolean,
          title: `Background`,
          defaultValue: !0,
          description: `Grey isometric grid behind the city. Off = transparent.`,
        },
        ratio: {
          type: d.Enum,
          title: `Ratio`,
          options: [`1:1`, `16:10`, `21:9`, `4:3`, `fill`],
          optionTitles: [`1:1`, `16:10`, `21:9`, `4:3`, `Fill`],
          defaultValue: `1:1`,
          description: `Shape of the box. Fill follows the frame's height (give the frame a fixed or min height).`,
        },
        scale: {
          type: d.Number,
          title: `Scale`,
          defaultValue: 82,
          min: 10,
          max: 100,
          step: 1,
          unit: `%`,
          description: `City width as a share of the box width.`,
        },
        maxSize: {
          type: d.Number,
          title: `Max size`,
          defaultValue: 0,
          min: 0,
          max: 800,
          step: 1,
          unit: `px`,
          description: `Largest city width (0 = no limit).`,
        },
        lift: {
          type: d.Number,
          title: `Lift`,
          defaultValue: 8,
          min: 0,
          max: 24,
          step: 1,
          unit: `px`,
          description: `How far the city rises when its card is hovered (0 = static).`,
        },
      }));
  }))();
}
export { x as n, v as t };
//# sourceMappingURL=CityArt.BygugYbj.mjs.map
