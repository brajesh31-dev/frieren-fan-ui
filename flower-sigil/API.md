# Flower Sigil: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#count` — input range; declared attributes {"type": "range", "min": "3", "max": "12", "value": "6"}
- `#width` — input range; declared attributes {"type": "range", "min": "12", "max": "42", "value": "24"}
- `#angle` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "5", "value": "0"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#flower` (svg)
- `#petals` (g)
- `#status` (p)

## Model and exact expected fixture

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

`#summary` should read 9 PETALS · 0° after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local flower.svg purely decorative rosette, no physical construction, ritual or real botany.

Accessibility: Native ranges and numeric readout, no reliance on color contrast for state.
