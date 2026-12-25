# Installation, local and code-only editions

Use git clone, then serve the repository root over loopback HTTP. Open index.html in a browser or a component folder for standalone. Examples need same-origin HTTP for local fixture JSON. No account or runtime dependency needed.

Illustrated manifests are private to prevent accidental registry publication. Use npm pack with --offline --ignore-scripts and install the resulting local tgz. Independent package names are recorded in [catalog](../catalog.json) and each component guide. After actual authorized code-only publication, authenticate for GitHub Packages and use --registry=https://npm.pkg.github.com. No public npm registry publishing.

The neutral staged package replaces original raster artwork with geometric SVG placeholders and retains software-only license exclusions. No anime artwork is conveyed. Preserve relative assets and no registry assumption.

See [release](RELEASE.md), [example](EXAMPLES.md), [testing](TESTING.md).
