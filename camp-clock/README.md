# Camp Clock

![Original unofficial Camp Clock illustration](assets/camp-clock.webp)

Shift a simulated fictional camp clock by a selectable time offset and calculate previous or next day wrapping.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

## Worked practice

Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

The independently executable example applies this sample from a fresh document:

1. Value `#time` with value `00:15`.
2. Value `#shift` with value `-60`.

Expected output: **23:15 · previous day** from `#readout`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native time and range, explicit normalized HH:MM and day label supplement analog face.

Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `camp-clock/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./camp-clock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-camp-clock-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-camp-clock) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-camp-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-camp-clock@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Clearing the time field returns before draw, leaving prior readout/hand geometry visible. Restore sets 23:30 and +60; the readout is only valid when a time is selected. Offset arithmetic is fictional, not a live clock or timezone service.
