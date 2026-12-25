# Ink Blender: keyboard and feedback review

Native color/range labels and explicit hex/ratio readout. Color alone not validation; no claim of physical ink blending.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Set black, white, ratio50; display #808080. Swap maintains equivalent mix; export JSON mix lowercase #808080. Check ratio endpoints exactly match input colors.

### Control inventory

- `#a` — input color; declared attributes {"type": "color", "value": "#657f71"}
- `#b` — input color; declared attributes {"type": "color", "value": "#bca26a"}
- `#ratio` — input range; declared attributes {"type": "range", "min": "0", "max": "100", "value": "50"}
- `#swap` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects #808080 at `#hex`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
