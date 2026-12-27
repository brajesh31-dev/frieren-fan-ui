# Itinerary Order: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `itinerary-order/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./itinerary-order --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-itinerary-order-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 GitHub Packages command (for authorized access to that preserved version):

```sh
npm install @brajesh31-dev/frieren-itinerary-order@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical command is distinct from the unverified new strict candidate. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical neutral code-only decoration replaces the source WebP in v0.1.0. The proposed stricter v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; no new registry install availability is claimed. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

### Real interaction integration

Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#stops h3:first-child` against Forest inn. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Local itinerary.json fictional records, no real travel plan or booking. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.

### New strict package coordinate

Only after actual publication and authorized access are verified:

```sh
npm install @brajesh31-dev/frieren-itinerary-order@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Load exact JS/CSS after compatible authorized markup in a dedicated document. The new package does not include the illustrated example iframe; it is source-only.
