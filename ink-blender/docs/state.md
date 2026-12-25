# Ink Blender: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio, preserving mix.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#hex` and value #808080.

Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#a` — input color; declared attributes {"type": "color", "value": "#657f71"}
- `#b` — input color; declared attributes {"type": "color", "value": "#bca26a"}
- `#ratio` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#a-view` (div)
- `#mix` (div)
- `#b-view` (div)
- `#hex` (p)
- `#status` (p)

Local ink-blend.json; digital RGB model, not paint chemistry or product advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.
