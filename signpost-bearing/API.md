# Signpost Bearing: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#degrees` — input range; declared attributes {"type": "range", "min": "0", "max": "359", "value": "45"}
- `#reverse` — button ; declared attributes {}
- `#north` — button ; declared attributes {}

- `#summary` (span)
- `#needle` (g)
- `#direction` (p)
- `#status` (p)

## Model and exact expected fixture

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

`#direction` should read 225° · SW after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Decorative signpost model, not real-world heading or navigation.

Accessibility: Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.
