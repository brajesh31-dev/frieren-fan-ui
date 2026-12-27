# Installation, local and code-only editions

Use git clone, then serve the repository root over loopback HTTP. Open index.html in a browser or a component folder for standalone. Examples need same-origin HTTP for local fixture JSON. No account or runtime dependency needed.

Illustrated manifests are private to prevent accidental registry publication. Use npm pack with --offline --ignore-scripts and install the resulting local tgz. Independent package names are recorded in [catalog](../catalog.json) and each component guide. The historical independently verified [public v0.2.0 neutral-art/HTML release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) provides the 27-control umbrella and the two new independent packages, while the [v0.1.0 release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.1.0) retains the original 25 independent packages and earlier umbrella. With an authorized GitHub Packages registry session:

```sh
npm install @brajesh31-dev/frieren-fan-ui@0.2.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-trail-weave@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-moonlit-panel-compare@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
npm install @brajesh31-dev/frieren-pathfinder-map@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The three new versions were integrity-verified through the [registry workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769650481); 28 distinct package names were independently confirmed historically. Use the explicit code-only .tgz attachments and check SHA256SUMS for offline installation; illustrated source archives are not code-only. Public npm staging remains deferred.

The historical neutral staged package replaced original raster art with geometric SVG placeholders, included HTML and retained authored vector art from the two new Web Components. Historical versions remain unchanged.

See [release](RELEASE.md), [example](EXAMPLES.md), [testing](TESTING.md).

## Verified strict v0.3.0 local consumer

Only when a real reviewed archive is prepared with verified identity/digest, install in isolated consumer:

    npm install --offline --ignore-scripts --no-package-lock /path/to/verified-code-only.tgz

The proposed umbrella is @brajesh31-dev/frieren-fan-ui@0.3.0, eligible single example @brajesh31-dev/frieren-pathfinder-map@0.3.0. 25 original generic runtimes and their vetted existing type-only declarations; Trail Weave and Moonlit Panel Compare held due embedded authored SVG scenes. Old public 0.1.0/0.2.0 source/neutral editions remain unchanged. Strict archive has no HTML, art/replacement SVG, examples or new source-side declarations. Consumer provides compatible isolated markup and labels before deferred JS startup. Check [Pathfinder Map source HTML](../pathfinder-map/index.html), [API selectors](../pathfinder-map/API.md) and [runtime](../pathfinder-map/pathfinder-map.js) for exact requirements; synthetic abstract graph only, not navigation.

The eligible IIFEs are document-global, not exported initializer functions. Existing type-only selector and fixture types are not runtime exports. The two real custom elements remain in original source/historic packages. Individual/umbrella paths and type declarations follow actual new manifest export maps; verify exact installed paths and response-byte equality in a clean browser consumer. Use source markup/art as separately authorized external test fixture only, not archive content. Host supplies cleared presentation, text labels and accessibility review.

New strict v0.3.0 GitHub availability and individual versions are independently verified. Public npm staging remains deferred. Do not switch registry/provider to bypass lookup/authentication or expose credentials. See [Package inventory](PACKAGES.md), [Testing](TESTING.md).

## Verified strict umbrella installation

With appropriate GitHub Packages authentication:

    npm install @brajesh31-dev/frieren-fan-ui@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts

Original JS/CSS plus exact existing audited source-only declarations, not illustrated HTML. See the [verified inventory](STAGING-INVENTORY.md). Public npm remains deferred.
