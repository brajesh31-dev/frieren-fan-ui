# Pathfinder Map: design and responsive state

The fictional journey journal uses sage, muted sky-blue, warm parchment and restrained gold. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#243e42`
- `--jade`: `#597965`
- `--paper`: `#f2ecd9`
- `--cream`: `#fffdf5`
- `--red`: `#527d82`
- `--gold`: `#b6a06c`

### Local model and visual caveat

Five invented village nodes and six weighted undirected edges form a fixed mathematical story map. The local shortest-distance calculation ignores Bridge edges when the illustrative closure checkbox is selected. A route is text plus highlighted SVG; disconnected result is explicit.

Native source/destination selectors and checkbox; route and distance are explicit text, not only highlighted edges.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
