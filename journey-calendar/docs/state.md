# Journey Calendar: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Date string parsed at UTC midnight; whole-day slider adds signed UTC dates, crossing month/year and leap-day boundaries. Missing date announces Choose a date without calculating.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#arrival` and value 2028-02-29.

Baseline 2026-12-28 plus7 yields2027-01-04. Set 2028-03-01 and -1 days to get 2028-02-29. Restore sample returns original values.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#day` — input date; declared attributes {"type": "date", "value": "2026-12-28"}
- `#days` — input range; declared attributes {"type": "range", "min": "-30", "max": "90", "value": "7"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#departure` (div)
- `#arrival` (div)
- `#status` (p)

No real booking, scheduling service or time-zone forecast. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Empty date triggers status Choose a date and returns before updating departure, arrival or summary, leaving old outputs. Valid input updates dates but does not clear previous status. Date arithmetic uses UTC midnight, model signed whole days; no real travel booking or timezone planning. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
