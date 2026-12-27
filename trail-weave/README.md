# Trail Weave

![Original illustrated trail map](assets/trail-weave.svg)

Trail Weave is an isolated, dependency-free custom element for manually assembling a connected fictional journey. It does not compute a shortest route, consult a map service, or estimate any real trip. Instead, a caller can place the component within a journal, educational graph demonstration, or illustrated collection and let the reader assemble a finite trail while investigating connectivity, cumulative cost, and the effects of undo.

## Explore

- [Standalone example](index.html)
- [Two-instance developer example](examples/index.html)
- [API, attributes and events](API.md)
- [Integration and lifecycle](docs/integration.md)
- [Keyboard and motion](docs/accessibility.md)
- [Design rationale](docs/design.md)
- [Model and browser contracts](tests/contract.test.cjs)

## Use the source

The source manifest is private to prevent direct publication. The [original-code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-trail-weave) is verified public at v0.1.0; the illustrated source and published package remain separate. Do not use the public npm registry.

```html
<script type="module" src="./trail-weave.js"></script>
<frieren-trail-weave start="inn" limit="18">
  <span slot="heading">Morning trail</span>
</frieren-trail-weave>
```

The illustrated map shows seven connected stops. Solid threads represent the route already assembled; dashed threads show all possible connections. The current paper tab is highlighted in gold, while available options are marked in green. Select Bridge and then Camp from Inn to see eight journey units used. Selecting an already-visited, disconnected, or unaffordable stop never mutates the route. The status area explains why. Undo drops the most recent step, and Reset restores the configured origin.

## Data and state

Every instance owns a model created by `createTrailModel`. All coordinates, costs, and place names are fictional. The graph is undirected, and each edge has a positive integer cost. A route must start at its configured origin, contain only defined stops, avoid revisiting any stop, and remain within the limit. The model never accepts a partial invalid path. A budget change is different: if the current route exceeds the new limit, trailing stops are removed until the route fits. The immutable snapshot exposes precisely the current route, cumulative distance, remaining units, and viable next stops. Host applications may use these values to render a separate itinerary without inspecting internal elements.

## Visual contract

The original map uses cream paper, forest ink, a river and understated illustrated mountain silhouettes. It is a code-native vector authored for this library. Interactive traces use genuine selected graph edges rather than decorative progress bars. The map responds to reduced-motion preferences by disabling its available-stop animation and selected-edge transition. No external artwork, audio, network request, personal data, persistent storage, or framework is required.

## Testing and limitations

Run `node --test trail-weave/tests/contract.test.cjs` from the root or `node --test tests/contract.test.cjs` inside this folder. The browser test uses two distinct elements, keyboard focus and navigation, a composed event, removal and remount, plus the developer example. Automated checks verify the component's behavior, not a comprehensive accessibility certification. The model does not represent real geographic obstacles, distances, travel conditions, or safety decisions. This unofficial project has no affiliation with the anime rights holders; only original software and map art are licensed under MIT.


## Historical v0.1.0 package and strict v0.3.0 boundary

The verified historical v0.1.0 package and v0.2.0 release below remain intact. Trail Weave is held out of the proposed strict v0.3.0 code-only artifact because its exact runtime includes the authored illustrated SVG map. Removing a separate asset would not remove that illustration. No new v0.3.0 component command is offered; public npm submission remains deferred. Existing original-source and historical package use remain distinct.

## Install the verified historical public package

With an authorized GitHub Packages registry session, install the verified version using:

```sh
npm install @brajesh31-dev/frieren-trail-weave@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The [registry publishing workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769650481) verified this exact version's integrity. The [v0.2.0 release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) also includes this component's code-only v0.1.0 archive, SHA256SUMS and packages.json for offline verification. Public package visibility was independently confirmed; remote installation still requires a valid registry session.
