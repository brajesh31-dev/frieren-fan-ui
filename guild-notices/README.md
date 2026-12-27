# Guild Notices

![Original unofficial Guild Notices illustration](assets/guild-notices.webp)

Search a fictional guild notice catalog, make a notice a favorite, and filter the resulting favorites without external actions.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

## Worked practice

Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

The independently executable example applies this sample from a fresh document:

1. Value `#query` with value `map`.
2. Named `Favorite Village map`.
3. Click `#clear`.
4. Click `#favorites`.

Expected output: **1 NOTICES** from `#summary`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Favorite buttons name notice and aria-pressed; native filter fields and count communicate state.

No external postings, inquiry, reservation or network service. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `guild-notices/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./guild-notices --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-guild-notices-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-guild-notices) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-guild-notices@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-guild-notices@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Search lowercases but does not trim; category and favorite filter combine with query. Clear resets active filters, not the favorite Set. Toggling a favorite while Favorites only is checked may remove the focused button immediately because list is rebuilt; use actual visible count. No real directory or travel advice.
