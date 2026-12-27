# Mosaic Rotation: keyboard and feedback review

Each cell named Tile number plus color; native buttons, color select and count complement visual tiles. Verify focus after redraw.

Use native Tab/Shift+Tab and standard Enter/Space/button activation or arrow keys for native selects and ranges. Ensure focus rings, accessible names, status and disabled boundaries remain visible even with the illustration hidden. When a handler rebuilds dynamic nodes, track whether focus returns; do not claim universal focus retention.

Actual practice: Rotate and undo: Tile1 gold then sage again. Paint Tile2 cream with default sage, summary6 COLORED. Restore pattern returns initial count5.

### Control inventory

- `#color` — select ; options 1, 2, 3, 0
- `#rotate` — button ; declared attributes {}
- `#undo` — button ; declared attributes {}
- `#reset` — button ; declared attributes {}

### Output feedback

The fixture expects 6 COLORED at `#summary`; verify text content with reduced motion, without relying only on color. Verify 930, 390 and 320 CSS pixels for overflow. Local browser availability is required to run the real interaction checks. This guide is not certification of WCAG, assistive technology or all keyboard behavior. Report reproducible defects using component slug, viewport, actual focus and expected state.


## Source-specific keyboard check

After painting or rotating, use the current Tile N palette accessible name and Tab back into the grid. The runtime does not restore focus after replacing tile nodes; Undo/Reset remain persistent controls.

Static inspection does not establish current assistive-technology results.