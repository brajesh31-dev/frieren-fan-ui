# Star Links: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 LINKS.

Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Five fixed abstract vertices, unordered unique pair; same endpoint rejected, reversed existing edge also rejected. Undo pops latest accepted link. Rejected status may stay after successful connect/undo because draw does not clear it; compare actual count/SVG links. Existing local SVG save serializes source decorative host; no real astronomy, route, coordinates, navigation or export executed.

### Input targets

- `#from` — select ; options A, B, C, D, E
- `#to` — select ; options B, C, D, E, A
- `#connect` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#sky` (svg)
- `#links` (g)
- `#stars` (g)
- `#status` (p)

Local constellation.svg purely fictional pattern, no astronomical prediction or navigation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
