# Journey Calendar: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

The expected independent fixture result is 2028-02-29; inspect `#arrival` after native events. Model: Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

**Local export limit:** No real booking, scheduling service or time-zone forecast. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
