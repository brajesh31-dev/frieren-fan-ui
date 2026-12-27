# Camp Clock: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `camp-clock/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./camp-clock --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-camp-clock-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 GitHub Packages command (for authorized access to that preserved version):

```sh
npm install @brajesh31-dev/frieren-camp-clock@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical command is distinct from the unverified new strict candidate. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical neutral code-only decoration replaces the source WebP in v0.1.0. The proposed stricter v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; no new registry install availability is claimed. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

### Real interaction integration

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#readout` against 23:15 · previous day. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.

### New strict package coordinate

Only after actual publication and authorized access are verified:

```sh
npm install @brajesh31-dev/frieren-camp-clock@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Load exact JS/CSS after compatible authorized markup in a dedicated document. The new package does not include the illustrated example iframe; it is source-only.
