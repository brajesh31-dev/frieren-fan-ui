# Mosaic Rotation: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Nine cells use four fixed color indices; initial five noncream. Clockwise rotation remaps positions and preserves color counts. Paint changes selected cell after history snapshot; Undo restores actual prior array.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 6 COLORED.

Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Clockwise rotation maps original index (2−column)×3+row into new location. It preserves the number of noncream cells, so unchanged summary does not mean rotation failed. Every paint or rotate records snapshots including no-op paint. Reset fixed initial motif deletes history; Undo restores array, not current palette. All nine controls rebuilt with no explicit focus restoration; reacquire named color state after rotation. Digital decorative mosaic, not fabrication.

### Input targets

- `#color` — select ; options 1, 2, 3, 0
- `#rotate` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#mosaic` (div)
- `#status` (p)

Decorative mosaic model only, no physical fabrication instructions. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
