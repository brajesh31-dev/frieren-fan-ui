# Spellbook Lettering: keyboard and feedback review

Native text and range labels, visible typography; inspect actual clipping and contrast rather than assuming font size is certification.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set size26 and line20; computed line-height52px. Change title Meadow notes and inspect heading; export reports size26/line2. No arbitrary markup interpreted.

### Control inventory

- `#title` — input ; declared attributes {"maxlength": "40", "value": "A page of flowers"}
- `#text` — textarea ; declared attributes {"maxlength": "180"}
- `#size` — input range; declared attributes {"type": "range", "min": "14", "max": "30", "value": "18"}
- `#line` — input range; declared attributes {"type": "range", "min": "10", "max": "22", "value": "15"}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects Meadow notes at `#heading`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

Review typography at enlarged zoom and chosen CSS line height, while preserving text label and visible input focus. Existing Save is separate from editing, not an automatic submission.

Static inspection does not establish current assistive-technology results.