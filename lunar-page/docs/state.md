# Lunar Page: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Normalized phase0–1 uses cosine f=(1−cos(2πp))/2. At phase0/100 unlit shape, 50 full circle, intermediate decorative arcs. Text reports percent with one decimal.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#lit` and value 100.0% illuminated.

Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#phase` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "25"}

### Output targets

- `#summary` (span)
- `#moon` (svg)
- `#light` (path)
- `#lit` (p)
- `#status` (p)

Abstract cosine demonstration, not current moon phase, astronomy forecast or real navigation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Slider is normalized imaginary cycle, not real astronomical prediction. Both 0 and 100 produce 0.0% illuminated and empty light path; 0 tagged waxing, 100 waning. Midpoint50 is full and labelled waxing by <= comparison. Presets set specific slider values; no date/location input. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
