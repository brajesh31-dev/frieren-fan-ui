# Lunar Page: keyboard and feedback review

Range label, named phase buttons and percent readable text; compare shape as secondary output.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Activate Full to show100.0% illuminated, New to0.0 and empty light path. Quarter is50.0. Fixed phase actions are native named buttons.

### Control inventory

- `#phase` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "25"}

### Output feedback

The fixture expects 100.0% illuminated at `#lit`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
