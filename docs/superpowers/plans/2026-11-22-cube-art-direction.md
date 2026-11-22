# Cube art: one illustration, one job

## Decision

The seven labelled cube diagrams were decoration repeated on every page: step
names, a `STUCK` tag, dashed leaders and captions doing the work the picture
should do. They also introduced a third cube language next to the footer
wordmark's real 3D projection. The approved direction keeps **one** physical
illustration and cuts the rest.

## What ships

- **`WorkArt.astro`** renders a single scene: a paper rail with a gap, three
  jobs queued behind it, one cobalt job crossing, one job already through.
  True 30° projection, the wordmark's exact face palette (`#FFFFFF` /
  `#F0F0EE` / `#DFDFDB`, cobalt `#5767FF` / `#2337FF` / `#1322C4`), 1–1.1 ink
  edges, and blurred contact shadows on the plane below. No text, grid,
  arrows, brackets or captions.
- **Home hero** keeps the illustration.
- **Home stack section** keeps its scroll-highlighted list; the duplicate
  diagram and the stage-syncing code are removed.
- **How it works** hero is text only.
- **Services** rows use `CategoryGlyph` (phone, inbox, calendar, flow) at
  icon size instead of four mini cube scenes.
- **Footer wordmark** keeps its 69-block geometry. The pointer lift is calmed:
  `MAX_LIFT` 0.22 → 0.16 cube, falloff radius 1.6 → 1.15 cells.

## Motion

There is no decorative entrance on the hero. The only motion left is the
wordmark's pointer lift, which is functional feedback and is already gated on
`prefers-reduced-motion` and a fine pointer. Deleting the rest is the fix.

## Boundaries

- No new dependency, no Framer runtime, no bitmap art.
- No page copy or layout changes outside the art containers.
- Unused scene values (`stack`, `phases`, `capture`, `followup`, `booking`,
  `details`) are removed from the component.
