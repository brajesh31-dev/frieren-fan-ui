# Inn Night Math: keyboard and feedback review

Native range/select labels, subtotal and breakdown text; rate is model points.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set nights4 and rate18 with2 rooms; total144 points. Compare base72, change room count to see proportional difference.

### Control inventory

- `#nights` — input range; declared attributes {"type": "range", "min": "1", "max": "14", "value": "3"}
- `#rooms` — input range; declared attributes {"type": "range", "min": "1", "max": "4", "value": "2"}
- `#rate` — select ; options 12, 18, 25
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 144 points at `#total`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
