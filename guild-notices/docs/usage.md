# Guild Notices: working usage tutorial

Search a fictional guild notice catalog, make a notice a favorite, and filter the resulting favorites without external actions.

Four fixed invented catalog items in Travel/Library; search substring case-insensitive, category and favorites filter intersect. Favorite set independent of filters; Clear restores filters only.

Search map, toggle Favorite Village map, Clear filters, enable favorites; summary1 NOTICES. Toggle favorite again to see zero while filter active.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#query` with value `map`.
2. Named `Favorite Village map`.
3. Click `#clear`.
4. Click `#favorites`.

Expected `#summary` = **1 NOTICES**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No external postings, inquiry, reservation or network service.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
