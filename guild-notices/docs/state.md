# Guild Notices: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 NOTICES.

Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#query` — input search; declared attributes {"type": "search"}
- `#category` — select ; options All, Travel, Library
- `#favorites` — input checkbox; declared attributes {"type": "checkbox"}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#notices` (div)
- `#status` (p)

No external postings, inquiry, reservation or network service. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Search lowercases but does not trim; category and favorite filter combine with query. Clear resets active filters, not the favorite Set. Toggling a favorite while Favorites only is checked may remove the focused button immediately because list is rebuilt; use actual visible count. No real directory or travel advice. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
