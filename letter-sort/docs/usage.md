# Letter Sort: working usage tutorial

Sort invented correspondence by destination, see per-destination counts, and undo the most recent filing operation.

Four invented correspondence labels, three destinations plus Unfiled derived for absent record. Filing same letter to same destination is a no-op; otherwise snapshot then update; Undo restores previous mapping.

File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#file`.

Expected `#summary` = **1/4 FILED**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No actual mail contact or external message; invented records only.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
