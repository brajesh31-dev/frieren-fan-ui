# Itinerary Order: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

The expected independent fixture result is Forest inn; inspect `#stops h3:first-child` after native events. Model: Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Each Earlier/Later button names stop, disables at boundaries; ordered cards provide day ranges. Review keyboard focus after redraw.

**Local export limit:** Local itinerary.json fictional records, no real travel plan or booking. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
