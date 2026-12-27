# Memory Pairs

![Original unofficial Memory Pairs illustration](assets/memory-pairs.webp)

Reveal matching fictional travel souvenirs, count attempts and keep matched cards; reset the fixed model board.

- [Usage](docs/usage.md) · [State](docs/state.md) · [Accessibility](docs/accessibility.md) · [Integration](docs/integration.md)
- [API](API.md) · [Design](docs/design.md) · [QA](docs/qa.md) · [Troubleshooting](docs/troubleshooting.md)
- [Executable embedding example](examples/index.html) · [Fixture](examples/scenario.json)

## Actual local model

Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

## Worked practice

Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

The independently executable example applies this sample from a fresh document:

1. Named `Card 1`.
2. Named `Card 4`.

Expected output: **1/4 pairs · 1 attempts** from `#result`. Read the text summary and inspect the visible model before repeating. Do not interpret a failed selector or stale value as proof of functionality. Reload the page to restore baseline. Existing original runtime and all original test files remain byte-identical; this new fixture augments, not replaces, them.

## Accessibility and boundary

Native cards have number plus visible symbol name; matched/open/blocked cards disable. Close mismatch and restart are accessible buttons.

Local fixed puzzle, no external scoring or personal memory assessment. No accounts, network API, production integration or sensitive input. The original generated illustrative scene does not convey actual controls, real measurements or authority. Never rely on decorative cues for validation.

## Integration

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `memory-pairs/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./memory-pairs --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-memory-pairs-0.1.0.tgz --ignore-scripts
```

The [public code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-memory-pairs) was independently verified at v0.1.0. With your authorized GitHub Packages session, install the exact version:

```sh
npm install @brajesh31-dev/frieren-memory-pairs@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

This registry version was published and integrity-verified by the [actual package workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51764833081). The [code-only release attachments](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) also provide neutral archives and SHA256SUMS; the automatically generated illustrated repository source archives are not code-only. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. The historical v0.1.0 archives use neutral code-only decoration rather than the original fan-inspired WebP. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

## New strict v0.3.0 coordinate

With appropriate GitHub Packages authentication:

```sh
npm install @brajesh31-dev/frieren-memory-pairs@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

[Independent edge scenario](tests/fixtures/edge-state.json) documents additional native transitions; the exact source CI passed all 75 edge browser cases. Only second distinct reveal increments attempt. Mismatched pair freezes all enabled cards until Close mismatch; a single open card cannot be closed by that action. Reset clears attempts/matched/open but keeps fixed deck. After redraw matching card is disabled and focus may be lost; navigate to next enabled card or reset via Tab.
