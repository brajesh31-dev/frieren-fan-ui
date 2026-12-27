# River Crossing: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Four invented departure minutes 08:00,12:00,16:00,20:00; selects first not earlier than sample time or next-day first. Wait difference and arrival add illustrative duration; formatter labels next day.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

Baseline15:15 yields16:00 wait45 arrive16:30. Set22:00 and duration45; result Depart 08:00 +1 day · wait 600 min · arrive 08:45 +1 day.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Fixed toy timetable uses next occurrence at or after entered time, or next-day first event if none. Empty time returns early, leaving prior model output stale. Formatter labels +1 day when crossing native model day boundary, not an actual calendar/timezone. Card active highlights same time-of-day on next-day case. Native time input semantics vary; check field presence. Fictional schedule arithmetic, not ferry timetable, travel, routing or reservation.

### Input targets

- `#time` — input time; declared attributes {"type": "time", "value": "15:15"}
- `#duration` — input range; declared attributes {"type": "range", "min": "10", "max": "60", "step": "5", "value": "30"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#departures` (div)
- `#result` (p)
- `#status` (p)

Invented timetable arithmetic only, not actual river crossing, ferry schedule or travel safety advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
