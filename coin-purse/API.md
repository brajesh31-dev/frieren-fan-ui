# Coin Purse: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#break` — button ; declared attributes {}
- `#clear` — button ; declared attributes {}

- `#summary` (span)
- `#purse` (div)
- `#total` (p)
- `#amounts` (div)
- `#status` (p)

## Model and exact expected fixture

Denomination counts [2,1,2] for points1,5,10 give27. Per-denomination count capped12. Exchange consumes one ten, adds two fives, conserves points and increases coin count by one.

Click Exchange ten for two fives to retain27 points and reach6 COINS. Empty purse clears counts and disables exchange; observe +/- disabled boundaries.

`#summary` should read 6 COINS after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Fictional model points only, no currency, payment, market or financial advice.

Accessibility: Native value-specific increment/decrement buttons, visible counts and total. Exchange disables if impossible or fives would exceed cap.
