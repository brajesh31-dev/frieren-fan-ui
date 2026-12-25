# Guild Notices: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

The expected independent fixture result is 1 NOTICES; inspect `#summary` after native events. Model: Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

**Local export limit:** No external postings, inquiry, reservation or network service. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
