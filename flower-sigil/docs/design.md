# Flower Sigil: design and responsive state

The fictional journey journal uses sage, muted sky-blue, warm parchment and restrained gold. The original illustration supplies peaceful scene context; the live model is separate and remains meaningful in the neutral package. The palette tokens below reflect actual source CSS rather than invented design values.

- `--ink`: `#243e42`
- `--jade`: `#597965`
- `--paper`: `#f2ecd9`
- `--cream`: `#fffdf5`
- `--red`: `#527d82`
- `--gold`: `#b6a06c`

### Local model and visual caveat

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

Native ranges and numeric readout, no reliance on color contrast for state.

Modify style only after inspecting [tokens](../design/tokens.json); preserve active states, focus, labels, disabled and status feedback. The base geometry collapses to a narrow layout on mobile; verify actual scroll width and artwork decoding at each supported viewport. Do not create official logo copies or use real anime assets. If replacing decorative assets, keep historical neutral distribution separate from fan-inspired source. The verified strict GitHub v0.3.0 contains exact original JS/CSS and audited existing type-only declarations with software license/package metadata, no HTML, source or neutral artwork, examples, fixtures or other media. It requires compatible authorized host markup; the GitHub version and named prerelease are verified. Historic v0.1.0 artifacts/commands remain unchanged; public npm submission deferred.
