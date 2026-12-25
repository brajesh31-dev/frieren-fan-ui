# Signpost Bearing: design and responsive state

The fictional journey journal uses sage, muted sky-blue, warm parchment and restrained gold. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#243e42`
- `--jade`: `#5a7b93`
- `--paper`: `#f2ecd9`
- `--cream`: `#fffdf5`
- `--red`: `#527d82`
- `--gold`: `#b6a06c`

### Local model and visual caveat

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep neutral distribution separate from fan-inspired source.
