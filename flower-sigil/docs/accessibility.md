# Flower Sigil: keyboard and feedback review

Native ranges and numeric readout, no reliance on color contrast for state.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set count9, width32; 9 PETALS · 0° and9 ellipse nodes (first rx32). Change angle45 to show new rotation while count unchanged.

### Control inventory

- `#count` — input range; declared attributes {"type": "range", "min": "3", "max": "12", "value": "6"}
- `#width` — input range; declared attributes {"type": "range", "min": "12", "max": "42", "value": "24"}
- `#angle` — input range; declared attributes {"type": "range", "min": "0", "max": "90", "step": "5", "value": "0"}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects 9 PETALS · 0° at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
