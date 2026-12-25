# Letter Sort

![Original unofficial Letter Sort illustration](assets/letter-sort.webp)

Sort invented correspondence by destination, see per-destination counts, and undo the most recent filing operation.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

## Worked practice

File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

The independently executable example applies this sample from a fresh document:

1. Click `#file`.

Expected output: **1/4 FILED** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native letter/folder selectors and text per-folder counts; Undo disables without history.

No actual mail contact or external message; invented records only. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `letter-sort/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./letter-sort --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-letter-sort-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/frieren-letter-sort@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
