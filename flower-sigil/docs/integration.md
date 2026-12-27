# Flower Sigil: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `flower-sigil/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./flower-sigil --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-flower-sigil-0.1.0.tgz --ignore-scripts
```

Historical v0.1.0 GitHub Packages command (for authorized access to that preserved version):

```sh
npm install @brajesh31-dev/frieren-flower-sigil@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical command is distinct from the unverified new strict candidate. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Historical neutral code-only decoration replaces the source WebP in v0.1.0. The proposed stricter v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; no new registry install availability is claimed. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.

### Real interaction integration

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 9 PETALS · 0°. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Local flower.svg purely decorative rosette, no physical construction, ritual or real botany. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.

### New strict package coordinate

Only after actual publication and authorized access are verified:

```sh
npm install @brajesh31-dev/frieren-flower-sigil@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

Load exact JS/CSS after compatible authorized markup in a dedicated document. The new package does not include the illustrated example iframe; it is source-only.
