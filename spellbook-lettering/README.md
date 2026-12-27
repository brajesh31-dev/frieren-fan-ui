# Spellbook Lettering

![Original unofficial Spellbook Lettering illustration](assets/spellbook-lettering.webp)

Compose a purely fictional spellbook page with live text size and line spacing; export the exact styling parameters.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

## Worked practice

Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

The independently executable example applies this sample from a fresh document:

1. Value `#title` with value `Meadow notes`.
2. Value `#size` with value `26`.
3. Value `#line` with value `20`.

Expected output: **Meadow notes** from `#heading`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

Local lettering.json original text/style settings, no actual spell, script or audio. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `spellbook-lettering/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./spellbook-lettering --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-spellbook-lettering-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-spellbook-lettering) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-spellbook-lettering@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. The historical neutral-placeholder and illustrated source editions are separate. The historical v0.1.0 component source/registry records, umbrella v0.2.0, and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.3.0 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./spellbook-lettering`, `./spellbook-lettering/style.css`, `./spellbook-lettering/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.

Only after the exact eligible new v0.3.0 artifact is visibly published and registry access is available:

```sh
npm install @brajesh31-dev/frieren-spellbook-lettering@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```
