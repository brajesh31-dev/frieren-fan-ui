# Memory Years: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#era` — select ; options All, Earlier, Later
- `#first` — select ; options Meadow, Village, Inn, Lake
- `#second` — select ; options Lake, Inn, Village, Meadow

- `#summary` (span)
- `#timeline` (div)
- `#span` (p)
- `#status` (p)

## Model and exact expected fixture

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span.

`#span` should read 20 years between memories after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional timeline only; no actual biography or historical claim.

Accessibility: Native era/event selectors, year labels and comparison summary independent of list filtering.
