# Itinerary Order: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

- `#summary` (span)
- `#stops` (div)
- `#status` (p)

## Model and exact expected fixture

Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

`#stops h3:first-child` should read Forest inn after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local itinerary.json fictional records, no real travel plan or booking.

Accessibility: Each Earlier/Later button names stop, disables at boundaries; ordered cards provide day ranges. Review keyboard focus after redraw.
