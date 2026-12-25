# Memory Pairs: working usage tutorial

Reveal matching fictional travel souvenirs, count attempts and keep matched cards; reset the fixed model board.

Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Named `Card 1`.
2. Named `Card 4`.

Expected `#result` = **1/4 pairs · 1 attempts**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Local fixed puzzle, no external scoring or personal memory assessment.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
