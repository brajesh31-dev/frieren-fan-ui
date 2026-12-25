# Trader Inventory

![Original unofficial Trader Inventory illustration](assets/trader-inventory.webp)

Filter fictional hand-carried inventory by item category, sort by count, and reserve or release a unit without negative stock.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

## Worked practice

Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

The independently executable example applies this sample from a fresh document:

1. Value `#category` with value `Paper`.
2. Value `#order` with value `stock`.
3. Named `Reserve Map scroll`.
4. Click `#available`.

Expected output: **1 ITEMS** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

Fictional inventory only, no purchases or actual merchant action. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `trader-inventory/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./trader-inventory --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-trader-inventory-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-trader-inventory) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-trader-inventory@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.
