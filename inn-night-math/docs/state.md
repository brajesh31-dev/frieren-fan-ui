# Inn Night Math: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Hypothetical points subtotal nights×rooms×rate. Range nights1–14, rooms1–4, rate fixed 12/18/25. Rows expose all factors; export exact numeric inputs.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#total` and value 144 points.

Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#nights` — input range; declared attributes {"type": "range", "min": "1", "max": "14", "value": "3"}
- `#rooms` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "2"}
- `#rate` — select ; options 12, 18, 25
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#receipt` (div)
- `#items` (div)
- `#total` (strong)
- `#status` (p)

Local inn-estimate.json fictional arithmetic, not actual hotel quote, booking or financial advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Only a fictional product of nights, rooms and model rate, no taxes/fees, real booking, real prices or currency. Export returns exact numeric fields nights,rooms,rate,total, not a reservation. Changing one value updates model immediately without history. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
