# Pathfinder Map: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#start` — select ; options Inn, Forest, Bridge, Town, Lake
- `#end` — select ; options Town, Lake, Inn, Forest, Bridge
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#route` (p)
- `#status` (p)

## Model and exact expected fixture

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

`#summary` should read DISTANCE 10 after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation.

Accessibility: Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.
