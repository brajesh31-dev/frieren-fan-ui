# Grimoire Bookmark: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

The expected independent fixture result is 37.5% READ; inspect `#summary` after native events. Model: Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP or neutral SVG replacement and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

**Local export limit:** Local session only; no actual file/page reader, persistence or export. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.
