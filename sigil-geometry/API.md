# Sigil Geometry: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "7"}
- `#step` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#sigil` (svg)
- `#lines` (g)
- `#points` (g)
- `#status` (p)

## Model and exact expected fixture

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

`#summary` should read 10 POINTS · STEP 4 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local decorative-sigil.svg, no ritual, practical instructions or real map geometry.

Accessibility: Range labels and numeric point/step readout, not dependence on line colors.
