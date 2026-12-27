# Trail Progress: keyboard and feedback review

Native range and endpoint buttons, textual percentage and distance complement drawn marker.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Select End to show100% COMPLETE; marker x300 and remaining0.0. Start returns marker y180 and percentage0. Intermediate values follow proportional segment lengths.

### Control inventory

- `#progress` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "35"}
- `#start` — button ; declared attributes {}
- `#end` — button ; declared attributes {}

### Output feedback

The fixture expects 100% COMPLETE at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Progress range has native keyboard semantics; explicit Start/End provide endpoints, with textual traveled/remaining model units independent of SVG marker position.

Static inspection does not establish current assistive-technology results.