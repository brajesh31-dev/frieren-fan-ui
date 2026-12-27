# Grimoire Bookmark: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

The expected independent fixture result is 37.5% READ; inspect `#summary` after native events. Model: Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

**Local export limit:** Local session only; no actual file/page reader, persistence or export. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Total page count is rounded and bounded 1–500 in derived model, but the raw pages input is not rewritten during draw. Current page is clamped to the derived bound, and Save records both derived total and current page. Restore sets both actual fields, not just percentage. Save overwrites a single local snapshot; reload loses it. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
