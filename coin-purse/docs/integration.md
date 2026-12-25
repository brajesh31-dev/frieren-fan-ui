# Coin Purse: standalone embedding

Serve the entire edition using a local HTTP server:

```sh
python3 -m http.server 8080 --bind 127.0.0.1
```

Open `coin-purse/examples/index.html` in that origin. To pack from an illustrated source checkout and install the existing archive offline:

```sh
npm pack ./coin-purse --offline --ignore-scripts --pack-destination .
npm install --offline ./brajesh31-dev-frieren-coin-purse-0.1.0.tgz --ignore-scripts
```

After a separately authorized code-only version has actually been published to GitHub Packages and you authenticate for that registry, the package command is:

```sh
npm install @brajesh31-dev/frieren-coin-purse@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The registry command is conditional; this documentation does not claim publication. Keep the independent HTML, CSS, JS and asset directory together. The illustrated package is private to avoid accidental registry publication. Neutral code-only decoration replaces the original fan-inspired WebP, while the software license exclusion remains.

### Real interaction integration

Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

The example is a same-origin iframe loading the actual browser page. It reads local scenario JSON, dispatches native input/change or click events, and compares `#summary` against 6 COINS. Reload the panel before repeating, because controls hold local state. Its script is not an exported library function. A cross-origin host cannot inspect the component DOM; copy the folder or use the public standalone link rather than assuming a messaging API.

Fictional model points only, no currency, payment, market or financial advice. Do not enter personal information into example records. Preserve relative asset paths and rights notices. [Component selectors](../API.md) describe public entrypoints.
