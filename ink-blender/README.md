# Ink Blender

![Original unofficial Ink Blender illustration](assets/ink-blender.webp)

Blend two digital ink values in true RGB interpolation and export the resulting color value as a swatch record.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio, preserving mix.

## Worked practice

Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

The independently executable example applies this sample from a fresh document:

1. Value `#a` with value `#000000`.
2. Value `#b` with value `#ffffff`.
3. Value `#ratio` with value `50`.

Expected output: **#808080** from `#hex`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.

Local ink-blend.json; digital RGB model, not paint chemistry or product advice. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `ink-blender/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./ink-blender --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-ink-blender-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-ink-blender) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-ink-blender@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-ink-blender@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Blend ratio is fraction of ink B, arithmetic rounded independently per RGB channel; no physical material/chemical formula. Swap exchanges both colors and complements ratio; mathematically equivalent weights, but floating-point rounding near exact half-channel boundaries may differ by one unit. Do not assert byte-exact invariance for every possible color/ratio. Export ink-blend.json contains a,b,ratio (0–1),mix lowercase; displayed hex uppercase.
