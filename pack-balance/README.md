# Pack Balance

![Original unofficial Pack Balance illustration](assets/pack-balance.webp)

Assign fictional pack tokens within separate capacity limits and compare weights using a live two-pan balance model; no real packing guidance.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Independent decorative token counts range0–6; signed difference rotates beam by -4×difference degrees and text identifies larger model side. Swap conserves totals; Equalize copies left to right.

## Worked practice

Baseline left3/right2 gives Left +1 tokens. Swap → Right +1; Equalize produces Balanced and horizontal beam. Vary ranges within sample limits.

The independently executable example applies this sample from a fresh document:

1. Click `#swap`.

Expected output: **Right +1 tokens** from `#result`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native ranges and named actions; textual difference and total accompany SVG balance.

Fictional pack tokens only, not actual weight, packing, load or safety guidance. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `pack-balance/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./pack-balance --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-pack-balance-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/frieren-pack-balance@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
