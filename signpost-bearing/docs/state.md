# Signpost Bearing: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Range0–359 degrees rotates an illustrative SVG arrow; nearest of eight labels calculated by rounding degree/45 modulo8. Reverse adds180 modulo360; North resets0.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#direction` and value 225° · SW.

At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Nearest of eight decorative angle bins using round(degrees/45)%8. Reverse adds180 modulo360; North sets0. Native maximum359 maps to N; wrap occurs on Reverse. Native range and button state persist; text category separate from picture. No actual compass, current heading, device orientation, location or navigation.

### Input targets

- `#degrees` — input range; declared attributes {"type": "range", "min": "0", "max": "359", "value": "45"}
- `#reverse` — button ; declared attributes {}
- `#north` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#needle` (g)
- `#direction` (p)
- `#status` (p)

Decorative signpost model, not real-world heading or navigation. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
