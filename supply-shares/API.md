# Supply Shares: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#tokens` — input range; declared attributes {"type": "range", "min": "0", "max": "36", "value": "17"}
- `#people` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#shares` (div)
- `#remainder` (p)
- `#status` (p)

## Model and exact expected fixture

Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder.

Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

`#summary` should read 24 ÷ 4 = 6 R 0 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation.

Accessibility: Labeled native ranges and written quotient/remainder, no reliance on decorative diamonds.
