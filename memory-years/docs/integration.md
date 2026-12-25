# Memory Years: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `memory-years/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./memory-years --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-memory-years-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/frieren-memory-years@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.

### Real interaction integration

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#span` against 20 years between memories. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional timeline only; no actual biography or historical claim. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
