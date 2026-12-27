# Camp Clock: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Time input and signed shift minutes combine; floor division gives previous/next/same day, positive modulo wraps minutes. Analog hands update derived hour/minute angles.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#readout` and value 23:15 · previous day.

Baseline23:30 +60 gives00:30 next day. Set time00:15 and shift−60; readout23:15 · previous day. Restore sample restores initial values.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#time` — input time; declared attributes {"type": "time", "value": "23:30"}
- `#shift` — input range; declared attributes {"type": "range", "min": "-180", "max": "180", "step": "15", "value": "60"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#ticks` (g)
- `#hour` (line)
- `#minute` (line)
- `#readout` (p)
- `#status` (p)

Fictional clock arithmetic only, no real alarm, scheduling or time zone advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Clearing the time field returns before draw, leaving prior readout/hand geometry visible. Restore sets 23:30 and +60; the readout is only valid when a time is selected. Offset arithmetic is fictional, not a live clock or timezone service. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
