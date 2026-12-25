# Travel Journal: working usage tutorial

Log fictional diary entries with chosen dates, sort them chronologically and undo a removed record; export the actual journal.

Journal initial id1/date 2026-12-24, new records receive monotonic IDs and trimmed nonempty text. Sorting by ISO date then id; remove history restores exact object with id.

Add default earlier 2026-12-23 memory; sorted first record date is earlier. Remove id2, Undo, export sorted first id2. Blank text or missing date triggers validation.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#add`.
2. Named `Remove 2`.
3. Click `#undo`.

Expected `#entries small:first-child` = **2026-12-23**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local travel-journal.json invented memories only, no private story or data upload.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
