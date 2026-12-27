# Sigil Geometry: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Pure decorative equally spaced vertices on circle, step clamped at n−1. One directed line and point per vertex; duplicates in geometric projection may overlap for some step/count.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 10 POINTS · STEP 4.

Set n10 and step4; 10 POINTS · STEP 4 and 10 line nodes. Export SVG contains actual line geometry; change n to5 and see step cap4.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Effective step is min(n−1, requested step) and may differ from slider after reducing n. Exactly n decorative line elements, even if pairs overlap; step/count common factors can generate separate cycles. Read effective summary. Existing local SVG serialization of the source drawing is not executed; no physical fabrication, official seal, credential, or authority.

### Input targets

- `#n` — input range; declared attributes {"type": "range", "min": "5", "max": "12", "value": "7"}
- `#step` — input range; declared attributes {"type": "range", "min": "1", "max": "6", "value": "3"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#sigil` (svg)
- `#lines` (g)
- `#points` (g)
- `#status` (p)

Local decorative-sigil.svg, no ritual, practical instructions or real map geometry. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
