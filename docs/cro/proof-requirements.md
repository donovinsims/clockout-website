# Proof requirements — what has to be true before anything is rendered

The audit (finding 9) is right that the conversion path carries no social proof. It is also right that inventing it would be worse than the gap. Nothing renders until all four conditions below are met for a given item.

## What to collect, per item

1. **A named client and business** — the name they will let you publish, or an explicit written "anonymous manufacturer in Rockford" if that is what they approved.
2. **A specific result with a number and a timeframe** — e.g. "quotes went out the same day instead of 3–4 days, since March". Not "saved a lot of time".
3. **Written permission to publish** — an email or message saying the quote, name and number may appear on clockout.us. Keep it.
4. **A way to stand behind it** — who measured the before/after, over what period, and whether the client would repeat the claim if asked.

Two or three items are enough. One strong item beats five vague ones.

## Where each item goes, once verified

- **Homepage** — beside the hero CTA (`.btn_row`) or immediately after the process section, before the closing CTA band.
- **Contact** — beside the form, inside `.contact_info`, above the "Taking new projects" item.
- **Services** — only if the result maps to the specific package being described; otherwise leave services alone.

Placement is one item per location, not a testimonial wall.

## What counts as verified

Verified means: the client confirmed the wording, the number came from the client's own system or a before/after the client recognises, and permission covers the exact use. A verbal "yeah that's fine" from a prospect who has not shipped anything is not proof.

## Until then

- No placeholder cards, no "coming soon" slot, no anonymised "results" without a client behind them, no stock logos or review badges.
- Do not turn FAQ copy (the risk-reversal lines that already exist) into a testimonial.
- Do not emit a `generate_lead` event to paper over the missing proof: the Tally iframe exposes no completion signal, so a click or a load is not a lead.

## If no client will go on record

The honest alternative is a single, clearly-labelled statement of what you can prove yourself — for example the number of free looks completed and what happened next, if you actually track it. That is not social proof and must not be styled as a testimonial.
