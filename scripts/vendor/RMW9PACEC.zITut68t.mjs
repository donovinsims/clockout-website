import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  I as t,
  R as n,
  b as r,
  l as i,
  o as a,
  s as o,
  w as s,
  y as c,
} from "./react.Dxe_2v0O.mjs";
import { A as l, D as u, Tt as d, U as f, o as p } from "./framer.DYtsuU-a.mjs";
import {
  C as m,
  F as h,
  K as g,
  L as _,
  N as v,
  O as y,
  T as b,
  k as x,
  w as S,
} from "./toplevel-deps.D3eTI5LP.mjs";
function C(e) {
  let { tags: t, accentLayer: o, layout: s, style: l } = e,
    u = r(null),
    f = r(null),
    p = r([]),
    m = g(),
    y = d.current() === d.canvas,
    x = m || y;
  return (
    c(() => {
      let e = f.current;
      if (!e) return;
      let t = e.getContext(`2d`),
        r = o,
        i = [];
      for (let e = 0; e < 4; e++)
        for (let t = 0; t < 4; t++)
          for (let n = 0; n < 4; n++) i.push({ i: t, j: n, k: e, delay: 0 });
      [...i]
        .sort((e, t) => e.k * 100 + e.i + e.j - (t.k * 100 + t.i + t.j))
        .forEach((e, t) => (e.delay = 0.2 + t * 0.028));
      let a = [...i].sort((e, t) => e.i + e.j + e.k - (t.i + t.j + t.k)),
        c = 0,
        l = 0,
        d = 1,
        m = 0,
        g = 0,
        _ = null,
        y = !1,
        C = 0,
        w = 0,
        T = x ? 0.35 : 0,
        E = (e, t, n) => [m + (e - t) * d * b, g + (e + t) * d * 0.5 - n * d],
        D = (e, n) => {
          (t.beginPath(),
            e.forEach((e, n) => (n ? t.lineTo(e[0], e[1]) : t.moveTo(e[0], e[1]))),
            t.closePath(),
            (t.fillStyle = n),
            t.fill(),
            t.stroke());
        },
        O = () => {
          let r = Math.min(n.devicePixelRatio || 1, 2);
          if (((c = e.clientWidth), (l = e.clientHeight), !c || !l)) return;
          ((e.width = c * r), (e.height = l * r), t.setTransform(r, 0, 0, r, 0, 0));
          let i = s === `centered`;
          d = Math.min((c * (i ? 0.8 : 0.34)) / 9.4, (l * 0.8) / 12.8);
          let a = i ? 0 : 56;
          ((m = c * (i ? 0.5 : 0.72)), (g = (l - a) * 0.5 + 2.7 * d));
        },
        k = (e) => {
          w ||= e;
          let n = (e - w) / 1e3,
            i = x ? 0.35 : 0.1 + 0.07 * Math.sin(n * 0.9);
          if (_ && !x) {
            let e = E(0, 0, 2.6),
              t = Math.hypot(_[0] - e[0], _[1] - e[1]) / (d * 7);
            i = Math.max(i, 1 - v(t, 0, 1) ** 1.4);
          }
          T += (i - T) * (x ? 1 : 0.07);
          let o = 1 + 0.42 * T,
            s = 1 + 1.15 * T,
            u = 3 / 2;
          (t.clearRect(0, 0, c, l),
            (t.lineWidth = 0.9),
            (t.strokeStyle = S.ink),
            (t.lineJoin = `round`));
          let f = u * o + 0.5 + 0.35;
          (t.save(),
            (t.globalAlpha = 0.55),
            t.setLineDash([3, 4]),
            D([E(-f, -f, 0), E(f, -f, 0), E(f, f, 0), E(-f, f, 0)], `rgba(0,0,0,0)`),
            t.restore(),
            (t.lineWidth = 0.9),
            (t.strokeStyle = S.ink));
          for (let e of a) {
            let t = x ? 1 : h(v((n - e.delay) / 0.55, 0, 1));
            if (t <= 0) continue;
            let i = (e.i - u) * o - 0.5,
              a = (e.j - u) * o - 0.5,
              c = e.k * s + (1 - t) * 7,
              l = e.k === r,
              d = [E(i, a, c + 1), E(i + 1, a, c + 1), E(i + 1, a + 1, c + 1), E(i, a + 1, c + 1)],
              f = [E(i, a + 1, c + 1), E(i + 1, a + 1, c + 1), E(i + 1, a + 1, c), E(i, a + 1, c)],
              p = [E(i + 1, a, c + 1), E(i + 1, a + 1, c + 1), E(i + 1, a + 1, c), E(i + 1, a, c)];
            (D(f, l ? S.accent : S.faceL),
              D(p, l ? S.accentSide : S.faceR),
              D(d, l ? S.accentTop : S.faceTop));
          }
          let m = u * o + 0.5,
            g = -1.5 * o - 0.5,
            y = x ? 1 : v((T - 0.3) / 0.3, 0, 1);
          p.current.forEach((e, t) => {
            if (!e) return;
            let [n, r] = E(m, g, t * s + 0.5);
            ((e.style.opacity = y.toFixed(3)),
              (e.style.transform = `translate(${(n + 28).toFixed(1)}px, ${(r - e.offsetHeight / 2).toFixed(1)}px)`));
          });
        },
        A = (e) => {
          y && (k(e), x || (C = requestAnimationFrame(A)));
        },
        j = new IntersectionObserver((e) => {
          ((y = e[0].isIntersecting),
            cancelAnimationFrame(C),
            y && (O(), (C = requestAnimationFrame(A))));
        });
      j.observe(e);
      let M = new ResizeObserver(() => {
        (O(), x && k(performance.now()));
      });
      M.observe(e);
      let N = u.current?.parentElement?.parentElement || u.current,
        P = (t) => {
          let n = e.getBoundingClientRect();
          _ = [t.clientX - n.left, t.clientY - n.top];
        },
        F = () => (_ = null);
      return (
        N?.addEventListener(`pointermove`, P),
        N?.addEventListener(`pointerleave`, F),
        O(),
        x && requestAnimationFrame((e) => k(e)),
        () => {
          (j.disconnect(),
            M.disconnect(),
            cancelAnimationFrame(C),
            N?.removeEventListener(`pointermove`, P),
            N?.removeEventListener(`pointerleave`, F));
        }
      );
    }, [x, o, s, t.length]),
    /*#__PURE__*/ i(`div`, {
      ref: u,
      className: `tsl-hm`,
      style: l,
      "aria-hidden": `true`,
      children: [
        _(),
        /*#__PURE__*/ a(`style`, { dangerouslySetInnerHTML: { __html: w } }),
        /*#__PURE__*/ a(`canvas`, { ref: f }),
        /*#__PURE__*/ a(`div`, {
          style: { position: `absolute`, inset: 0, pointerEvents: `none` },
          children: t.map((e, t) => {
            let [n, ...r] = e.split(` `);
            return /*#__PURE__*/ i(
              `div`,
              {
                ref: (e) => {
                  p.current[t] = e;
                },
                className: `tsl-hm_tag` + (t === o ? ` is-accent` : ``),
                children: [/*#__PURE__*/ a(`b`, { children: n }), ` `, r.join(` `)],
              },
              t
            );
          }),
        }),
      ],
    })
  );
}
var w;
function T() {
  return (T = e(() => {
    (t(),
      o(),
      s(),
      f(),
      m(),
      (w = `
.tsl-hm{position:relative;width:100%;height:100%;container-type:inline-size}
.tsl-hm canvas{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;display:block}
.tsl-hm_tag{position:absolute;left:0;top:0;display:flex;gap:.5rem;align-items:center;padding:.3125rem .5rem;background:${S.paper};border:1px solid ${S.line2};color:${S.ink2};white-space:nowrap;opacity:0;will-change:transform,opacity;
  font-family:${y.mono};font-size:.6875rem;line-height:140%;letter-spacing:.04em;text-transform:uppercase;font-variation-settings:${x}}
.tsl-hm_tag::before{content:"";position:absolute;right:100%;top:50%;width:1.5rem;height:1px;background:${S.line2}}
.tsl-hm_tag b{font-weight:500;color:${S.muted}}
.tsl-hm_tag.is-accent{border-color:${S.accent};color:${S.accent}}
.tsl-hm_tag.is-accent b{color:${S.accent}}
.tsl-hm_tag.is-accent::before{background:${S.accent}}
@container (max-width:767px){.tsl-hm_tag{display:none}}
`),
      (C.displayName = `Hero Monolith`),
      u(C, {
        tags: {
          type: p.Array,
          title: `Layer tags`,
          control: { type: p.String },
          defaultValue: [`01 Sources`, `02 Logic`, `03 Agents`, `04 Surfaces`],
          maxCount: 4,
          description: `Bottom layer first. The first word is shown as the number.`,
        },
        accentLayer: {
          type: p.Number,
          title: `Blue layer`,
          defaultValue: 2,
          min: 0,
          max: 3,
          step: 1,
          displayStepper: !0,
          description: `0 = bottom layer.`,
        },
        layout: {
          type: p.Enum,
          title: `Layout`,
          options: [`beside`, `centered`],
          optionTitles: [`Beside text`, `Centered`],
          displaySegmentedControl: !0,
          defaultValue: `beside`,
          description: `Beside text: the drawing sits right of the hero copy (desktop). Centered: under the copy (tablet, phone).`,
        },
      }));
  }))();
}
var E, D, O;
function k() {
  return (k = e(() => {
    (f(),
      l.loadFonts([
        `GF;Inter Tight-500`,
        `GF;Inter Tight-700`,
        `GF;Inter Tight-700italic`,
        `GF;Inter Tight-500italic`,
      ]),
      (E = [
        {
          explicitInter: !0,
          fonts: [
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mjPQ-qWSRToK8EPg.woff2`,
              weight: `500`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `normal`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGSnv5HMAFg6IuGlBNMjxJEL2VmU3NS7Z2mj6AiqWSRToK8EPg.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0ylGC5SgqoUPvi5.woff2`,
              weight: `700`,
            },
            {
              cssFamilyName: `Inter Tight`,
              openType: !0,
              source: `google`,
              style: `italic`,
              uiFamilyName: `Inter Tight`,
              url: `../../assets/fonts/NGShv5HMAFg6IuGlBNMjxLsC66ZMtb8hyW62x0xwHy5SgqoUPvi5.woff2`,
              weight: `500`,
            },
          ],
        },
      ]),
      (D = [
        `.framer-oMgmB .framer-styles-preset-u2y9kn:not(.rich-text-wrapper), .framer-oMgmB .framer-styles-preset-u2y9kn.rich-text-wrapper h3 { --framer-font-family: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-family-italic: "Inter Tight", "Inter Tight Placeholder", sans-serif; --framer-font-open-type-features: 'blwf' on, 'cv03' on, 'cv04' on, 'cv09' on, 'cv11' on; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 500; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 500; --framer-letter-spacing: 0em; --framer-line-height: 1.55em; --framer-paragraph-spacing: 0px; --framer-text-alignment: start; --framer-text-color: var(--token-f784d58d-4f12-48aa-9252-b9eff6b65cdc, #0b0b0d); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; --framer-text-wrap: pretty; }`,
      ]),
      (O = `framer-oMgmB`));
  }))();
}
export { C as a, k as i, D as n, T as o, E as r, O as t };
//# sourceMappingURL=RMW9PACEC.zITut68t.mjs.map
