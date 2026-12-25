# Journey Calendar: working usage tutorial

Calculate fictional arrival dates by adding or subtracting whole days from a chosen departure, including month and year changes.

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#day` with value `2028-03-01`.
2. Value `#days` with value `-1`.

Expected `#arrival` = **2028-02-29**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. No real booking, scheduling service or time-zone forecast.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
