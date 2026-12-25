# Itinerary Order: keyboard and feedback review

Each Earlier/Later button names stop, disables at boundaries; ordered cards provide day ranges. Review keyboard focus after redraw.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Select Later Village to move Forest inn first, preserving10 days; export lists Village second. Undo restores Village first and previous day offsets.

### Control inventory

- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}
- `#save` — button ; declared attributes {}

### Output feedback

The fixture expects Forest inn at `#stops h3:first-child`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
