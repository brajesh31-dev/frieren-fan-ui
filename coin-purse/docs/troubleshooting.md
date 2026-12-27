# Coin Purse: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries.

The expected independent fixture result is 6 COINS; inspect `#summary` after native events. Model: Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native value-specific increment/decrement buttons, visible counts and total. Exchange disables if impossible or fives would exceed cap.

**Local export limit:** Fictional model points only, no currency, payment, market or financial advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Initial counts 2,1,2 represent 27 invented points and five tokens. Exchange ten for two fives preserves points and adds one token; disabled if no ten or fewer than two free places under twelve-token cap on fives. Empty clears every denomination. Generated +/- buttons redraw without focus restoration. No real currency or financial action. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
