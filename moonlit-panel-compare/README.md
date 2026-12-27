# Moonlit Panel Compare

![Original paired impression of a fictional mountain inn](assets/moonlit-panel-compare.svg)

An isolated custom element comparing two original vector impressions of the same fictional landscape. The component uses a single number, a clipped night scene and a synchronized boundary to let a reader explore the difference between two visual states. The inn and river are invented, not a reproduction of an anime scene or a real place. Neither panel is a forecast.

## Explore

- [Standalone component](index.html)
- [Two independently configured instances](examples/index.html)
- [Public API and inputs](API.md)
- [Integration and state lifecycle](docs/integration.md)
- [Keyboard, pointer and reduced motion](docs/accessibility.md)
- [Illustrated design reasoning](docs/design.md)
- [Source model tests](tests/contract.test.cjs)

## Embedding

Import the module once and place the custom element anywhere an isolated comparison is useful:

```html
<script type="module" src="./moonlit-panel-compare.js"></script>
<frieren-moonlit-panel-compare reveal="40">
  <span slot="heading">A quiet inn</span>
</frieren-moonlit-panel-compare>
```

The source manifest is private to prevent direct publication. The [original-code-only package](https://github.com/users/brajesh31-dev/packages/npm/package/frieren-moonlit-panel-compare) is verified public at v0.1.0; the illustrated source and published package remain separate. Do not use the public npm registry.

## Interaction

Move the native range to reveal between zero and one hundred percent moonlight. The daylight layer remains the same size and the dark layer uses a real clipped rectangle, so the outline of the bridge, mountains and inn remains aligned. The seam moves to the current percentage. The Daylight, Half reveal and Moonlight presets set precise boundary values. You can also drag directly on the artwork, which converts pointer coordinates in the current scene rectangle into a bounded percentage, using pointer capture to keep the gesture continuous. Vertical scrolling remains possible on touch devices; cancellation clears the pointer state.

The two vector layers contain original authored geometry, using light/dark matching shapes, ink contour, water lines, window lights and a moonlit sky. No image service or other external media is loaded. A textual status and slider value text report the visible percentages; neither color nor illustration position is the only way to perceive the selected state.

## State ownership

The independent model stores a single finite number rounded to the nearest integer and bounded to 0–100. The frozen snapshot exposes `reveal`, `night` and `day`; the two visible proportions always sum to 100. Invalid non-finite property input is rejected without modifying the previous value. The host may create more than one instance with distinct initial attributes. User actions emit a composed, bubbling event with the new snapshot and action name. Assigning the property programmatically updates the preview silently.

The component uses a shadow root to isolate its internal layout. The heading slot and declared CSS parts support application-specific titles, styles and compatible control theming. No document-level listeners, timers, storage, network requests or audio are used.

## Validation

Run the model tests locally with `node --test tests/contract.test.cjs` from this directory. The hosted browser fixture covers a real native range, keyboard bounds, presets, pointer capture, two instances, removal/remount, and reduced motion at three widths. The [developer example](examples/index.html) changes the first panel to 100% while the second stays at 75%. The source test confirms every declared runtime, art, content and contract path exists. Actual hosted browser verification remains necessary before publishing.

Only original software and authored vector artwork are MIT licensed; any underlying anime IP is excluded. This is an unofficial, non-affiliated collection.

## Install the verified public package

With an authorized GitHub Packages registry session, install the verified version using:

```sh
npm install @brajesh31-dev/frieren-moonlit-panel-compare@0.1.0 --registry=https://npm.pkg.github.com --ignore-scripts
```

The [registry publishing workflow](https://github.com/brajesh31-dev/frieren-fan-ui/actions/runs/51769650481) verified this exact version's integrity. The [v0.2.0 release](https://github.com/brajesh31-dev/frieren-fan-ui/releases/tag/v0.2.0) also includes this component's code-only v0.1.0 archive, SHA256SUMS and packages.json for offline verification. Public package visibility was independently confirmed; remote installation still requires a valid registry session.

## New strict distribution boundary

For the new strict v0.3.0 edition, Moonlit Panel Compare is held source-only: its existing runtime embeds the authored vector landscape itself, not merely a generic clipping operation. Exact existing v0.1.0 package and v0.2.0 release archive remain preserved. No new v0.3.0 install coordinate or public npm submission is offered. The ongoing source gallery and its independent authored scene remain unchanged.
