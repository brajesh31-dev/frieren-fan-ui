# Memory Pairs: implemented public DOM contract

The script expects its companion HTML. Native selectors, safe text/SVG projections and a local state closure form the interface. No network or framework API.

- `#hide` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

- `#summary` (span)
- `#board` (div)
- `#result` (p)
- `#status` (p)

## Model and exact expected fixture

Eight fixed cards form four pairs. Two open cards produce one attempt; matching clears open state and persists matched indexes. Mismatch freezes further reveals until Close mismatched pair.

Activate Card1 then Card4 (Leaf pair), result1/4 pairs · 1 attempts. Reveal mismatched Card2/3, close and inspect controls reenabled; reset restores zero.

`#result` should read 1/4 pairs · 1 attempts after the fixture. See [controls](contracts/controls.json), [outputs](contracts/outputs.json), [typed selectors](types/component.d.ts), [example](examples/scenario.json) and [state guide](docs/state.md). Local fixed puzzle, no external scoring or personal memory assessment.

Accessibility: Native cards have number plus visible symbol name; matched/open/blocked cards disable. Close mismatch and restart are accessible buttons.
