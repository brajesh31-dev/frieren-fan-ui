# Coin Purse: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 6 COINS.

Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#break` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#purse` (div)
- `#total` (p)
- `#amounts` (div)
- `#status` (p)

Fictional model points only, no currency, payment, market or financial advice. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Initial counts 2,1,2 represent 27 invented points and five tokens. Exchange ten for two fives preserves points and adds one token; disabled if no ten or fewer than two free places under twelve-token cap on fives. Empty clears every denomination. Generated +/- buttons redraw without focus restoration. No real currency or financial action. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
