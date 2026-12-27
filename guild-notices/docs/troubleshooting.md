# Guild Notices: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

The expected independent fixture result is 1 NOTICES; inspect `#summary` after native events. Model: Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

**Local export limit:** No external postings, inquiry, reservation or network service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Search lowercases but does not trim; category and favorite filter combine with query. Clear resets active filters, not the favorite Set. Toggling a favorite while Favorites only is checked may remove the focused button immediately because list is rebuilt; use actual visible count. No real directory or travel advice. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
