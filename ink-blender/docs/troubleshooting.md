# Ink Blender: reproducible troubleshooting

**Unexpected output:** begin with a fresh standalone page, not an existing gallery iframe. Practice: Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

The expected independent fixture result is #808080; inspect `#hex` after native events. Model: Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio, preserving mix.

**Host integration issue:** if standalone works but iframe does not, check local HTTP origin, relative paths and that fixture JSON loads. A value assignment alone does not dispatch an input/change event. Review actual control IDs in [API](../API.md).

**Visual issue:** verify decode of the component WebP in source or neutral SVG replacement in the historical edition and actual scroll width. Do not remove labels, disabled states or focus outlines just to fit a layout. Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.

**Local export limit:** Local ink-blend.json; digital RGB model, not paint chemistry or product advice. Do not send any personal details or simulate actual service calls. Preserve exact test failure logs and viewport rather than changing assertions simply to get passing output.

### Edge-state review

Blend ratio is fraction of ink B, arithmetic rounded independently per RGB channel; no physical material/chemical formula. Swap exchanges both colors and complements ratio; mathematically equivalent weights, but floating-point rounding near exact half-channel boundaries may differ by one unit. Do not assert byte-exact invariance for every possible color/ratio. Export ink-blend.json contains a,b,ratio (0–1),mix lowercase; displayed hex uppercase. See the [source-derived edge scenario](../tests/fixtures/edge-state.json). The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
