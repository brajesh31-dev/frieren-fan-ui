# Pack Balance: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#a` — input range; declared attributes {"type": "range", "min": "0", "max": "6", "value": "3"}
- `#b` — input range; declared attributes {"type": "range", "min": "0", "max": "6", "value": "2"}
- `#swap` — button ; declared attributes {}
- `#equal` — button ; declared attributes {}

- `#summary` (span)
- `#beam` (g)
- `#left` (g)
- `#right` (g)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Independent decorative token counts range0–6; signed difference rotates beam by -4×difference degrees and text identifies larger model side. Swap conserves totals; Equalize copies left to right.

Baseline left3/right2 gives Left +1 tokens. Swap → Right +1; Equalize produces Balanced and horizontal beam. Vary ranges within sample limits.

`#result` should read Right +1 tokens after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional pack tokens only, not actual weight, packing, load or safety guidance.

Accessibility: Native ranges and named actions; textual difference and total accompany SVG balance.
