# Flower Sigil: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Decorative ellipse petals rotate about common center by equal angle increments. Count3–12, width12–42 controls rx, angle0–90 affects base rotation. SVG export serializes actual geometry.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 9 PETALS · 0°.

Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#count` — input range; declared attributes {"type": "range", "min": "3", "max": "12", "value": "6"}
- `#width` — input range; declared attributes {"type": "range", "min": "12", "max": "42", "value": "24"}
- `#angle` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "5", "value": "0"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#flower` (svg)
- `#petals` (g)
- `#status` (p)

Local flower.svg purely decorative rosette, no physical construction, ritual or real botany. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Changing width or angle never changes petal count; ellipse nodes rebuilt every draw. Export is only the current decorative SVG markup via flower.svg, not artwork from the separate preview or real botanical identification. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
