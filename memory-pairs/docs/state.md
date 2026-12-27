# Memory Pairs: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#result` and value 1/4 pairs · 1 attempts.

Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#hide` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p)

Local fixed puzzle, no external scoring or personal memory assessment. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Only second distinct reveal increments attempt. Mismatched pair freezes all enabled cards until Close mismatch; a single open card cannot be closed by that action. Reset clears attempts/matched/open but keeps fixed deck. After redraw matching card is disabled and focus may be lost; navigate to next enabled card or reset via Tab. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
