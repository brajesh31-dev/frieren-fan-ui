# Lunar Page: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#phase` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "25"}

- `#summary` (span)
- `#moon` (svg)
- `#light` (path)
- `#lit` (p)
- `#status` (p)

## Model and exact expected fixture

Normalized phase0–1 uses cosine f=(1−cos(2πp))/2. At phase0/100 unlit shape, 50 full circle, intermediate decorative arcs. Text reports percent with one decimal.

Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons.

`#lit` should read 100.0% illuminated after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Abstract cosine demonstration, not current moon phase, astronomy forecast or real navigation.

Accessibility: Range label, named phase buttons and percent readable text; compare shape as secondary output.

## Named static phase buttons

- `button[data-p="0"]` — New
- `button[data-p="25"]` — Quarter
- `button[data-p="50"]` — Full
- `button[data-p="75"]` — Last quarter

These controls intentionally have no IDs and assign the fixed normalized phase before redrawing. The fixture uses the actual Full button. This is a decorative cosine model, not a current astronomical observation.
