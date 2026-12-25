# Star Links: working usage tutorial

Connect named fictional stars, reject duplicate or self-links, undo the last connection and export a decorative constellation diagram.

Five fictional labeled points; connection stores unordered logical pair and rejects self-pair or duplicates in either direction. Undo removes last pair; SVG lines derived from list.

Connect default A/B once to1 LINKS, repeat to receive new-pair prompt without increment. Undo returns zero. Swap endpoints and check duplicate rejection separately.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Click `#connect`.
2. Click `#connect`.

Expected `#summary` = **1 LINKS**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local constellation.svg purely fictional pattern, no astronomical prediction or navigation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
