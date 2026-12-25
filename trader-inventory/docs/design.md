# Trader Inventory: design and responsive state

The fictional journey journal uses sage, muted sky-blue, warm parchment and restrained gold. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#243e42`
- `--jade`: `#82734d`
- `--paper`: `#f2ecd9`
- `--cream`: `#fffdf5`
- `--red`: `#527d82`
- `--gold`: `#b6a06c`

### Local model and visual caveat

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

Each Reserve/Release button names item and disables at zero/max. Native filter labels and text counts; inspect focus after redraw.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
