import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import { S as t, U as n, z as r } from "./framer.DYtsuU-a.mjs";
import { i, t as a } from "./J5l2RhWJj.CPTjDpP0.mjs";
function o(e, t) {
  return {
    description: `Clockout is an AI implementation and business optimization service for owner-led businesses around Rockford and the Stateline. Start with a free look at your business.`,
    favicon: `https://framerusercontent.com/assets/NSKdT1WbExu8LF6yFR3tuLMg.png`,
    robots: `max-image-preview:large`,
    socialImage: `https://framerusercontent.com/assets/qrYMAUfbeyEUlR7v21JXpxRtAMc.png`,
    title: `Clockout — Find the bottleneck. Fix the process. Automate the rest.`,
  };
}
function s() {
  return (s = e(() => {}))();
}
function c(e, t) {
  let n = e?.G1HJN6g_c;
  return {
    breakpoints: [
      { hash: `20up84`, mediaQuery: `(min-width: 1280px)` },
      { hash: `1ecaoz3`, mediaQuery: `(min-width: 810px) and (max-width: 1279.98px)` },
      { hash: `16a3exb`, mediaQuery: `(max-width: 809.98px)` },
    ],
    description: o(e, t).description,
    elements: {
      gN519FHd6: `more`,
      LKB63vM7n: `newsletter`,
      OTEhE2i5B: `top`,
      U57nupNqe: `article`,
    },
    framerSearch: { index: !0 },
    robots: `max-image-preview:large`,
    serializationId: `framer-7T6ae`,
    title: `${n === void 0 ? `{{G1HJN6g_c}}` : d(n)} — Clockout`,
    viewport: `width=device-width`,
  };
}
async function l(e, n) {
  let i = new t(),
    o = {
      from: { alias: `BKKnr2pbk`, data: a, type: `Collection` },
      select: [{ collection: `BKKnr2pbk`, name: `G1HJN6g_c`, type: `Identifier` }],
      where: r(e, `BKKnr2pbk`),
    },
    s = await i.query(o, n);
  if (s.length === 0) throw Error(`No data matches pathVariables`);
  let l = s[0];
  return c(l, n);
}
async function u(e, n) {
  let r = new t(),
    i = {
      from: { alias: `BKKnr2pbk`, data: a, type: `Collection` },
      select: [{ collection: `BKKnr2pbk`, name: `G1HJN6g_c`, type: `Identifier` }],
    };
  for (let t of e) i.select.push({ collection: `BKKnr2pbk`, name: t, type: `Identifier` });
  return (await r.query(i, n)).map((t) => ({
    metadata: c(t, n),
    pathVariables: Object.fromEntries(e.map((e) => [e, t[e]])),
  }));
}
var d, f, p;
function m() {
  return (m = e(() => {
    (n(),
      i(),
      s(),
      (d = (e) => (typeof e == `string` ? e : String(e))),
      (f = 1),
      (p = {
        exports: {
          fetchMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          metadataVersion: { type: `variable`, annotations: { framerContractVersion: `1` } },
          fetchAllMetadata: {
            type: `function`,
            isAsync: !0,
            annotations: { framerContractVersion: `1` },
          },
          default: { type: `function`, annotations: { framerContractVersion: `1` } },
          __FramerMetadata__: { type: `variable` },
        },
      }));
  }))();
}
export { c as a, m as i, u as n, f as o, l as r, p as t };
//# sourceMappingURL=BKKnr2pbk.D2DuemnB.mjs.map
