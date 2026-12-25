# Letter Sort: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#letter` — select ; options Meadow note, Library request, Inn greeting, Lake postcard
- `#folder` — select ; options North, South, Archive
- `#file` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

- `#summary` (span)
- `#letters` (div)
- `#status` (p)

## Model and exact expected fixture

Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

`#summary` should read 1/4 FILED after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). No actual mail contact or external message; invented records only.

Accessibility: Native letter/folder selectors and text per-folder counts; Undo disables without history.
