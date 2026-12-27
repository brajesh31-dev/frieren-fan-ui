# Spellbook Lettering: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `spellbook-lettering/examples/index.html` in that origin. For the historical illustrated v0.1.0 source checkout and archive, the original offline commands remain:

```sh
npm pack ./spellbook-lettering --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-spellbook-lettering-0.1.0.tgz --ignore-scripts
```

Only after this independently reviewed v0.3.0 exact code-only artifact is actually published to GitHub Packages and you authenticate for that registry, the conditional package command is:

```sh
npm install @brajesh31-dev/frieren-spellbook-lettering@0.3.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The historical v0.1.0 component source/registry records, umbrella v0.2.0, and illustrated local archive remain unchanged; the illustrated source keeps its complete standalone HTML/CSS/JS and asset paths with rights notice. The separately proposed v0.3.0 exact code-only artifact, pending individual eligibility and verification, preserves original JS/CSS and audited existing type-only declarations plus required package metadata/license/notices. It excludes HTML, raster or neutral artwork, source examples and other presentation assets. Supply compatible independently authorized same-origin host DOM and decoration; the component subpaths are planned script `.` or `./script.js`, stylesheet `./style.css`, types `./types`; umbrella counterparts `./spellbook-lettering`, `./spellbook-lettering/style.css`, `./spellbook-lettering/types`. These declarations describe selector types, not a runtime class/auto-mount API. Resolve browser JS/CSS without executing in Node. Public npm submission remains deferred; no new registry publication asserted.

### Real interaction integration

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#heading` against Meadow notes. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Local lettering.json original text/style settings, no actual spell, script or audio. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
