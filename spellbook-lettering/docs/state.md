# Spellbook Lettering: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Plain original title/text fields update textContent. Size slider sets pixels; line value divided10 sets CSS line-height multiplier. JSON export includes exact normalized size and line.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#heading` and value Meadow notes.

Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Source-specific edge behavior

Title and body copy raw textContent. Body fontSize is CSS px and lineHeight chosen value divided by10, unitless not px. Constant PAGE TYPOGRAPHY summary does not validate blank text or actual legibility. Native fields persist; review wrap, zoom and contrast. Existing local JSON title/text/size/line settings only; no publication, personal content or export executed.

### Input targets

- `#title` — input ; declared attributes {"maxlength": "40", "value": "A page of flowers"}
- `#text` — textarea ; declared attributes {"maxlength": "180"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "30", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "10", "max": "22", "value": "15"}
- `#save` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#paper` (article)
- `#heading` (h2)
- `#body` (p)
- `#status` (p)

Local lettering.json original text/style settings, no actual spell, script or audio. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.


The separate [native edge-state fixture](../tests/fixtures/edge-state.json) records source-derived expected transitions without replacing the original executable scenario. Browser verification remains separate.
