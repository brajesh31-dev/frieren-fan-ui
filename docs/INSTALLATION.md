# Installation, local and code-only editions

Use git clone, then serve the repository root over loopback HTTP. Open index.html in a browser or a component folder for standalone. Examples need same-origin HTTP for local fixture JSON. No account or runtime dependency needed.

Illustrated manifests are private to prevent accidental registry publication. Use npm pack with --offline --ignore-scripts and install the resulting local tgz. Independent package names are recorded in [catalog](../catalog.json) and each component guide. The independently verified [public v0.2.0 code-only release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) provides the 27-control umbrella and the two new independent packages, while the [v0.1.0 release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) retains the original 25 independent packages and earlier umbrella. With an authorized GitHub Packages registry session:

```sh
npm install @brajesh31-dev/frieren-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-trail-weave@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-moonlit-panel-compare@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-pathfinder-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The three new versions were integrity-verified through the [registry workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769650481); all 28 distinct package names are publicly visible. Use the explicit code-only .tgz attachments and check SHA256SUMS for offline installation; illustrated source archives are not code-only. No public npm registry publishing.

The neutral staged package replaces original raster artwork with geometric SVG placeholders and retains software-only license exclusions. No anime artwork is conveyed. Preserve relative assets and no registry assumption.

See [release](RELEASE.md), [example](EXAMPLES.md), [testing](TESTING.md).
