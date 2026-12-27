# Memory Years: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four invented timeline events at relative years -32,-12,+4,+9. Era filter controls card visibility but does not alter comparison choices. Elapsed span uses absolute difference.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#span` and value 20 years between memories.

Default Meadow/Lake41 years. Select Earlier to display two cards, then second Village for20 years. Flip selections same absolute span.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#era` — select ; options All, Earlier, Later
- `#first` — select ; options Meadow, Village, Inn, Lake
- `#second` — select ; options Lake, Inn, Village, Meadow

### Output targets

- `#summary` (span)
- `#timeline` (div)
- `#span` (p)
- `#status` (p)

Fictional timeline only; no actual biography or historical claim. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Era filter changes visible memory cards only; comparison selectors continue to reference any fixed record including hidden ones. Span is absolute difference of signed invented year values; selecting same memory yields zero. No real biographies or dates. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
