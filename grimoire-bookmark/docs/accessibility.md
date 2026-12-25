# Grimoire Bookmark: keyboard and feedback review

Native controls, explicit pages/remaining/percentage and disabled Restore before saved mark.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Save default page45 of120; move page80; Restore returns45 and37.5% READ. Change total and restore verifies saved total too.

### Control inventory

- `#pages` — input number; declared attributes {"type": "number", "min": "1", "max": "500", "value": "120"}
- `#page` — input range; declared attributes {"type": "range", "min": "0", "max": "120", "value": "45"}
- `#mark` — button ; declared attributes {}
- `#restore` — button ; declared attributes {}

### Output feedback

The fixture expects 37.5% READ at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
