# Signpost Bearing: keyboard and feedback review

Native range and action buttons, degree and nearest label are readable text; inspect visual arrow only as secondary representation.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: At45° NE select Reverse to225° SW; North resets0 and transform rotate(0 130 130). Try degree359 to see nearest N.

### Control inventory

- `#degrees` — input range; declared attributes {"type": "range", "min": "0", "max": "359", "value": "45"}
- `#reverse` — button ; declared attributes {}
- `#north` — button ; declared attributes {}

### Output feedback

The fixture expects 225° · SW at `#direction`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

The eight category names are textual model labels; persistent native field and Reverse/North buttons enable keyboard use without pointer interaction with the decorative needle.

Static inspection does not establish current assistive-technology results.