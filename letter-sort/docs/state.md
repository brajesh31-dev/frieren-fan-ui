# Letter Sort: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1/4 FILED.

File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#letter` — select ; options Meadow note, Library request, Inn greeting, Lake postcard
- `#folder` — select ; options North, South, Archive
- `#file` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#letters` (div)
- `#status` (p)

No actual mail contact or external message; invented records only. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Unfiled is derived from absent record, not selectable destination. Moving already-filed letter keeps count; same-folder no-op does not snapshot. Undo restores previous mapping, possibly Unfiled. No actual correspondence, mail or messages. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
