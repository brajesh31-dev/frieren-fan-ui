# Inn Night Math: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

The expected independent fixture result is 144 points; inspect `#total` after native events. Model: Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native range/select labels, subtotal and breakdown text; rate is model points.

**Local export limit:** Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
