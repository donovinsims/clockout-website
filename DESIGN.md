---
name: Clockout
description: Editorial type and tactile controls for a local service business.
colors:
  text-primary: "hsl(240 8% 5%)"
  text-secondary: "hsl(240 4.7% 29.2%)"
  text-tertiary: "hsl(240 4.2% 41.8%)"
  text-muted: "hsl(240 4% 42.5%)"
  bg-primary: "hsl(0 0% 100%)"
  bg-secondary: "hsl(60 9.1% 95.7%)"
  bg-tertiary: "hsl(228 20% 95.1%)"
  border-subtle: "rgba(11, 11, 13, 0.085)"
  border-default: "rgba(11, 11, 13, 0.22)"
  action-primary: "hsl(234 100% 56.5%)"
  action-hover: "hsl(234 100% 50%)"
  action-active: "hsl(235 82% 42.2%)"
  action-tint: "hsl(234 100% 56.5% / 0.078)"
typography:
  display:
    fontFamily: "Fraunces, Iowan Old Style, Times New Roman, serif"
    fontSize: "clamp(2.5rem, 5.15vw, 4.5rem)"
    fontWeight: 360
    lineHeight: 1.08
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "Fraunces, Iowan Old Style, Times New Roman, serif"
    fontSize: "clamp(2rem, 3.75vw, 3.5rem)"
    fontWeight: 360
    lineHeight: 1.18
    letterSpacing: "-0.02em"
  body:
    fontFamily: "Inter Tight, system-ui, -apple-system, Segoe UI, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Martian Mono, ui-monospace, SF Mono, Menlo, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "0.04em"
rounded:
  square: "0px"
spacing:
  space-1: "0.25rem"
  space-2: "0.5rem"
  space-3: "0.75rem"
  space-4: "1rem"
  space-5: "1.5rem"
  space-6: "2rem"
  space-7: "3rem"
  space-8: "4rem"
components:
  button-primary:
    backgroundColor: "{colors.action-primary}"
    textColor: "{colors.bg-primary}"
    rounded: "{rounded.square}"
    height: "2.75rem"
    padding: "0 1.125rem"
  button-secondary:
    backgroundColor: "{colors.bg-primary}"
    textColor: "{colors.text-primary}"
    rounded: "{rounded.square}"
    height: "2.75rem"
    padding: "0 1.125rem"
---

## Overview

Clockout uses editorial headings, an ink-on-paper palette, and blue dimensional buttons. The type hierarchy carries the story. Familiar service-business examples, a founder portrait, and a working demo give readers concrete details to evaluate.

## Colors

Paper is the default surface. Wash marks a new section or subordinate result. Use ink for headings, secondary ink for reading, and the muted neutral for supporting labels and the second phrase in two-tone headings. Use action blue for links, primary actions, and selection.

## Typography

Fraunces sets headlines and numeric results. Its fluid scale keeps short headings expressive while the reading column stays manageable. Inter Tight carries body copy, buttons, and navigation. Martian Mono is for metadata, section labels, times, and compact interface cues. Use tabular figures for prices and calculator output.

## Layout

The container max is 82rem with a fluid gutter from 1rem to 2.3125rem. Standard section padding ranges from 2.5rem to 5.5rem. Grids stack when columns become too narrow. The article sidebar gives way to a native “On this page” disclosure below 1100px. Wide tables scroll within their own focusable region.

## Elevation & Depth

Borders and tonal changes define most surfaces. The primary and secondary buttons have a 6px resting edge that compresses when pressed. The navigation dropdown uses a shallow shadow and a distinct edge.

## Shapes

Keep square corners on core controls and cards. Use fine dividers in lists, offer comparisons, and the workflow inspector.

## Components

- **Buttons.** Use a blue primary and white secondary face, with a 44px control height and a visible 2px focus outline.
- **Pricing links.** Keep offer names and costs together. Use direct anchors into the full scope and terms.
- **FAQ and contents.** Use clear disclosure labels and visible keyboard focus.
- **Calculator.** Show a valid total immediately. A 150ms color change acknowledges updates. The amount remains readable as the color settles. Reduced-motion users get the value immediately.
- **Workflow inspector.** Mark the selected row and keep details in a stable panel. Show a cue when the updated panel is below the viewport.

## Do's and Don'ts

- Do keep section copy readable and one main action easy to spot.
- Do keep keyboard focus visible and honor reduced-motion settings.
- Do use motion to acknowledge an interaction.
- Keep service areas, reading content, and page entry static.
