# Letter Sort: keyboard and feedback review

Native letter/folder selectors and text per-folder counts; Undo disables without history.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: File default Meadow note to North, then Archive; count remains1/4 FILED and card moves to Archive. Undo returns to North without duplicate.

### Control inventory

- `#letter` — select ; options Meadow note, Library request, Inn greeting, Lake postcard
- `#folder` — select ; options North, South, Archive
- `#file` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}

### Output feedback

The fixture expects 1/4 FILED at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.
