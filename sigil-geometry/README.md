# Sigil Geometry

![Original unofficial Sigil Geometry illustration](assets/sigil-geometry.webp)

Draw a purely decorative radial geometric sigil with selectable point count and step, then export the exact SVG.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

## Worked practice

Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

The independently executable example applies this sample from a fresh document:

1. Value `#n` with value `10`.
2. Value `#step` with value `4`.

Expected output: **10 POINTS · STEP 4** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Range labels and numeric point/step readout, not dependence on line colors.

Local decorative-sigil.svg, no ritual, practical instructions or real map geometry. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `sigil-geometry/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./sigil-geometry --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-sigil-geometry-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-sigil-geometry) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-sigil-geometry@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. The historical neutral-placeholder and illustrated source editions are separate. The historical v0.1.0 component source/registry records, umbrella v0.2.0, and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.3.0 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./sigil-geometry`, `./sigil-geometry/style.css`, `./sigil-geometry/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.

Only after the exact eligible new v0.3.0 artifact is visibly published and registry access is available:

```sh
npm install @brajesh31-dev/frieren-sigil-geometry@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```
