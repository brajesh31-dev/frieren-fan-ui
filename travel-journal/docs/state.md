# Travel Journal: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#entries small:first-child` and value 2026-12-23.

Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Local monotonically increasing ID, native ISO date and trimmed text; display and export sort by date then ID. Add retains fields, duplicate text/date allowed; ID never reused. Remove pushes entire object, Undo reinserts latest removed only (does not undo Add). Invalid Add status may stay after success/Undo. Named Remove buttons rebuilt without explicit focus recovery. Existing export all sorted entries, not a private real location diary; no download executed.

### Input targets

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-23"}
- `#text` — textarea ; declared attributes {"maxlength": "200"}
- `#add` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#entries` (div)
- `#status` (p)

Local travel-journal.json invented memories only, no private story or data upload. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
