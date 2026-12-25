# Inn Night Math: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#nights` — input range; declared attributes {"type": "range", "min": "1", "max": "14", "value": "3"}
- `#rooms` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "2"}
- `#rate` — select ; options 12, 18, 25
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#receipt` (div)
- `#items` (div)
- `#total` (strong)
- `#status` (p)

## Model and exact expected fixture

Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs.

Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

`#total` should read 144 points after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice.

Accessibility: Native range/select labels, subtotal and breakdown text; rate is model points.
