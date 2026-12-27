# Signpost Bearing: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

The expected independent fixture result is 225° · SW; inspect `#direction` after native events. Model: Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in the historical illustrated source and actual scroll width. The proposed exact v0.3.0 code-only artifact contains no HTML, raster art or neutral SVG; supply compatible host markup and authorized decoration separately. Do not remove labels, disabled states or focus outlines just to fit a layout. Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.

**Local export limit:** Decorative signpost model, not real-world heading or navigation. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
