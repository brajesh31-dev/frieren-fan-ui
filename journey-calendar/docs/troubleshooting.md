# Journey Calendar: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

The expected independent fixture result is 2028-02-29; inspect `#arrival` after native events. Model: Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native date/range labels and separate departure/arrival text allow validation without calendar illustration.

**Local export limit:** No real booking, scheduling service or time-zone forecast. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Empty date triggers status Choose a date and returns before updating departure, arrival or summary, leaving old outputs. Valid input updates dates but does not clear previous status. Date arithmetic uses UTC midnight, model signed whole days; no real travel booking or timezone planning. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
