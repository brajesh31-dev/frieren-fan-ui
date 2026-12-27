# Supply Shares: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Whole number tokens0–36 divided by travelers1–6; each receives floor(n/k), remainder n mod k. Rendered token counts correspond to quotient and unallocated remainder.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 24 ÷ 4 = 6 R 0.

Set24 tokens and4 travelers; summary24 ÷ 4 = 6 R 0 and 4 cards. Restore17/3 shows2 remaining. Zero tokens yields zero quotient.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Whole-token division floor(n/k) gives equal shares and remainder separate, never distributes extra remainder. Zero tokens gives0 for all. Reset fixed sample. Native ranges and text counts independent of decorative chips. Fictional arithmetic only, no actual people, currency, resource decisions, rationing, survival or medical advice.

### Input targets

- `#tokens` — input range; declared attributes {"type": "range", "min": "0", "max": "36", "value": "17"}
- `#people` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#shares` (div)
- `#remainder` (p)
- `#status` (p)

Abstract paper-token arithmetic only, no survival, nutrition or actual resource allocation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
