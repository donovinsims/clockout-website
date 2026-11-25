# Final design critique

The live Astro audit covered the 28 sitemap routes at 390 px and 1440 px and the 404 recovery page at 390 px. Internal fragment targets resolved and no page-level horizontal overflow appeared at the two audit widths. Screenshots and interaction checks covered selected sections. No live forms were submitted.

| Priority | Observation | Decision |
| --- | --- | --- |
| 1 | Mobile Pricing measured 24,234 px and the hero link jumped to the first offer. | Add a grouped index with direct links to all seven offers and optional care. |
| 1 | The Blueprint and Concierge FAQ actions stripped the selected offer from the inquiry URL. | Reuse their catalog CTA destinations and identify the offer at Contact. |
| 1 | The desktop article contents disappeared at 390 px. | Reuse article anchors in a native mobile disclosure. |
| 2 | Services promised five examples and displayed four. | Match the heading to the four examples and distinguish their inquiry links. |
| 2 | Home repeated offer types and prices in separate grids. | Compare the four paths once and link to the catalog. |
| 2 | The service-area strip looped without a pause control and masked city names. | Render one wrapping list. |
| 2 | Blank or negative calculator values displayed the same result as a valid zero. | Show a neutral state for invalid inputs and acknowledge valid updates without delaying the number. |

Preserve the two-tone serif headlines, tactile primary buttons, keyboard menu and FAQ behavior, founder voice, published scope boundaries, and the clearly labeled workflow example.
