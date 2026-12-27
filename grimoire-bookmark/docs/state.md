# Grimoire Bookmark: private local state and invariants

The original component owns a private browser closure. Its public boundary is the real DOM, not an exported JavaScript constructor.

Page count rounded and clamped1–500; page slider max follows total, current page clipped. Save stores page and total within document; Restore recovers both.

### Observable baseline and scenario

The [initial fixture](../tests/fixtures/initial-state.json) captures actual declared HTML attributes and the source model description. It is not a claim of a dynamically observed initial state. The [expected fixture](../tests/fixtures/expected-state.json) asserts the concrete sample target `#summary` and value 37.5% READ.

Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

Preserve accepted state when a rejected input is tried. A visual redraw is a projection of the model, not independent data. Review changes to state and validation together. The browser scenario must compare the output after a meaningful transition.

### Input targets

- `#pages` — input number; declared attributes {"type": "number", "min": "1", "max": "500", "value": "120"}
- `#page` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "45"}
- `#mark` — button ; declared attributes {}
- `#restore` — button ; declared attributes {}

### Output targets

- `#summary` (span)
- `#ribbon` (div)
- `#reading` (span)
- `#meter` (progress)
- `#remaining` (p)
- `#status` (p)

Local session only; no actual file/page reader, persistence or export. The browser-only demo does not persist or synchronize records; any explicit download contains local data only. Do not use it for actual sensitive records.

### Additional native edge-state contract

Total page count is rounded and bounded 1–500 in derived model, but the raw pages input is not rewritten during draw. Current page is clamped to the derived bound, and Save records both derived total and current page. Restore sets both actual fields, not just percentage. Save overwrites a single local snapshot; reload loses it. [Independent source-derived fixture](../tests/fixtures/edge-state.json) lists expected observations from fresh source; hosted verification remains pending. No existing fixture or runtime changed.
