# Ink Blender: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input color; declared attributes {"type": "color", "value": "#657f71"}
- `#b` — input color; declared attributes {"type": "color", "value": "#bca26a"}
- `#ratio` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#a-view` (div)
- `#mix` (div)
- `#b-view` (div)
- `#hex` (p)
- `#status` (p)

## Model and exact expected fixture

Two hex digital inks decoded to RGB channels; ratio0–100 linearly interpolates each encoded channel then rounds to nearest integer. Swap reverses inks and complements ratio, preserving mix.

Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

`#hex` should read #808080 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local ink-blend.json; digital RGB model, not paint chemistry or product advice.

Accessibility: Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.
