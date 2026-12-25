# Trader Inventory: working usage tutorial

Filter fictional hand-carried inventory by item category, sort by count, and reserve or release a unit without negative stock.

Four fictional stationery records have fixed maximum stock. Filter category and availability, sort by count or name; reserve decrements only available item, release increments only below initial max.

Select Paper and stock sort, Map scroll first; reserve it then enable Available to show1 ITEMS. Disable Available and release scroll to restore. Check disabled limits.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#category` with value `Paper`.
2. Value `#order` with value `stock`.
3. Named `Reserve Map scroll`.
4. Click `#available`.

Expected `#summary` = **1 ITEMS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Fictional inventory only, no purchases or actual merchant action.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
