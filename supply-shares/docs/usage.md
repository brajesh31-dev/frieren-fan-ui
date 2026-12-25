# Supply Shares: working usage tutorial

Divide fictional paper supply tokens equally between a selected number of travelers and show indivisible remainders.

Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder.

Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#tokens` with value `24`.
2. Value `#people` with value `4`.

Expected `#summary` = **24 ÷ 4 = 6 R 0**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
