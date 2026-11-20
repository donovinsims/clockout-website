import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { j as t, o as n, s as r, w as i } from "./react.Dxe_2v0O.mjs";
import { D as a, U as o, o as s } from "./framer.DYtsuU-a.mjs";
import { C as c, M as l } from "./toplevel-deps.D3eTI5LP.mjs";
function u({ kind: e, style: r }) {
  let i = e === `unit`,
    a = t(() => (i ? l(p, 30, 36, 14) : l(f[e] || [], 14, 60, 22)), [e]);
  return /*#__PURE__*/ n(`svg`, {
    viewBox: i ? `0 0 72 80` : `0 0 120 90`,
    "aria-hidden": `true`,
    style: { display: `block`, width: `100%`, height: `100%`, overflow: `visible`, ...r },
    dangerouslySetInnerHTML: { __html: a },
  });
}
var d, f, p;
function m() {
  return (m = e(() => {
    (r(),
      i(),
      o(),
      c(),
      (d = (e, t) => e.x + e.y - (t.x + t.y)),
      (f = {
        teams: [
          { x: 0, y: 2, w: 0.8, d: 0.8, h: 0.9 },
          { x: 1, y: 1, w: 0.8, d: 0.8, h: 1.6 },
          { x: 2, y: 0, w: 0.8, d: 0.8, h: 2.4, cls: `is-accent` },
        ],
        runs: [
          { x: 0, y: 0, z: 0, w: 2.6, d: 2.6, h: 0.3 },
          { x: 0, y: 0, z: 0.6, w: 2.6, d: 2.6, h: 0.3 },
          { x: 0, y: 0, z: 1.2, w: 2.6, d: 2.6, h: 0.3, cls: `is-accent` },
        ],
        connectors: [
          { x: 0, y: 0, w: 1.1, d: 1.1, h: 0.5 },
          { x: 1.4, y: 0, w: 1.1, d: 1.1, h: 0.5 },
          { x: 0, y: 1.4, w: 1.1, d: 1.1, h: 0.5 },
          { x: 1.4, y: 1.4, w: 1.1, d: 1.1, h: 1.1, cls: `is-accent` },
        ],
        cube: [{ x: 0.8, y: 0.8, w: 1.6, d: 1.6, h: 1.6, cls: `is-accent` }],
        stack: [
          { x: 0, y: 0, z: 0, w: 3, d: 3, h: 0.25, cls: `is-ghost` },
          { x: 0, y: 0, z: 0.8, w: 3, d: 3, h: 0.25, cls: `is-accent` },
          { x: 0, y: 0, z: 1.6, w: 3, d: 3, h: 0.25, cls: `is-ghost` },
        ],
        tower: [
          { x: 0, y: 0, w: 3, d: 3, h: 0.2, cls: `is-ghost` },
          { x: 0.9, y: 0.9, z: 0.2, w: 1.2, d: 1.2, h: 2.4, cls: `is-accent` },
        ],
        plinth: [
          { x: 0, y: 0, w: 3, d: 3, h: 0.5 },
          { x: 0.9, y: 0.9, z: 0.5, w: 1.2, d: 1.2, h: 1.2, cls: `is-accent` },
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
          .sort(d),
        regions: [...Array(9)]
          .map((e, t) => ({
            x: Math.floor(t / 3) * 0.9,
            y: (t % 3) * 0.9,
            w: 0.7,
            d: 0.7,
            h: t === 4 ? 1.2 : 0.2,
            cls: t === 4 ? `is-accent` : ``,
          }))
          .sort(d),
      }),
      (p = [{ x: 0, y: 0, z: 0, w: 1, d: 1, h: 1, cls: `is-accent` }]),
      (u.displayName = `Iso Icon`),
      a(u, {
        kind: {
          type: s.Enum,
          title: `Drawing`,
          options: [
            `teams`,
            `runs`,
            `connectors`,
            `regions`,
            `cube`,
            `stack`,
            `tower`,
            `plinth`,
            `pair`,
            `tiles`,
            `unit`,
          ],
          optionTitles: [
            `Teams`,
            `Runs`,
            `Connectors`,
            `Regions`,
            `Cube`,
            `Stack`,
            `Tower`,
            `Plinth`,
            `Pair`,
            `Tiles`,
            `Unit cube`,
          ],
          defaultValue: `teams`,
          description: `Unit cube is drawn in a 72 × 80 box: give it a square frame (72 × 72).`,
        },
      }));
  }))();
}
export { m as n, u as t };
//# sourceMappingURL=IsoIcon.BlJNUMNh.mjs.map
