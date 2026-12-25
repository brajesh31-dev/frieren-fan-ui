# River Crossing: working usage tutorial

Find the next fictional ferry departure in a model timetable and calculate the wait and arrival, wrapping correctly at midnight.

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

Use the actual sample fixture below as the minimum reproducible scenario; independently exercise the extended practice and invalid case. Input changes are not assertions on their own.

1. Value `#time` with value `22:00`.
2. Value `#duration` with value `45`.

Expected `#result` = **Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day**. Rendered output changes with accepted state; do not trust artwork to signal it. Return to a fresh page before running the example again. Compare the actual [state contract](state.md), then inspect native labels and disabled state. If adapting a host, keep this component independent rather than merging IDs into another widget. Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice.

[Run standalone](../index.html) · [Run embedded example](../examples/index.html).
