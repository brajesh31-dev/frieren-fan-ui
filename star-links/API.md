# Star Links: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#from` — select ; options A, B, C, D, E
- `#to` — select ; options B, C, D, E, A
- `#connect` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#sky` (svg)
- `#links` (g)
- `#stars` (g)
- `#status` (p)

## Model and exact expected fixture

Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list.

Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately.

`#summary` should read 1 LINKS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local constellation.svg purely fictional pattern, no astronomical prediction or navigation.

Accessibility: Native from/to labels and text count; message identifies rejected pair. Undo disables when no links.
