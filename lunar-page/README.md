# Lunar Page

![Original unofficial Lunar Page illustration](assets/lunar-page.webp)

Explore normalized lunar-cycle illumination using an actual cosine model and changing visible geometry; not an astronomical forecast.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Normalized phase0–1 uses cosine f=(1−cos(2πp))/2. At phase0/100 unlit shape, 50 full circle, intermediate decorative arcs. Text reports percent with one decimal.

## Worked practice

Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons.

The independently executable example applies this sample from a fresh document:

1. Named `Full`.

Expected output: **100.0% illuminated** from `#lit`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Range label, named phase buttons and percent readable text; compare shape as secondary output.

Abstract cosine demonstration, not current moon phase, astronomy forecast or real navigation. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `lunar-page/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./lunar-page --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-lunar-page-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-lunar-page) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-lunar-page@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-lunar-page@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Slider is normalized imaginary cycle, not real astronomical prediction. Both 0 and 100 produce 0.0% illuminated and empty light path; 0 tagged waxing, 100 waning. Midpoint50 is full and labelled waxing by <= comparison. Presets set specific slider values; no date/location input.
