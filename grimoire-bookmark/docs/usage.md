# Grimoire Bookmark: working usage tutorial

Move a model ribbon through a fictional book, save a reading location and restore it within the browsing session.

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#mark`.
2. Value `#page` with value `80`.
3. Click `#restore`.

Expected `#summary` = **37.5% READ**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local session only; no actual file/page reader, persistence or export.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
