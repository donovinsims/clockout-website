# Framer footer wordmark — exact responsive clone

## What the reference actually is

- **Attached mobile capture:** the settled mark is an isometric “CLOCKOUT” made of blocky cubes with visible top/left/right faces and ink outlines. The caption **“Move across the wordmark”** sits above it; the **“69 blocks · iso 30°”** coordinate is absent on mobile; the footer base follows below. The wordmark sits in a stage with blank headroom above it and is not clipped.
- **Live Framer desktop canvas (1440):** stage ≈ **1224×346**, artwork bbox ≈ **1222×210**, bottom-aligned with a ~6px bottom inset. The rendered label/canvas says **69 blocks**; the live server HTML has a stale `168` string, and the pre-rebuild export also says 69. Target the rendered **69-block** art.
- **Palette measured from the canvas:** top `#FFFFFF`, left `#F0F0EE`, right `#DFDFDB`, ink outline ≈ `#0B0B0D`; cobalt hover accents `#2337FF` / `#1322C4`.
- **Current Astro code:** `src/scripts/cubes.ts` rasterizes Inter Tight and samples a fine lattice into a **5:1, always-static** word; `src/components/Wordmark.astro` renders that with only an “ISO 30°” label. It is not the Framer 69-block art. The footer uses it on every page.
- The live Framer canvas starts blank on desktop until pointer movement; the attached mobile capture shows the **settled** mark, which is the visual target.
- `rea` here exposes analysis/GDB tools rather than page navigation, so the live page was inspected in Chromium; the attached image is the mobile visual lock.

## Approach

Replace the font-sampled approximation with a **data-driven 69-block canvas clone**. Extract the exact block centers from the live canvas, keep the existing 30° projection and three-face cube renderer, match the Framer frame/caption/coordinates, and add the pointer lift and cobalt hover. Render the settled wordmark at rest so mobile/touch and reduced-motion users see it. No new dependency, no runtime Framer call, no bitmap fallback.

## Files

- `src/scripts/cubes.ts` — replace word generation with the explicit 69-block map; projection, faces, palette, fit, DPR, resize, pointer interaction.
- `src/components/Wordmark.astro` — Framer frame, caption, coordinate, responsive stage height, mobile hiding.
- `docs/superpowers/plans/2026-11-22-framer-wordmark-clone.md` — save this approved plan.
- `src/components/Footer.astro` stays structurally unchanged; the Wordmark component is already included on every page.

## Tasks

### 1. Lock the reference and extract the 69 blocks

- Use the attached mobile image for the mobile frame/silhouette and the live 1440 canvas for exact geometry.
- Scroll to the Framer wordmark, dispatch pointer movement across the canvas, wait for the settled drawing, then read `canvas.toDataURL()` and the alpha bbox.
- Confirm the rendered count is **69** and record the palette and bbox. The stale SSR `168` is not the target.
- Inverse-project the light top-face centers onto the 30° lattice and store the 69 `{x,y}` block centers in `cubes.ts`. No Framer asset or reference PNG is shipped or loaded at runtime.
- Keep temporary reference captures outside source (e.g. `review-wordmark/` or `/tmp`); do not touch `review-1440/`.

### 2. Replace the renderer

- Define `const BLOCKS: { x: number; y: number }[]` with the 69 extracted centers.
- Keep the projection `px = (x-y) * cos30 * s`, `py = (x+y) * sin30 * s`; draw each cube’s top, left and right faces with the measured palette and ink stroke; sort back-to-front.
- Fit the measured artwork into the CSS canvas box: full width, preserved ≈5.82 art ratio, bottom-aligned with the measured inset; center horizontally; DPR capped at 2; rebuild on `ResizeObserver`; no font dependency.
- **Pointer interaction:** inverse-project the pointer into the lattice; lift blocks within ~1.6 cells by ~0.22 cube and turn the hovered faces cobalt; animate with `requestAnimationFrame`; on `pointerleave`, settle. Under `prefers-reduced-motion`, render the settled state with no lift.
- The settled wordmark is visible at rest, matching the mobile capture.

### 3. Match the Framer frame in `Wordmark.astro`

- Inner wrapper: `padding: clamp(2.5rem, 5cqw, 4.5rem) clamp(1rem, 3cqw, 3rem)`; bottom hairline.
- Canvas: `display:block; width:100%; height:clamp(7rem, 24cqw, 22rem); touch-action:pan-y`; remove the 5:1 aspect ratio.
- Caption: “Move across the wordmark”, absolute left `1.5rem`, top `1rem`, Martian Mono uppercase, faint.
- Coordinate: “69 blocks · iso 30°”, absolute right `1rem`, top `1rem`; hide at `max-width:767px` (both media and container query).
- Keep the canvas `aria-hidden`; the labels are visible reference text. Do not change footer links, copy, or layout outside this component.

### 4. Verify and hand off

- Run `npm run build` → 26 pages, exit 0.
- Run `node scripts/site-status.mjs --url http://127.0.0.1:4400/ --expect astro` → `astro`.
- Run `bash .ai/cezar/verify-site.sh` → 11/11.
- Capture the clone at **390, 820 and 1440** (DPR 1). Confirm: no horizontal overflow (`scrollWidth` equals viewport); 69 blocks; matching silhouette/palette against the attached mobile image and the live 1440 reference; stage and caption/coordinate placement; coordinate hidden at 390 and visible at 820/1440; no clipping at any width.
- Exercise pointer move/leave and reduced-motion; confirm the settled mark, lift, cobalt hover and reset.
- Save this plan to the docs path above, stage only the wordmark files plus that plan, and commit with a why-message per `AGENTS.md`. Do not touch `skills-lock.json`, `after/`, or `review-1440/`; leave unrelated uncommitted work alone.

## Deliberate call

The Framer desktop canvas is blank until the pointer moves, while its mobile UI shows the settled mark. The clone will show the settled 69-block wordmark at rest and use the pointer only for lift/hover, so it remains visible on touch and under reduced motion. If you want the desktop blank-at-rest behavior exactly, say so before build.

## Out of scope

- Rebuilding the Framer runtime, shipping a screenshot/bitmap of the mark, or loading the reference site at runtime.
- Changing page copy, footer links, section spacing elsewhere, dependencies, or hosting.
- The stale `168 blocks` server string; the rendered 69-block canvas is the reference.

## Implementation note

The live component’s bundled five-row voxel alphabet for `clockout` produces exactly 69 cubes across 38 columns; the renderer uses that font data, the component’s own `W = cos 30°` fit and palette, and the settled state at rest. No Framer call, screenshot, bitmap or new dependency is used.
