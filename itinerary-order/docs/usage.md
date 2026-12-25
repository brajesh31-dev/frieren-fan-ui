# Itinerary Order: working usage tutorial

Arrange fictional itinerary cards using explicit earlier/later controls, recalculate arrival offsets and undo reorders.

Four fixed stop records carry their days (2,3,1,4). Adjacent move snapshots order; cumulative offsets recomputed each draw and total remains10. Undo restores previous order, Reset reinstates initial.

Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Later Village`.

Expected `#stops h3:first-child` = **Forest inn**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local itinerary.json fictional records, no real travel plan or booking.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
