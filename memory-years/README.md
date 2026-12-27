# Memory Years

![Original unofficial Memory Years illustration](assets/memory-years.webp)

Place invented journey events on a relative timeline, filter by era and compare the exact elapsed years.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

## Worked practice

Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span.

The independently executable example applies this sample from a fresh document:

1. Value `#era` with value `Earlier`.
2. Value `#second` with value `Village`.

Expected output: **20 years between memories** from `#span`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native era/event selectors, year labels and comparison summary independent of list filtering.

Fictional timeline only; no actual biography or historical claim. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `memory-years/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./memory-years --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-memory-years-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-memory-years) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-memory-years@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-memory-years@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Era filter changes visible memory cards only; comparison selectors continue to reference any fixed record including hidden ones. Span is absolute difference of signed invented year values; selecting same memory yields zero. No real biographies or dates.
