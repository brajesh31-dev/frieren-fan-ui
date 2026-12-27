# Trail Progress: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five fictional points form four segments; the displayed marker interpolates by cumulative Euclidean length rather than point index. Progress0–100 maps to distance traveled and remaining model units.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 100% COMPLETE.

Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Abstract SVG path length sum of local Euclidean segments; percent chooses fraction of summed toy length, not segment index; marker interpolates within active segment. Rounded traveled/remaining text separate from percentage. Native range and Start/End persist. No real map distance, movement, travel time, navigation, route or physical calibration.

### Input targets

- `#progress` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "35"}
- `#start` — button ; declared attributes {}
- `#end` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#trail` (svg)
- `#line` (polyline)
- `#marker` (circle)
- `#distance` (p)
- `#status` (p)

Mathematical polyline only, no real terrain, route planning or physical progress measurement. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
