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

### Additional native edge-state contract

Blend ratio is fraction of ink B, arithmetic rounded independently per RGB channel; no physical material/chemical formula. Swap exchanges both colors and complements ratio; mathematically equivalent weights, but floating-point rounding near exact half-channel boundaries may differ by one unit. Do not assert byte-exact invariance for every possible color/ratio. Export ink-blend.json contains a,b,ratio (0–1),mix lowercase; displayed hex uppercase. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
