# Trail Progress: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#progress` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "35"}
- `#start` — button ; declared attributes {}
- `#end` — button ; declared attributes {}

- `#summary` (span)
- `#trail` (svg)
- `#line` (polyline)
- `#marker` (circle)
- `#distance` (p)
- `#status` (p)

## Model and exact expected fixture

Five fictional points form four segments; the displayed marker interpolates by cumulative Euclidean length rather than point index. Progress0–100 maps to distance traveled and remaining model units.

Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths.

`#summary` should read 100% COMPLETE after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Mathematical polyline only, no real terrain, route planning or physical progress measurement.

Accessibility: Native range and endpoint buttons, textual percentage and distance complement drawn marker.
