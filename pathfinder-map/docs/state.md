# Pathfinder Map: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value DISTANCE 10.

Baseline Inn→Bridge→Lake→Town is 6 model units. Close the Bridge to change distance to 10; choose Bridge as endpoint while closed to see No route. Reset restores the baseline.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Fixed five-vertex fictional mini graph with undirected abstract positive edge costs; Bridge closed skips all incident edges, still drawn dashed. Start=end yields one vertex at zero cost; isolated Bridge endpoint may be disconnected when closure active. Reset restores source toy labels and open flag. Native selects and checkbox use change; read explicit route/summary independent of illustration. No real route, geography, road, travel distance, travel directions or navigation advice.

### Input targets

- `#start` — select ; options Inn, Forest, Bridge, Town, Lake
- `#end` — select ; options Town, Lake, Inn, Forest, Bridge
- `#closed` — input checkbox; declared attributes {"type": "checkbox"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#map` (svg)
- `#edges` (g)
- `#nodes` (g)
- `#route` (p)
- `#status` (p)

Purely fictional mathematical diagram; no real coordinates, route advice, road closures or navigation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
