# Letter Sort: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

The expected independent fixture result is 1/4 FILED; inspect `#summary` after native events. Model: Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native letter/folder selectors and text per-folder counts; Undo disables without history.

**Local export limit:** No actual mail contact or external message; invented records only. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Unfiled is derived from absent record, not selectable destination. Moving already-filed letter keeps count; same-folder no-op does not snapshot. Undo restores previous mapping, possibly Unfiled. No actual correspondence, mail or messages. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
