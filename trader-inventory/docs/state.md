# Trader Inventory: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 1 ITEMS.

Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Reserve/Release rely on native disabled at zero/max; raw callbacks simply decrement/increment, do not bypass. Available-only hides zero-stock row; disable filter to access Release. Category/sort/filter intersect, summary counts visible item cards not stock. Rebuilt named buttons do not explicitly restore focus. No actual purchase, payment, inventory or service.

### Input targets

- `#category` — select ; options All, Paper, Fabric
- `#order` — select ; options name, stock
- `#available` — input checkbox; declared attributes {"type": "checkbox"}

### Output targets

- `#summary` (span)
- `#items` (div)
- `#status` (p)

Fictional inventory only, no purchases or actual merchant action. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
