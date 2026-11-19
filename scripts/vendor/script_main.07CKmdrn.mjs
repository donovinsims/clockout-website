import { t as e } from "./rolldown-runtime.Bi-D_2cA.mjs";
import {
  E as t,
  I as n,
  L as r,
  N as i,
  O as a,
  P as o,
  R as s,
  S as c,
  _ as l,
  a as u,
  b as d,
  d as f,
  g as p,
  h as m,
  i as h,
  n as g,
  r as _,
  t as v,
  w as y,
  y as ee,
} from "./react.Dxe_2v0O.mjs";
import {
  Ct as b,
  H as x,
  K as S,
  Q as C,
  U as w,
  V as T,
  W as E,
  Y as D,
  Z as O,
  _t as k,
  ct as te,
  h as ne,
  it as re,
  nt as ie,
  p as ae,
  pt as A,
  q as j,
  s as M,
  tt as N,
  v as P,
  wt as F,
  y as I,
} from "./framer.DYtsuU-a.mjs";
import { n as L, t as R } from "./toplevel-deps.D3eTI5LP.mjs";
function z({ webPageId: e, children: t, style: n, ...r }) {
  let i = {}[e] ?? {};
  switch (e) {
    case `augiA20Il`:
    case `DePNhOh3o`:
    case `AUuHNP92i`:
    case `miivapMw5`:
    case `OovQgLAR0`:
    case `qEy5QSu8Z`:
    case `ye4th_L07`:
    case `ibUmyF_SX`:
    case `BKKnr2pbk`:
      return f(R, { ...i, key: `Main`, style: n }, t(!0));
    default:
      return t(!1);
  }
}
function B(e) {
  switch (e) {
    case `augiA20Il`:
    case `DePNhOh3o`:
    case `AUuHNP92i`:
    case `miivapMw5`:
    case `OovQgLAR0`:
    case `qEy5QSu8Z`:
    case `ye4th_L07`:
    case `ibUmyF_SX`:
    case `BKKnr2pbk`:
      return [
        { hash: `ppp9hh`, mediaQuery: `(min-width: 1280px)` },
        { hash: `nmunra`, mediaQuery: `(min-width: 810px) and (max-width: 1279.98px)` },
        { hash: `1qsclf8`, mediaQuery: `(max-width: 809.98px)` },
      ];
    default:
      return;
  }
}
function V({ routeId: e, pathVariables: t, localeId: n }) {
  return (
    (Q ??= C({
      routes: G,
      routeId: e,
      pathVariables: t,
      localeId: n,
      locales: K,
      collectionUtils: q,
    })),
    Q
  );
}
async function H({
  routeId: e,
  pathVariables: n,
  canonicalPathVariables: r,
  localeId: i,
  collectionItemId: u,
  contentLocaleId: p,
  shouldResolveInitialRouteContentState: m = !1,
}) {
  (ie({
    checkServerSideRouter: !0,
    disableCustomCode: !1,
    disableHoverOnMobile: !1,
    editorBarDisableFrameAncestorsSecurity: !1,
    motionDivToDiv: !1,
    scrollRestoration: !0,
    synchronousNavigationOnDesktop: !1,
    yieldOnTap: !1,
  }),
    N(Y));
  let g = !X && G[e].abTestingParentId ? { ...G } : G;
  g !== G && D(g, e);
  let _ = G[e].page.preload(),
    v = G[e];
  if (m && u === void 0 && v.collectionId) {
    let t = await V({ routeId: e, pathVariables: n, localeId: i });
    ((p ??= t.contentLocaleId), (r ??= t.canonicalPathVariables));
  }
  let y = f(I, {
      isWebsite: !0,
      environment: `site`,
      routeId: e,
      pathVariables: n,
      canonicalPathVariables: r,
      routes: g,
      collectionUtils: q,
      serverDatabaseClient: J,
      framerSiteId: Y,
      notFoundPage: E(() => import("./brv1WQ3AgqYgL3cHt_kTN282dxSdVTxSOp0A_GhdLHA.D6ufnE2s.mjs")),
      isReducedMotion: !0,
      localeId: i,
      locales: K,
      preserveQueryParams: void 0,
      siteCanonicalURL: `https://tender-let-495466.framer.app`,
      EditorBar:
        s === void 0
          ? void 0
          : (() => {
              if (Z) console.log(`[Framer On-Page Editing] Unavailable because navigator is bot`);
              else
                return E(async () => {
                  s.__framer_editorBarDependencies = {
                    __version: 3,
                    framer: { useCurrentRoute: te, useLocaleInfo: A, useRouter: k },
                    react: {
                      createElement: f,
                      Fragment: o,
                      memo: c,
                      useCallback: a,
                      useEffect: ee,
                      useRef: d,
                      useState: l,
                      useLayoutEffect: t,
                    },
                    "react-dom": { createPortal: h },
                  };
                  let { createEditorBar: e } = await import(
                    `data:text/javascript,export%20const%20createEditorBar=()=>()=>null`
                  );
                  return { default: e() };
                });
            })(),
      adaptLayoutToTextDirection: !0,
      LayoutTemplate: z,
      loadSnippetsModule: new ne(
        () => import("./bBI_5XcixDgNb-aTJPDJKmGEGo9TU06RvDA_QRxOHE0.C093EDhI.mjs")
      ),
      initialCollectionItemId: u,
      initialContentLocaleIdOverride: p,
    }),
    b = f(ae, { children: y }),
    x = f(P, { children: b, value: { routes: {} } });
  return (await _, x);
}
function U() {
  X && s.__framer_events.push(arguments);
}
async function W(e, t) {
  function n(e, t, n = !0) {
    if (e.caught || s.__framer_hadFatalError) return;
    let r = t?.componentStack;
    if (n) {
      if (
        (console.warn(
          `Caught a recoverable error. The site is still functional, but might have some UI flickering or degraded page load performance. If you are the author of this website, update external components and check recently added custom code or code overrides to fix the following server/client mismatches:
`,
          e,
          r
        ),
        Math.random() > 0.01)
      )
        return;
    } else
      console.error(
        `Caught a fatal error. Please report the following to the Framer team via https://www.framer.com/contact/:
`,
        e,
        r
      );
    U(n ? `published_site_load_recoverable_error` : `published_site_load_error`, {
      message: String(e),
      componentStack: r,
      stack: r ? void 0 : e instanceof Error && typeof e.stack == `string` ? e.stack : null,
    });
  }
  try {
    let r, a, o, c, l, u, d;
    if (e)
      ((d = JSON.parse(t.dataset.framerHydrateV2)),
        (r = d.routeId),
        (a = d.localeId),
        (o = d.contentLocaleId),
        (c = d.pathVariables),
        (l = d.canonicalPathVariables),
        (u = d.breakpoints),
        (r = D(G, r)));
    else {
      D(G, void 0);
      let e = performance
        .getEntriesByType(`navigation`)[0]
        ?.serverTiming?.find((e) => e.name === `route`)?.description;
      if (e) {
        let t = new URLSearchParams(e);
        ((r = t.get(`id`)), (a = t.get(`locale`)));
        for (let [e, n] of t.entries()) e.startsWith(`var.`) && ((c ??= {}), (c[e.slice(4)] = n));
      }
      if (!r || !a) {
        let e = T(G, decodeURIComponent(location.pathname), !0, K);
        ((r = e.routeId), (a = e.localeId), (c = e.pathVariables));
      }
    }
    let f = H({
      routeId: r,
      localeId: a,
      contentLocaleId: o,
      pathVariables: c,
      canonicalPathVariables: l,
      collectionItemId: e ? d?.collectionItemId : void 0,
      shouldResolveInitialRouteContentState: !e,
    });
    s !== void 0 &&
      (async () => {
        let e = G[r],
          t = K.find(({ id: e }) => (a ? e === a : e === "default")).code,
          n;
        n =
          d?.collectionItemId === void 0
            ? e?.collectionId
              ? await (
                  await V({ routeId: r, pathVariables: c, localeId: a })
                ).collectionItemId
              : null
            : d.collectionItemId;
        let i = Intl.DateTimeFormat().resolvedOptions(),
          o = i.timeZone,
          l = i.locale;
        (await new Promise((e) => {
          document.prerendering
            ? document.addEventListener(`prerenderingchange`, e, { once: !0 })
            : e();
        }),
          s.__framer_events.push([
            `published_site_pageview`,
            {
              framerSiteId: Y,
              version: 2,
              routePath: e?.path || `/`,
              collectionItemId: n,
              framerLocale: t || null,
              webPageId: e?.abTestingVariantId ?? r,
              abTestId: e?.abTestId,
              referrer: document.referrer || null,
              url: s.location.href,
              hostname: s.location.hostname || null,
              pathname: s.location.pathname || null,
              hash: s.location.hash || null,
              search: s.location.search || null,
              timezone: o,
              locale: l,
            },
            `eager`,
          ]),
          await F({
            priority: `background`,
            ensureContinueBeforeUnload: !0,
            continueAfter: `paint`,
          }),
          document.dispatchEvent(
            new CustomEvent(`framer:pageview`, { detail: { framerLocale: t || null } })
          ));
      })();
    let p = await f;
    e
      ? (b(`framer-rewrite-breakpoints`, () => {
          (O(u), s.__framer_onRewriteBreakpoints?.(u));
        }),
        (Z ? (e) => e() : i)(() => {
          (j(), re(), v(t, p, { onRecoverableError: n }));
        }))
      : (await S(), _(t, { onRecoverableError: n }).render(p));
  } catch (e) {
    throw (n(e, void 0, !1), e);
  }
}
var G, K, q, J, Y, X, Z, Q;
function $() {
  return ($ = e(() => {
    if (
      (n(),
      w(),
      y(),
      u(),
      g(),
      L(),
      (G = {
        augiA20Il: {
          elements: {
            d12ofaZna: `top`,
            G8sUDjI4Z: `pricing`,
            jLvdiu2gx: `cta`,
            qSvDV9603: `stack`,
          },
          page: E(() => import("./Md17ujBudmL0GnTj6X7OnzAWC_-I28uPhspuipWt4a0.CrbKP3hy.mjs")),
          path: `/`,
        },
        DePNhOh3o: {
          elements: {
            GS0EqwRwJ: `cta`,
            HowMvxVfR: `top`,
            JP9BvdSac: `layers`,
            m3j3qv9P3: `faq`,
            pLKFK_PbC: `security`,
            pYEtCo_s3: `how`,
            q0sCkJz3v: `agents`,
            zKKWDWF3o: `traces`,
          },
          page: E(() => import("./XFYgY4xmmuFPNCAB3wHLPfUfVA2OrqQkxXFSaumFDVg.5sicl2RA.mjs")),
          path: `/services`,
        },
        AUuHNP92i: {
          elements: {
            eds2ZLtDo: `compare`,
            NM9xtrJOT: `usage`,
            OX93EzpNU: `top`,
            RsA67XWdg: `faq`,
            tC5JB8IhC: `plans`,
            UNv56kied: `cta`,
          },
          page: E(() => import("./ROoDtU6fxLLa6j_H8Xohn_tZdkc10rKzcs00c3Dm1Jw.B5k1E_vD.mjs")),
          path: `/how-it-works`,
        },
        miivapMw5: {
          elements: {
            cJ9A9lSe2: `top`,
            dzPJL3rgv: `offices`,
            E_fqEsePi: `team`,
            QymNnJS8i: `cta`,
            TRzXAW6ke: `values`,
            UJ5b3jvui: `timeline`,
          },
          page: E(() => import("./fRnvru4beuHsFDceQh81SljoXhLxQ7FcGEXYkJNaJAg.BSije_aS.mjs")),
          path: `/about`,
        },
        OovQgLAR0: {
          elements: {
            I7q1vm94Q: `posts`,
            IaSInBgco: `top`,
            MyPiYscbd: `newsletter`,
            y9vPA7go9: `featured`,
          },
          page: E(() => import("./oa2qzucOssZ4kedXpQa74XdL6i73xOmCDe2zmpW5TkY.s00pyIaI.mjs")),
          path: `/blog`,
        },
        qEy5QSu8Z: {
          elements: { K6rC1BGPD: `top`, uHJu1hz6l: `write`, XfLjAbp6W: `faq` },
          page: E(() => import("./EubK5dmy-xD5ORwh-G6WzZ54e59X-_s4mQ-IRut0ZOI.DFplOQEn.mjs")),
          path: `/contact`,
        },
        ibUmyF_SX: {
          elements: { yCSAf00Ve: `top` },
          page: E(() => import("./brv1WQ3AgqYgL3cHt_kTN282dxSdVTxSOp0A_GhdLHA.D6ufnE2s.mjs")),
          path: `/404`,
        },
        BKKnr2pbk: {
          collectionId: `J5l2RhWJj`,
          elements: {
            gN519FHd6: `more`,
            LKB63vM7n: `newsletter`,
            OTEhE2i5B: `top`,
            U57nupNqe: `article`,
          },
          page: E(() => import("./4OdOu7-Lk1ZkhoM4oF0WT44jATONanL0qbVwH2LIqRs.Dhxrhgt6.mjs")),
          path: `/blog/:AJk3paAHO`,
        },
      }),
      (K = [{ code: `en`, id: `default`, name: `English`, slug: ``, textDirection: `ltr` }]),
      (q = {
        J5l2RhWJj: async () =>
          (await import("./QN6wXYaKdCKFcTMp-vFhO0KWBZ35Rwm12-44dH8rlcc.BzIQMzYo.mjs"))?.utils,
        xgTjoPRTV: async () =>
          (await import("./xgTjoPRTV.DjB4MjVO.mjs").then((e) => (e.n(), e.r)))?.utils,
      }),
      (J = void 0),
      (Y = `8bf8bed70b3f75cb88f93048e118ccfd78781b6480532028d21729436c950ec5`),
      (X = typeof document < `u`),
      (Z = X && /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(r.userAgent)),
      X)
    ) {
      ((s.__framer_importFromPackage = (e, t) => () =>
        f(M, { error: `Package component not supported: "` + t + `" in "` + e + `"` })),
        (s.__framer_events = s.__framer_events || []),
        x());
      let e = document.getElementById(`main`);
      `framerHydrateV2` in e.dataset ? W(!0, e) : W(!1, e);
    }
  }))();
}
$();
export { B as getLayoutTemplateBreakpoints, H as getPageRoot };
//# sourceMappingURL=script_main.07CKmdrn.mjs.map
