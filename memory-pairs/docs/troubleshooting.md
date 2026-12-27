# Memory Pairs: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

The expected independent fixture result is 1/4 pairs · 1 attempts; inspect `#result` after native events. Model: Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native cards have number plus visible symbol name; matched/open/blocked cards disable. Close mismatch and restart are accessible buttons.

**Local export limit:** Local fixed puzzle, no external scoring or personal memory assessment. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Only second distinct reveal increments attempt. Mismatched pair freezes all enabled cards until Close mismatch; a single open card cannot be closed by that action. Reset clears attempts/matched/open but keeps fixed deck. After redraw matching card is disabled and focus may be lost; navigate to next enabled card or reset via Tab. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
